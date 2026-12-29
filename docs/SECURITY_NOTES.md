# Security & Privacy Notes

## 1. Authentication & Session Handling
- **Password Verification** (`src/lib/auth.ts`, `src/app/api/auth/login/route.ts`):
  - Checks `process.env.SURPRISE_PASSWORD` (or `SURPRISE_PASSWORD_HASH`), falling back to `SITE_CONFIG.passwordProtection.defaultPassword` (`aishani2912`).
  - Enforces in-memory IP rate limiting (5 failed attempts → 15-minute lockout).
- **Session Cookies**:
  - Signed JWT (`HS256` via `jose`) stored in an `httpOnly`, `sameSite: "lax"`, `secure` (in production) cookie with 30-day expiry.
  - **Action Required Before Production**: Always set `SESSION_SECRET` in production environment variables so the hardcoded fallback secret in `src/lib/auth.ts` is never used.

## 2. Static Asset Privacy (`public/` Warning)
- Next.js serves everything inside `public/` as a static file by URL without running session middleware.
- **High-Severity Pre-Release Finding**: The original repository's personal photos (`public/photos/subhana-intro.jpg`, `subhana-2.jpg`, `tanvir-subhana-1.jpg`–`6.jpg`) are still present on disk in `public/photos/`. Although they are no longer referenced in the UI, anyone who knows their exact URL can fetch them until they are removed or moved outside `public/`.
- **Action Required Before Public Deployment**: Delete or move `public/photos/subhana-*.jpg` and `public/photos/tanvir-subhana-*.jpg` out of `public/` if they should remain private.

## 3. API Route Authorization
- `/api/content` (`GET`) verifies the session cookie via `verifySessionToken` and returns `401` when unauthenticated.
- `/api/drive/status`, `/api/drive/sync`, and `/api/drive/auth` are preserved from the original repository and do not currently check `verifySessionToken`. If you do not use Google Drive archiving in production, leave Drive env vars unset or add `verifySessionToken` checks before deploying publicly.

## 4. Secrets & Repository Hygiene
- Never commit `.env`, `.env.local`, service-account JSON keys, or OAuth tokens.
- `firestore.rules` has not been modified or overwritten.
