# Job Tracker

Quick full-stack project to review CRUD apps, client-side routing, server APIs, and Prisma basics.

**Part of a self-designed 10-project series** to systematically review core concepts in Node.js, Express, and React through focused, practical builds.

## Stack

- React + TypeScript
- Vite
- React Router
- TanStack Query
- Express
- Prisma
- SQLite
- Tailwind CSS

## Features

- Dashboard with saved job applications
- Application stats grouped by status
- Add, edit, view, and delete applications
- Status tracking for applied, interview, offer, and rejected
- Optional job URL and notes fields
- API-backed frontend state with React Query

## Setup

Install and run the backend:
```bash
cd server
npm install
```

Add a `.env`:
```env
DATABASE_URL="file:./dev.db"
PORT=3000
```

Run the Prisma migration and start the server:
```bash
npx prisma migrate dev
npm run dev
```

In another terminal, install and run the frontend:
```bash
cd client
npm install
npm run dev
```

Frontend runs on Vite's local dev server. Backend runs on `http://localhost:3000`.

## API

- `GET /api/applications` - list applications
- `POST /api/applications` - create application
- `GET /api/applications/stats` - return applications and counts by status
- `GET /api/applications/:id` - get one application
- `PUT /api/applications/:id` - update application
- `DELETE /api/applications/:id` - delete application

## Notes

- Status is a Prisma enum: `APPLIED`, `INTERVIEW`, `OFFER`, `REJECTED`
- SQLite keeps the project local and easy to reset
- React Query handles fetching, mutations, and cache invalidation
- CORS enabled for local development
- The client currently points at `http://localhost:3000/api`

## TODO

- [DONE] Build basic CRUD flow
- [DONE] Split backend routes, controllers, and Prisma client


That's it.
