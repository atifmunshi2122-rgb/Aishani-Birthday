# Project Handoff & Architecture Overview

## Project Identity
- **Recipient**: Aishani
- **Sender / Creator**: Atif (good friend and older-brother figure / Dada)
- **Birthday Target**: `2026-12-29T00:00:00+05:30` (`Asia/Kolkata`)
- **Signature**: `With Best Wishes, Atif`

## Architecture Overview
The application is a single-page Next.js 16 App Router experience orchestrated by `src/app/page.tsx` and driven by centralized configuration in `src/config/content.ts`.

### Key Directories & Files
- `src/app/page.tsx` — Main client orchestrator (intro state, session check, chapter navigation, scroll progress, sections).
- `src/app/layout.tsx` — Root layout, Google Fonts (`Playfair Display`, `Cormorant Garamond`, `Inter`, `Dancing Script`), and metadata.
- `src/app/globals.css` — Midnight Burgundy, Deep Plum, Champagne Gold, Rose Gold, and Warm Ivory theme tokens, 3D utilities, and keyframe animations.
- `src/config/content.ts` — Single source of truth for all copy, dates, gallery photos, timeline, letter, wishes, music, and finale.
- `src/components/cinematic/CinematicIntro.tsx` — Opening sequence with starlight, petals, and animated rose.
- `src/components/sections/` — `PasswordScreen.tsx`, `WelcomeSection.tsx`, `CelebrationSection.tsx`, `SpecialMessagesSection.tsx`, `LittleSurprisesSection.tsx`, `GallerySection.tsx`, `StoryTimeline.tsx`, `LoveLetterSection.tsx`, `GiftSection.tsx`, `HiddenMessages.tsx`, `PavilionsSection.tsx`.
- `src/components/modules/` — `CupidTreeModule.tsx`, `FestiveCelebrationModule.tsx`.
- `src/components/ambient/` — `RosePetalsCanvas.tsx`, `StarFieldCanvas.tsx` (depth-layered parallax + reduced-motion + mobile scaling).
- `src/components/music/MusicPlayer.tsx` & `src/lib/audio.ts` — Vinyl player + Web Audio procedural piano synthesizer.
- `src/lib/auth.ts` & `src/app/api/auth/*` — Password verification, rate limiting, and JWT session cookies.
- `src/app/api/content/route.ts` — Session-protected content endpoint.
- `src/app/api/drive/*` & `src/lib/drive/*` — Preserved Google Drive integration.

## Modules Removed in Phase 2
All Chat, Secret Room, and Multiplayer features were removed in Phase 2:
- `src/components/secret-room/*`, `src/components/auth/*`
- `src/app/api/secret-room/*`, `src/app/api/multiplayer/*`
- `src/lib/multiplayer/*`, `src/lib/room/*`, `src/lib/crypto/e2ee.ts`
- `src/lib/firebase/auth.ts`, `src/lib/firebase/firestore.ts`
- `src/config/secretRoomAuth.ts`, `src/config/challenges.ts`, `src/types/secretRoom.ts`
- `@supabase/supabase-js` dependency removed from `package.json`.

## Asset Inventory
### Active Public Assets Referenced in `src/`
- **Editorial SVGs**: `/editorial/cinematic-rose.svg`, `/editorial/paper-texture.svg`
- **Textures**: `/textures/grain.png`
- **Gallery Placeholders**: `/photos/placeholder-1.svg` through `/photos/placeholder-6.svg`
- **Videos & Posters**: `/videos/01-penguin-character-reference.{mp4,jpg}` through `/videos/08-gift-opening-heart-closeup.{mp4,jpg}`
- **Festive Module Graphics**: `/gift-animation/1.png`, `balloon1.png`, `balloon2.png`, `hat.png`, `heart.png`, `img.png`, `mewmew.gif`

### Unused / Legacy Assets Retained on Disk
- `public/photos/subhana-intro.jpg`, `public/photos/subhana-2.jpg`, `public/photos/tanvir-subhana-1.jpg`, `3.jpg`, `4.jpg`, `5.jpg`, `6.jpg` — Not referenced anywhere in `src/`, retained on disk per asset-preservation rules. **See `docs/SECURITY_NOTES.md` before public deployment.**
- `public/challenges/` — Legacy challenge PNGs from removed Phase 2 features, not referenced in `src/`.
- `public/music/` — No `.mp3` file is bundled; `SITE_CONFIG.music.audioSrc` defaults to `""` to use the built-in Web Audio synthesizer.
