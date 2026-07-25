const mongoose = require("mongoose");

require("dotenv").config();

const DB = process.env.MONGODB_URI;

// Fail fast instead of hanging when the database is unreachable
// (Mongoose 8 removed the callback form of connect()).
const Database = mongoose
  .connect(DB, { serverSelectionTimeoutMS: 5000 })
  .then(() => {
    console.log("mongodb connected successfully");
  })
  .catch((err) => {
    console.log("failed to connect with mongodb: " + err.message);
    process.exit(1);
  });

module.exports = Database;
