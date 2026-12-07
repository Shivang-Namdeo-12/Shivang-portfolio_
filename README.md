# Shivang Namdeo — Full-Stack Interactive Portfolio

Full-stack developer portfolio built with **React 19**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, **Node.js / Express**, and **SQLite** (`node:sqlite`).

## Key Features
- **Particle Coalesce Intro**: Starts fresh from the top on every page load/refresh with a glowing `Shivang Namdeo` entrance and particle reveal into your seated studio portrait.
- **Introduction (`Introduce Myself`)**: Portrait full-screen sweep and recede into your 6th studio backdrop with a unified 5-line introduction reveal.
- **Skills (`SKILLS`)**: Rotating circular skill orbit + side-hover 3D square logo tiles over your 2nd studio backdrop.
- **Projects (`PROJECTS`)**: Scrollable pop-up project cards with custom artwork for **AstroVision**, **SmartChef**, and **FoodieCart**, plus a warm studio-matched case-study modal.
- **About Drawer**: Clicking **About** in the navbar slides open your full resume dossier over your 5th studio backdrop.
- **Private Owner Inbox & Public Contact Form**:
  - Visitors/recruiters can submit inquiries via `POST /api/contact` and receive only a delivery confirmation.
  - Only you can unlock the private inbox at `/#admin` (or `Ctrl+Shift+A` / footer `Owner` lock) using your `PORTFOLIO_ADMIN_KEY`.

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

## Deploy to Render / Railway / Fly.io
- **Node Version:** `>=22.5.0` (configured via `"engines"` in `package.json` for built-in `node:sqlite`)
- **Build Command:** `npm install && npm run build`
- **Start Command:** `npm start`
- **Environment Variables:**
  - `PORTFOLIO_ADMIN_KEY` — your secret password for unlocking `/#admin`
  - `DATA_DIR` *(optional)* — path to a persistent disk mount for `portfolio.db`
