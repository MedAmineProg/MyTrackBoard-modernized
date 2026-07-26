# MyTrackBoard — Mobile App

React Native (Expo SDK 54) employee-facing app for the MyTrackBoard HR system.
See the [root README](../README.md) for the overall architecture.

## Run

```bash
npm install
npx expo start --go          # run in Expo Go (no native build needed)
# or: npx expo start --dev-client   # for a custom dev/EAS build
```

Point it at your backend via `EXPO_PUBLIC_API_URL` or by editing `services/config.js`:

- iOS simulator → `http://localhost:5000`
- Android emulator → `http://10.0.2.2:5000`
- Physical device → your machine's LAN IP, e.g. `http://192.168.1.20:5000`

Native projects (`android/`, `ios/`) are generated on demand and not committed:

```bash
npx expo prebuild          # local native projects
eas build --profile development --platform android   # cloud build (see eas.json)
```

## How it's built

- **Auth:** `services/auth.js` (login/logout/isAuthenticated) stores the access +
  refresh tokens in **`expo-secure-store`** (encrypted). `services/api.js` is an axios
  instance that attaches the Bearer token and refreshes on 401.
- **Navigation:** Splash → Auth (Login/Register) → Drawer, via react-navigation 7.
  The Splash screen routes on a real stored token.

## Screens

Wired to the API (read-only): **Documents**, **Messages**, **Requests**
(leave + payment), **Profile** (current logged-in user). **Login** is fully
functional. **Home** is a welcome landing screen.

The list endpoints are role-scoped on the backend, so a logged-in employee sees only
their own records (admins, on the dashboard, see everyone's).

**TODO / not yet wired:** Register (the backend has no public sign-up route — accounts
are created by an admin via the dashboard) and Settings.

## Verify (no device needed)

```bash
npm run doctor              # expo-doctor
npx expo export --platform android   # Metro bundle of the whole app
```
