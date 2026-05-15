# Agent Instructions

## Dev Server
- The frontend runs via Vite at `http://localhost:5173`.
- If you need to check the site, fetch `http://localhost:5173` or use the browser.
- Do not kill or restart the dev server.
- Backend runs on `http://localhost:3001` (Express + Prisma + SQLite).
- The Vite proxy forwards `/api` requests to the backend at `http://localhost:3001`.

## Build
- `npm run build` (from `apps/frontend`) builds successfully with zero errors.
- Routes: `/` (landing), `/drive` (main app), `/login`, `/signup`.

## Auth Flow
- Backend runs on `http://localhost:3001` (Express + Prisma + SQLite).
- Auth endpoints: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`.
- Frontend auth context is in `src/lib/auth-context.tsx` with `useAuth()` hook.
- API client is in `src/lib/api.ts` — uses relative `/api` URLs (proxied by Vite to backend).
- Token stored in `localStorage` under `"token"` key.
- Drive route checks auth on mount and redirects to `/login` if not authenticated.

## Routing
- Uses TanStack Router with file-based routing.
- Route definitions in `src/routes/`.
- Auto-generated route tree in `src/routeTree.gen.ts`.

## Dev Script
- `pnpm dev` in `apps/frontend` runs `vite` directly.
- Vite dev server is at `http://localhost:5173` by default.
