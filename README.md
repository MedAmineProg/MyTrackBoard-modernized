# MyTrackBoard

An HR / employee-management system, originally a 2022 capstone, modernized to a current stack.
It has three tiers:

| Tier | Folder | Stack | Port |
|------|--------|-------|------|
| **API** | [`MyTrackBoard/`](MyTrackBoard/) | Node · Express 5 · MongoDB / Mongoose 8 | `5000` |
| **Admin dashboard** | [`my-track-dashboard/`](my-track-dashboard/) | React 19 · Vite · TanStack Query · AdminLTE (CSS) | `3000` |
| **Mobile app** | [`MTB_App/`](MTB_App/) | React Native 0.81 · Expo SDK 54 · React 19 | Expo Go / dev client |

The domain is modelled in French: `Employe`, `Conge` (leave), `Demande` (request),
`Horaire` (work schedule), `Paiement` (payroll), `Document`, `Message`, `Calendar`, `Users`.

---

## Architecture

```
                         ┌──────────────────────┐
   Admin (browser)  ───► │  my-track-dashboard  │ ──┐  httpOnly cookies
                         │  React 19 + Vite     │   │  (withCredentials)
                         └──────────────────────┘   │
                                                     ▼
                                        ┌────────────────────────┐        ┌─────────┐
                                        │      MyTrackBoard       │ ─────► │ MongoDB │
                                        │  Express 5 REST API     │        │ (Docker)│
                                        └────────────────────────┘        └─────────┘
                                                     ▲
                         ┌──────────────────────┐   │  Bearer token
   Employee (device) ──► │       MTB_App        │ ──┘  (expo-secure-store)
                         │  React Native / Expo │
                         └──────────────────────┘
```

**Authentication.** The API issues a short-lived **access token** and a rotating
**refresh token** (persisted in MongoDB with a TTL index).

- The **dashboard** uses them as **httpOnly, SameSite=Lax cookies** (XSS-resistant); its
  axios instance sends `withCredentials`, and a 401 triggers a transparent refresh-and-retry.
- The **mobile app** uses the same tokens as a **Bearer header**, stored encrypted in
  `expo-secure-store`. `POST /user/login` returns the tokens in the response body for this case.
- The `verify_token` middleware accepts either transport (cookie or `Authorization: Bearer`).
  Every non-auth route is protected.

---

## Prerequisites

- **Node.js ≥ 20** (developed on 22)
- **Docker Desktop** (for MongoDB) — or a local `mongod`, or a MongoDB Atlas URI
- For mobile builds: the **Expo** toolchain (`npx expo`), plus Android Studio / Xcode for
  device/emulator runs and **EAS CLI** for cloud builds.

---

## Quick start (full stack in Docker)

Brings up MongoDB **and** the API together (after you've created `MyTrackBoard/.env`):

```bash
cp MyTrackBoard/.env.example MyTrackBoard/.env   # fill in secrets
docker compose up --build                        # Mongo + API (API on :5000)
```

Then run the dashboard and/or mobile app against it (below). The per-tier steps that
follow are for running each piece directly with Node/Vite/Expo instead.

## 1. Backend — `MyTrackBoard/`

```bash
cd MyTrackBoard
cp .env.example .env          # then fill in the secrets (see below)
docker compose up -d          # starts MongoDB on :27017
npm install
npm run dev                   # nodemon, http://localhost:5000   (or: npm start)
```

**Environment (`.env`)** — never commit this file; it is gitignored.

| Var | Purpose |
|-----|---------|
| `PORT` | API port (default 5000) |
| `NODE_ENV` | `development` / `production` (cookies are `Secure` in production) |
| `MONGODB_URI` | e.g. `mongodb://localhost:27017/MyTrackBoard` |
| `JWT_SECRET` | access-token signing secret |
| `REFRESH_TOKEN_SECRET` | refresh-token signing secret |
| `ACCESS_TOKEN_TTL` | e.g. `30m` |
| `REFRESH_TOKEN_TTL_DAYS` | e.g. `7` |
| `CLIENT_ORIGIN` | allowed CORS origin, e.g. `http://localhost:3000` |

Generate strong secrets:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Startup validation fails fast if a required secret is missing or left at a known-weak default.

**Layout:** `models/` · `controllers/` · `routers/` · `middlewares/` (`auth`, `validate`,
`uploadFile`) · `validators/` (zod schemas) · `config/` (`database`, `validateEnv`).
Uploads are written to `storages/` (gitignored).

---

## 2. Dashboard — `my-track-dashboard/`

```bash
cd my-track-dashboard
cp .env.example .env          # VITE_API_URL=http://localhost:5000
npm install --legacy-peer-deps
npm run dev                   # Vite, http://localhost:3000
npm run build                 # production build -> build/
```

> `--legacy-peer-deps` is needed only because `react-datetime` still declares a
> pre-React-19 peer range; it works fine at runtime.

The backend must be running (with Mongo) and `CLIENT_ORIGIN` must match the dashboard
origin, or credentialed requests will be blocked by CORS. Log in with an existing
employee account (employees are also users — see below).

**State:** React Context for auth; TanStack Query for all server data.

---

## 3. Mobile app — `MTB_App/`

```bash
cd MTB_App
npm install
npx expo start --dev-client
```

Point the app at your backend via `services/config.js` or the `EXPO_PUBLIC_API_URL` env var:

- iOS simulator → `http://localhost:5000`
- Android emulator → `http://10.0.2.2:5000`
- Physical device → your machine's LAN IP, e.g. `http://192.168.1.20:5000`

Native builds use **EAS** (`eas.json`); `android/` and `ios/` are generated on demand
via `npx expo prebuild` / EAS and are not committed.

> **Scope note:** the mobile app is modernized for **toolchain + real login** only. The
> feature screens (Documents, Messages, Profile, Requests) are still **placeholders**
> marked `TODO` — they are not yet wired to the backend. There is also no public
> self-registration endpoint, so the Register screen is a stub.

---

## Creating the first user

There is no public sign-up, and creating employees is itself a protected route — so
you bootstrap the first account directly against the database with the seed script:

```bash
cd MyTrackBoard
node scripts/createAdmin.js admin@example.com "a-strong-password" Nom Prenom
```

This creates (or promotes) an **admin** user. Roles matter: admins see every record,
while regular employees only see their own leave/payment/document/message records.
Log in to the dashboard with this admin, then create employees through
**Employees → Ajouter un employé**. Employees log in — on web or the mobile app — with
their email + password.

> `isAdmin` is only settable via this script, never over HTTP.

---

## Modernization history

Each tier keeps a **baseline → compatibility → architecture** commit history so the
version-upgrade churn is separable from the design changes:

- **Backend:** Express 4→5, Mongoose 6→8 (callbacks → async/await), enforced auth,
  httpOnly cookies + Bearer, zod validation, helmet, env hardening, role-based scoping
  (admins see all records, employees see only their own). Vulnerabilities 36→0
  (`bcrypt` → pure-JS `bcryptjs` removed the last native-build advisories).
- **Dashboard:** CRA → Vite, React 17→19, manual `useEffect`/axios → TanStack Query,
  real cookie auth + route guards, jQuery removed (AdminLTE CSS kept). Vulnerabilities 84→0.
- **Mobile:** Expo SDK 44→54, RN 0.64→0.81, React 17→19, react-navigation 6→7, real
  Bearer auth (was hardcoded to always succeed). Now installs, bundles, and authenticates.

## Verification status

- Backend: end-to-end auth/CRUD/validation and Bearer-token flows exercised against an
  in-memory MongoDB.
- Dashboard: production build + dev server verified.
- Mobile: `npm install` resolves, `expo-doctor` clean, Metro bundles all modules; on-device
  runs were not performed in the development environment.
