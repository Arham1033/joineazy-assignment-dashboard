# Assignment & Review Dashboard

Responsive React + Tailwind dashboard for Joineazy Frontend Intern Task 1.
Two roles: Student and Admin (Professor). No backend — data persists in localStorage.

## Live Demo
<!-- paste Vercel link here -->

## Features
- Mock login with seeded users (2 professors, 5 students)
- Student: view assigned work, Drive link, two-step submission confirmation, progress bar, search + status filter, overdue highlighting
- Admin: create/edit/delete assignments, assign to all or selected students, per-student submission status, class completion progress
- Each user sees only their own data
- Empty and error states, fully responsive

## Setup

    npm install
    npm run dev

Open the localhost URL printed in terminal. Build: `npm run build`

## Folder Structure

    src/
      components/Login.jsx        Mock login / role switcher
      pages/StudentDashboard.jsx  Student assignments + submission flow
      pages/AdminDashboard.jsx    Admin CRUD + class progress
      data/seed.js                Seeded users and assignments
      App.jsx                     App state, localStorage persistence, routing by role

## Component Architecture
- `App` owns global state (`currentUser`, `assignments`) and persists both to localStorage with `useEffect`.
- `Login` receives users and an `onLogin` callback.
- `StudentDashboard` filters assignments by `assignedTo`, derives progress, and updates submissions immutably.
- `AdminDashboard` filters by `createdBy`, manages the assignment form, and derives class completion from the `submissions` map.

## Key Design Decisions
- **Data model:** each assignment stores `createdBy`, `assignedTo[]`, and a `submissions` object keyed by student ID. This makes role filtering and progress calculation simple without a backend.
- **localStorage:** assignments and current user survive refresh, matching the no-backend requirement.
- **Immutable updates:** state is updated with `map`/spread so React re-renders predictably.
- **Tailwind utility classes** for responsive layout (grid collapses on mobile).

## Demo Accounts
Select any seeded user on the login screen — e.g. Prof. Ahmed (admin) or Ali Khan (student). No password needed.
