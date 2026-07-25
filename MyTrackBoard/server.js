const validateEnv = require("./config/validateEnv");
validateEnv();

const path = require("path");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");

const app = express();

require("./config/database");

const verify_token = require("./middlewares/auth");

// --- CORS: real config object (was `cors("corsOption")`, a no-op string),
// with credentials enabled so httpOnly cookies flow to/from the dashboard.
const corsOptions = {
  origin: process.env.CLIENT_ORIGIN || "http://localhost:3000",
  credentials: true,
  optionsSuccessStatus: 200,
};
app.use(cors(corsOptions));

const PORT = process.env.PORT;

app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(morgan("tiny"));

const employe = require("./routers/Employe_Router");
const users = require("./routers/Users_Router");
const time = require("./routers/Horaire_Router");
const demande = require("./routers/Demande_Router");
const conge = require("./routers/Conge_Router");
const document = require("./routers/Document_Router");
const paiement = require("./routers/Paiement_Router");
const message = require("./routers/Message_Router");

// Public auth routes (login / refresh / logout).
app.use("/user", users);

// Everything else now requires a valid access token.
app.use("/employe", verify_token, employe);
app.use("/time", verify_token, time);
app.use("/demande", verify_token, demande);
app.use("/conge", verify_token, conge);
app.use("/document", verify_token, document);
app.use("/paiement", verify_token, paiement);
app.use("/message", verify_token, message);
app.use("/calendar", verify_token, require("./controllers/Calendar_Controller"));

// Serve an uploaded file by name. path.basename() strips any directory
// components so "../.." style traversal can't escape /storages.
app.get("/getImage/:img", verify_token, function (req, res) {
  const safe = path.basename(req.params.img);
  res.sendFile(safe, { root: path.join(__dirname, "storages") });
});

// Central error handler (Express 5 forwards rejected async handlers here).
app.use(function (err, req, res, next) {
  console.error(err);
  res.status(500).json({ success: false, message: "server error", data: null });
});

app.listen(PORT, function () {
  console.log(`server running on http://localhost:${PORT}`);
});
