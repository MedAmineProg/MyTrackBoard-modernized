#!/usr/bin/env node
/*
 * Create or promote an admin user.
 *
 * Admins (HR / dashboard operators) see every record; regular employees only
 * see their own. There is deliberately no HTTP route to grant admin — it is a
 * privileged, out-of-band operation you run against the database directly.
 *
 * Usage:
 *   node scripts/createAdmin.js <email> <password> [nom] [prenom] [adresse]
 *
 * - If a user with <email> already exists, they are promoted to admin
 *   (password is left untouched; other args are ignored).
 * - Otherwise a new admin user is created with the given details.
 *
 * Reads MONGODB_URI from the environment (.env is loaded automatically).
 */

require("dotenv").config();
const mongoose = require("mongoose");
const Users = require("../models/Users_Model");

async function main() {
  const [email, password, nom, prenom, adresse] = process.argv.slice(2);

  if (!email) {
    console.error(
      "Usage: node scripts/createAdmin.js <email> <password> [nom] [prenom] [adresse]"
    );
    process.exit(1);
  }

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("MONGODB_URI is not set (check your .env).");
    process.exit(1);
  }

  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });

  const existing = await Users.findOne({ email: email.toLowerCase() });

  if (existing) {
    // Promote in place — updateOne skips the pre-save hook so the already
    // hashed password is not re-hashed.
    await Users.updateOne({ _id: existing._id }, { $set: { isAdmin: true } });
    console.log(`Promoted existing user ${email} to admin.`);
  } else {
    if (!password || password.length < 8) {
      console.error("A password of at least 8 characters is required for a new admin.");
      await mongoose.disconnect();
      process.exit(1);
    }
    // save() triggers the pre-save hook, which hashes the password.
    const admin = new Users({
      nom: nom || "Admin",
      prenom: prenom || "User",
      email,
      password,
      adresse: adresse || "N/A",
      isAdmin: true,
    });
    await admin.save();
    console.log(`Created admin user ${email}.`);
  }

  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error("Failed:", err.message);
  try {
    await mongoose.disconnect();
  } catch {}
  process.exit(1);
});
