# YourCart Meal Planner — Monorepo

Production-ready monorepo with a React frontend and Node/Express backend and secure authentication.

## Structure

```
yourcart-meal-planner/
├── frontend/          # React + Vite + TypeScript + Tailwind
├── backend/           # Node + Express + PostgreSQL + Prisma + JWT auth
├── package.json       # Root scripts (concurrently)
└── README.md
```

## Quick start

1. **Backend**
   - Copy `backend/.env.example` to `backend/.env`
   - Set `DATABASE_URL` (PostgreSQL) and `JWT_SECRET`
   - Optional: set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` for Google OAuth
   - From repo root or `backend/`:
     - `npm run db:migrate --prefix backend` (or `cd backend && npx prisma migrate deploy`) to create tables
     - Backend runs on port **5001**

2. **Frontend**
   - From `frontend/`: `npm install` and `npm run dev` (runs on port **5173**)

3. **Run both**
   - From repo root: `npm run dev` (starts frontend on 5173 and backend on 5001)

## Auth

- **Access token**: JWT, 15 min, sent in JSON (frontend stores in memory and sends via `Authorization` header).
- **Refresh token**: Stored in DB, ~7 days, sent in HTTP-only cookie (`/api/auth` path).
- **Routes**: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `POST /api/auth/refresh`, `GET /api/auth/me`, `GET /api/auth/google`, `GET /api/auth/google/callback`.

Frontend: `/login`, `/register`, protected routes redirect to `/login` when unauthenticated. “Continue with Google” on login page redirects to backend Google OAuth.
