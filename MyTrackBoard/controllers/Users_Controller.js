const userModel = require("../models/Users_Model");
const RefreshToken = require("../models/RefreshToken_Model");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const JWT_SECRET = process.env.JWT_SECRET;
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET;
const ACCESS_TOKEN_TTL = process.env.ACCESS_TOKEN_TTL || "30m";
const REFRESH_TOKEN_TTL_DAYS = Number(process.env.REFRESH_TOKEN_TTL_DAYS || 7);

const isProd = process.env.NODE_ENV === "production";

// Cookies are httpOnly (not readable by JS -> XSS-resistant), sameSite lax,
// and secure in production.
const accessCookieOpts = {
  httpOnly: true,
  secure: isProd,
  sameSite: "lax",
  maxAge: 30 * 60 * 1000, // 30 minutes
};
const refreshCookieOpts = {
  httpOnly: true,
  secure: isProd,
  sameSite: "lax",
  maxAge: REFRESH_TOKEN_TTL_DAYS * 24 * 60 * 60 * 1000,
};

const generateAccessToken = (user) =>
  // isAdmin travels in the token so authorization checks (e.g. scoping list
  // endpoints to the caller's own records) need no extra DB lookup.
  jwt.sign({ id: user.id, email: user.email, isAdmin: !!user.isAdmin }, JWT_SECRET, {
    expiresIn: ACCESS_TOKEN_TTL,
  });

const generateRefreshToken = (user) =>
  // jti makes every refresh token unique even when two are minted in the same
  // second, so rotation always invalidates the previous token.
  jwt.sign(
    { id: user.id, email: user.email, isAdmin: !!user.isAdmin, jti: crypto.randomUUID() },
    REFRESH_TOKEN_SECRET,
    { expiresIn: `${REFRESH_TOKEN_TTL_DAYS}d` }
  );

const persistRefreshToken = async (token, userId) => {
  const expiresAt = new Date(
    Date.now() + REFRESH_TOKEN_TTL_DAYS * 24 * 60 * 60 * 1000
  );
  await RefreshToken.create({ token, user: userId, expiresAt });
};

module.exports = {
  login: async function (req, res, next) {
    try {
      const user = await userModel.findOne({ email: req.body.email });

      if (user == null || !bcrypt.compareSync(req.body.password, user.password)) {
        // Same message for both cases so we don't reveal which emails exist.
        return res.status(401).json({
          success: false,
          message: "invalid email or password",
          data: null,
        });
      }

      const accessToken = generateAccessToken(user);
      const refreshToken = generateRefreshToken(user);
      await persistRefreshToken(refreshToken, user.id);

      res
        .cookie("accessToken", accessToken, accessCookieOpts)
        .cookie("refreshToken", refreshToken, refreshCookieOpts)
        .status(200)
        .json({
          success: true,
          message: "login successful",
          data: { id: user.id, nom: user.nom, email: user.email, isAdmin: !!user.isAdmin },
          // Also returned in the body for non-browser clients (e.g. the mobile
          // app) that use Bearer auth instead of cookies. Browsers ignore these
          // and rely on the httpOnly cookies above.
          accessToken,
          refreshToken,
        });
    } catch (err) {
      next(err);
    }
  },

  refresh_token: async function (req, res, next) {
    try {
      // Accept the refresh token from the cookie (browser) or the request body
      // / Authorization header (mobile Bearer clients).
      const token =
        (req.cookies && req.cookies.refreshToken) ||
        req.body.token ||
        req.body.refreshToken;
      if (!token) {
        return res.status(401).json({
          success: false,
          message: "you are not authenticated",
          data: null,
        });
      }

      // Must exist in the store (rotation invalidates old tokens / logout removes them).
      const stored = await RefreshToken.findOne({ token });
      if (!stored) {
        return res.status(403).json({
          success: false,
          message: "refresh token is not valid",
          data: null,
        });
      }

      let payload;
      try {
        payload = jwt.verify(token, REFRESH_TOKEN_SECRET);
      } catch (e) {
        await RefreshToken.deleteOne({ token });
        return res.status(403).json({
          success: false,
          message: "refresh token is not valid",
          data: null,
        });
      }

      // Rotate: remove the used token, issue a fresh pair.
      await RefreshToken.deleteOne({ token });
      const user = { id: payload.id, email: payload.email, isAdmin: payload.isAdmin };
      const newAccess = generateAccessToken(user);
      const newRefresh = generateRefreshToken(user);
      await persistRefreshToken(newRefresh, payload.id);

      res
        .cookie("accessToken", newAccess, accessCookieOpts)
        .cookie("refreshToken", newRefresh, refreshCookieOpts)
        .status(200)
        .json({
          success: true,
          message: "token refreshed",
          data: null,
          // For Bearer clients (mobile).
          accessToken: newAccess,
          refreshToken: newRefresh,
        });
    } catch (err) {
      next(err);
    }
  },

  logout: async function (req, res, next) {
    try {
      const token =
        (req.cookies && req.cookies.refreshToken) ||
        req.body.token ||
        req.body.refreshToken;
      if (token) {
        await RefreshToken.deleteOne({ token });
      }
      res
        .clearCookie("accessToken")
        .clearCookie("refreshToken")
        .status(200)
        .json({ success: true, message: "You logged out successfully", data: null });
    } catch (err) {
      next(err);
    }
  },
};
