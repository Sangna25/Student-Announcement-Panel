# Student Announcement Panel

A full-stack college portal for managing announcements, placements and user access through student, teacher and administrator roles.

## Features by role

| Role | Capabilities |
|---|---|
| Student | View announcements and placements; filter updates by category |
| Teacher | Create announcements and placement updates |
| Admin | Manage users, edit details and delete users |

## Tech stack

| Layer | Technologies |
|---|---|
| Frontend | React, React Router, Vite |
| Backend | Node.js, Express.js |
| Database | PostgreSQL |
| Authentication | Passport.js, express-session, bcryptjs |

## Technical highlights

- Role-based access and session authentication.
- PostgreSQL-backed data and user management.
- Separate React frontend and Express backend.

## Project structure

- `client/client/` — React frontend
- `server/` — Express server and database logic

## Run locally

Configure a PostgreSQL database and the backend connection settings before starting the server. Run these commands in separate terminals from the repository root:

```bash
cd server
npm install
npm run dev
```

```bash
cd client/client
npm install
npm run dev
```

Open the local URL printed by Vite after starting both applications.

Created by [Sangna Patel](https://github.com/Sangna25).
