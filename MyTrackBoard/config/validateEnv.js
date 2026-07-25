require("dotenv").config();

// Fail fast at startup if required configuration is missing or left at an
// insecure placeholder value, instead of silently running with a broken/unsafe setup.
const REQUIRED = ["MONGODB_URI", "JWT_SECRET", "REFRESH_TOKEN_SECRET"];

const INSECURE_DEFAULTS = new Set([
  "DFGHQHQHFHYJSBVNN",
  "WVWDFWBHGFNPIONQX",
  "JWT_SECRET",
  "R_JWT_SECRET",
  "replace-with-a-long-random-secret",
  "replace-with-a-different-long-random-secret",
]);

function validateEnv() {
  const missing = REQUIRED.filter((k) => !process.env[k]);
  if (missing.length) {
    console.error(
      `Missing required environment variables: ${missing.join(", ")}.\n` +
        `Copy .env.example to .env and fill it in.`
    );
    process.exit(1);
  }

  for (const key of ["JWT_SECRET", "REFRESH_TOKEN_SECRET"]) {
    const value = process.env[key];
    if (INSECURE_DEFAULTS.has(value) || value.length < 32) {
      console.error(
        `${key} is weak or a known default. Generate a strong secret:\n` +
          `  node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`
      );
      process.exit(1);
    }
  }
}

module.exports = validateEnv;
