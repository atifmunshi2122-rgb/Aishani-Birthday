# Deployment Guide

> **Note:** This document provides deployment instructions only. Do not deploy until all pre-deployment security items in `docs/SECURITY_NOTES.md` are resolved.

## 1. Pre-Deployment Checklist
1. Remove or relocate legacy personal photos in `public/photos/` (`subhana-*.jpg`, `tanvir-subhana-*.jpg`) if they should not be publicly accessible by direct URL.
2. Replace placeholder gallery items in `src/config/content.ts` with Aishani's real permitted photos (or remove unused placeholder entries).
3. Configure strong production environment variables (never commit `.env` or `.env.local`).
4. Run `npm run build` locally to verify zero TypeScript or Next.js build errors.

## 2. Required & Optional Environment Variables
### Core Authentication (Required for Production)
- `SURPRISE_PASSWORD` or `SURPRISE_PASSWORD_HASH` — Password (or bcrypt hash) required to unlock the birthday website.
- `SESSION_SECRET` — Long, random secret string used to sign JWT session cookies. **Do not rely on the development fallback.**

### Optional Firebase Configuration
- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`
- `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID`
- `FIREBASE_PROJECT_ID`, `FIREBASE_SERVICE_ACCOUNT_KEY` (server-side only)

### Optional Google Drive Integration
- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN`
- `GOOGLE_DRIVE_API_KEY`, `GOOGLE_DRIVE_PARENT_FOLDER_ID`, `GOOGLE_SERVICE_ACCOUNT_KEY`

## 3. Deploying to Vercel (Recommended for Next.js 16)
1. Push your release branch to your private repository.
2. Import the project in Vercel and set the environment variables listed above under **Project Settings → Environment Variables**.
3. Build command: `npm run build`
4. Output: Next.js default (`.next`).
5. After deployment, verify `/` loads the Password Screen, `aishani2912` (or your configured `SURPRISE_PASSWORD`) unlocks the site, and `/api/auth/session` returns `{ "authenticated": true, "user": "Aishani" }`.
