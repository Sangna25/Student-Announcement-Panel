# Student Announcement Panel

A full-stack college portal where students, teachers, and admins can manage announcements and placement opportunities through role-based access.

## Features

* Student, Teacher, and Admin login
* Role-based authentication
* View announcements and placements
* Filter updates by category
* Teachers can create updates and placements
* Admin can manage users, edit user details, and delete users
* PostgreSQL database with session-based authentication

## Tech Stack

* React
* React Router
* Node.js
* Express.js
* PostgreSQL
* Passport.js
* bcryptjs

## Project Structure

Student_Announcement_Panel/

* client/
* server/

## Run Locally

### Server

```bash
cd server
npm install
npm start
```

### Client

```bash
cd client/client
npm install
npm run dev
```

Open `http://localhost:5173` after starting both the client and server.
