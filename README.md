# Aishani's Birthday World

A standalone, single-user cinematic birthday surprise website dedicated to **Aishani** (birthday: **December 29, 2026**, `Asia/Kolkata`), created by **Atif** (her good friend and older-brother figure / Dada).

Built with **Next.js 16 (App Router + Turbopack)**, **React 19**, **Tailwind CSS v4**, and **Canvas 2D / CSS 3D** motion design.

## Features
- **Cinematic Intro**: Layered starlight particles, floating rose petals, animated glowing rose, and `Skip Intro` / `Replay Prologue` controls.
- **Password Gate**: Rate-limited session authentication (`/api/auth/login`, `/api/auth/session`, `/api/auth/logout`) with HTTP-only JWT cookies.
- **Birthday Welcome & Celebration**: Immediate birthday celebration state for `2026-12-29T00:00:00+05:30` (`Asia/Kolkata`), stop-motion birthday cake video, and interactive candle-blowing with confetti.
- **Warm Wishes & Special Messages**: Dedicated birthday wishes and encouragement from Atif (Dada).
- **Little Surprises & Interactive Pavilions**: Cupid's Bow & Blossom Tree canvas film, Birthday Penguins' Gift Box, Festive Birthday Mailbox, and 4 discoverable Birthday Tokens.
- **Polaroid Editorial Gallery**: Category filtering, desktop 3D tilt, fullscreen lightbox, zoom, keyboard navigation, and mobile swipe gestures.
- **Memory Timeline**: Scroll-revealed milestones with optional photo support (placeholder entries are hidden in production).
- **Birthday Letter**: 3D-flap velvet envelope, wax seal, parchment manuscript, typewriter reveal, and `Read Entire Letter` skip control.
- **Vinyl Music Player**: Specular-grooved rotating vinyl disc, volume/mute controls, and built-in Web Audio piano chime fallback when no `.mp3` is configured.
- **Grand Finale**: 3D metallic-ribbon gift box with lid-lift animation, fireworks confetti, and virtual penguin hug.

## Local Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables** (create `.env.local` — never commit it):
   ```env
   SURPRISE_PASSWORD=aishani2912
   SESSION_SECRET=replace-with-a-long-random-secret
   ```
   *(See [docs/SECURITY_NOTES.md](./docs/SECURITY_NOTES.md) for optional `SURPRISE_PASSWORD_HASH`, Firebase, and Google Drive variables.)*

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts
- `npm run dev` — Start the Next.js development server.
- `npm run build` — Run TypeScript type-checking and build the production bundle.
- `npm run start` — Start the production server after building.
- `npm run lint` — Run ESLint across the repository.

## Documentation
- [Project Handoff & Architecture](./docs/PROJECT_HANDOFF.md)
- [Content Editing Guide](./docs/CONTENT_GUIDE.md)
- [Deployment Guide](./docs/DEPLOYMENT_GUIDE.md)
- [Phase 5 QA Report](./docs/QA_REPORT.md)
- [Security & Privacy Notes](./docs/SECURITY_NOTES.md)
