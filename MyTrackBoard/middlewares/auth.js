const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET;

// Verifies the access token. Prefers the httpOnly cookie set at login,
// and falls back to an "Authorization: Bearer <token>" header.
const verify_token = function (req, res, next) {
  let token = req.cookies && req.cookies.accessToken;

  if (!token) {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.slice(7);
    }
  }

  if (!token) {
    return res.status(401).json({ message: "You are not authenticated" });
  }

  jwt.verify(token, JWT_SECRET, function (err, payload) {
    if (err) {
      return res.status(403).json({ message: "Token is not valid" });
    }
    req.user_data = payload;
    next();
  });
};

module.exports = verify_token;
