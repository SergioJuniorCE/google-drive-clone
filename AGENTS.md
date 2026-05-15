# Agent Instructions

## Dev Server
- The Next.js dev server is **already running** on port 3000. Never try to start it again.
- If you need to check the site, fetch `http://localhost:3000` or use the browser.
- Do not kill or restart the dev server.

## Build
- `npx next build` (from `apps/frontend`) builds successfully with zero errors.
- Routes: `/` (landing), `/drive` (main app), `/login`, `/signup`, `/_not-found`.

## Auth Flow
- Backend runs on `http://localhost:3001` (Express + Prisma + SQLite).
- Auth endpoints: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`.
- Frontend auth context is in `lib/auth-context.tsx` with `useAuth()` hook.
- API client is in `lib/api.ts`.
- Token stored in `localStorage` under `"token"` key.
- Drive layout checks auth on mount and redirects to `/login` if not authenticated.
