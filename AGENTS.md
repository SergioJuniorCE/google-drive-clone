# Agent Instructions

## Dev Server
- The Vite dev server runs on port 3000. Never try to start it again.
- If you need to check the site, fetch `http://localhost:3000` or use the browser.
- Do not kill or restart the dev server.

## Build
- `npm run build` (from `apps/frontend`) builds successfully with zero errors.
- Routes: `/` (landing), `/drive` (main app), `/login`, `/signup`.

## Auth Flow
- Backend runs on `http://localhost:3001` (Express + Prisma + SQLite).
- Auth endpoints: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`.
- Frontend auth context is in `src/lib/auth-context.tsx` with `useAuth()` hook.
- API client is in `src/lib/api.ts`.
- Token stored in `localStorage` under `"token"` key.
- Drive route checks auth on mount and redirects to `/login` if not authenticated.

## Routing
- Uses TanStack Router with file-based routing.
- Route definitions in `src/routes/`.
- Auto-generated route tree in `src/routeTree.gen.ts`.
