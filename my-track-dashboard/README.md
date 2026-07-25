# MyTrackBoard — Admin Dashboard

React 19 + Vite admin console for the MyTrackBoard HR system, styled with the
AdminLTE theme (CSS only — no jQuery). See the [root README](../README.md) for the
overall architecture.

## Run

```bash
cp .env.example .env               # VITE_API_URL=http://localhost:5000
npm install --legacy-peer-deps
npm run dev                        # Vite dev server → http://localhost:3000
npm run build                      # production build → build/
npm run preview                    # serve the production build
```

The backend must be running (with MongoDB), and its `CLIENT_ORIGIN` must equal this
app's origin (`http://localhost:3000`) or credentialed requests are blocked by CORS.

> `--legacy-peer-deps` is only needed because `react-datetime` declares a pre-React-19
> peer range; it works fine at runtime.

## How it's built

- **Auth:** `context/AuthContext.jsx` holds the session; `components/PrivateRoute.jsx`
  guards routes. `service/AxiosContext.js` sends `withCredentials` (httpOnly cookies) and
  transparently refreshes on 401.
- **Server data:** TanStack Query (`lib/queryClient.js`) — `useQuery` for lists,
  `useMutation` + cache invalidation for writes.
- **Layout:** one shared `components/Layout.jsx` (Navbar/Sidebar/Footer) wraps all
  protected pages via `<Outlet/>`.
- **Forms:** react-hook-form + zod (`validators/schemas.js`, mirrors the backend).

## Layout

```
src/
  context/      AuthContext
  components/    Layout, PrivateRoute
  lib/           queryClient
  service/       axios instance + one module per resource
  validators/    zod schemas
  views/         pages (Employe, Conge, Paiement, Document, Inbox, Compose,
                 Read, Calendar, StatusForm, Home, Login, Navbar, Sidebar, Footer)
public/          AdminLTE theme assets (CSS/img/plugins)
```

Log in with an existing employee account (see the root README for creating the first user).
