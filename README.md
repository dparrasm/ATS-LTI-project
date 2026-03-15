# ATS LTI

Full-stack **Applicant Tracking System** for the fictional company LTI.

- **Frontend:** Next.js (App Router) + TypeScript
- **Backend:** Node.js + Express + TypeScript
- **Database:** PostgreSQL

## Setup

### Prerequisites

- Node.js 18+
- PostgreSQL (optional for initial run; required for DB features)
- npm or yarn

### Backend

```bash
cd backend
cp .env.example .env   # optional: set PORT, NODE_ENV, DATABASE_URL
npm install
npm run dev            # http://localhost:3001
```

- `GET /` or `GET /health` returns JSON `{ status: "ok", ... }`.
- If `DATABASE_URL` is set, the server checks DB connectivity at startup.

### Frontend

```bash
cd frontend
echo "NEXT_PUBLIC_API_URL=http://localhost:3001" > .env.local   # optional
npm install
npm run dev            # http://localhost:3000
```

- Home page shows "ATS LTI — setup ready."
- API client in `frontend/lib/api.ts` uses `NEXT_PUBLIC_API_URL` for backend calls.

### Database

- Migrations live in `backend/src/db/migrations/` (run manually or via a migration runner).
- First migration: `001_initial_schema.sql` (placeholder). Add tables in later migrations.

## Project structure

- `frontend/` — Next.js app (app/, components/, lib/, hooks/, types/, styles/)
- `backend/` — Express API (src: config, routes, controllers, services, middleware, db/)
- `.cursor/` — Cursor rules and meta-prompt command

## Git

- Work on feature branches (`feature/<name>`, `fix/<name>`); merge into `main` via PR.
- See `.cursor/rules/git.mdc` for full workflow.
