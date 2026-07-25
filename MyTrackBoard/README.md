# MyTrackBoard — API

Express 5 + Mongoose 8 REST API for the MyTrackBoard HR system.
See the [root README](../README.md) for the overall architecture.

## Run

```bash
cp .env.example .env      # fill in secrets (see below)
docker compose up -d      # MongoDB on :27017  (this folder's compose = Mongo only)
npm install
npm run dev               # nodemon → http://localhost:5000   (npm start = node)
```

Or run the whole stack (Mongo + API) from the repo root: `docker compose up --build`.

## Environment

Required in `.env` (gitignored): `PORT`, `NODE_ENV`, `MONGODB_URI`, `JWT_SECRET`,
`REFRESH_TOKEN_SECRET`, `ACCESS_TOKEN_TTL`, `REFRESH_TOKEN_TTL_DAYS`, `CLIENT_ORIGIN`.
Startup fails fast on missing/weak secrets. Generate one with:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

## Auth

- `POST /user/login` → sets httpOnly cookies **and** returns `accessToken`/`refreshToken`
  in the body (for non-browser/Bearer clients).
- `POST /user/refreshtoken`, `POST /user/logout` → accept the refresh token from the
  cookie or the request body. Refresh tokens are persisted (TTL index) and rotated.
- `middlewares/auth.js` (`verify_token`) accepts a cookie or `Authorization: Bearer` and
  guards every non-auth route.

## Roles & bootstrapping

Users carry an `isAdmin` flag (in the schema and the JWT). **Admins** see every record;
regular **employees** only see their own on the list endpoints (`conge`, `paiement`,
`message`, `document` `getAll`). `isAdmin` is only settable out-of-band:

```bash
node scripts/createAdmin.js <email> <password> [nom] [prenom] [adresse]
```

Creates a new admin, or promotes an existing user (leaving their password untouched).
Run this once to get your first dashboard login; create everyone else from the dashboard.

## Layout

```
config/       database.js, validateEnv.js
controllers/  one per resource (async/await)
models/       Mongoose schemas (Users + discriminators)
routers/      routes, wired with verify_token + zod validation
middlewares/  auth.js, validate.js, uploadFile.js
validators/   zod schemas
storages/     uploaded files (gitignored)
```

## Resources

`employe` · `user` · `time` (horaire) · `demande` · `conge` · `document` ·
`paiement` · `message` · `calendar`. Each supports the usual CRUD; `employe` and
`document` accept multipart uploads (25 MB, MIME-whitelisted).
