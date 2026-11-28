# Shivang Namdeo — Full-Stack Interactive Portfolio

Full-stack developer portfolio built with **React 19**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, **Node.js / Express**, and **SQLite** (`node:sqlite`).

## Features
- **Particle Coalesce Entrance**: Opens with a dark glowing name screen (`Shivang Namdeo`) that dissolves thousands of sampled portrait particles into the full hero stage while gliding the name into the top navbar.
- **Dual-Portrait Face Sliding & 3D Tilt**: Interactive horizontal face-slider + auto-slide + 3D parallax between both uploaded portraits (`/images/portrait-studio.jpg` and `/images/portrait-blazer.jpg`).
- **Scroll-Triggered Line-by-Line Writer**: The About Me section writes out your introduction sequentially line by line when scrolled into view.
- **Cursor-Reactive Skills Grid**: Every technical skill from your resume includes a custom SVG symbol, live cursor-tracking spotlight radial glow, 3D tilt, and animated progress bar.
- **3D Pop-Out Projects Section**: Dedicated showcase for **AstroVision**, **SmartChef**, and **FoodieCart** where each project card emerges forward in 3D space on hover and opens a full case-study modal on click.
- **Full-Stack Recruiter Contact + SQLite Database**:
  - `POST /api/contact` — Validates and persists recruiter inquiries (`name`, `email`, `visitorRole`, `company`, `message`) into `server/data/portfolio.db`.
  - `GET /api/health` — Reports server & SQLite database health and inquiry count.
  - `GET /api/inquiries`, `PATCH /api/inquiries/:id`, `DELETE /api/inquiries/:id` — Protected by `x-admin-key` (default: `shivang-2026`, configurable via `PORTFOLIO_ADMIN_KEY`) and viewable live via the navbar **Inbox** drawer.

## Run Locally
```bash
npm install
npm run dev
```
- Frontend (Vite): `http://localhost:5173`
- Backend API + SQLite: `http://localhost:3001`

## Production Build & Start
```bash
npm run build
npm start
```
Serves both the built React frontend (`dist/`) and the Express + SQLite API on `http://localhost:3001`.
