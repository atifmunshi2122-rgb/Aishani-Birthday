# Phase 14 — Animation Catalog

Every animation listed below is implemented in the codebase and respects `prefers-reduced-motion` as well as **Calm Mode** (`[data-motion="reduced"]`).

## 1. Master Animation System (`src/lib/animations.ts`)
- **Presets** (`ANIMATION_PRESETS`): `subtle` (320ms), `elegant` (550ms), `cinematic` (750ms), `magical` (850ms), `grand` (1100ms) with centralized easing curves, delays, staggers, intensities, and reduced-motion fallbacks.
- **World Transition Mapping** (`WORLD_TRANSITION_MAP` & `getWorldTransition`):
  - World 01 (`Welcome World`): `golden-portal` (`.animate-portal-sweep`)
  - World 02 (`Celebration World`): `circular-iris` (`.transition-circular-iris`)
  - World 03 (`Memory World`): `page-burn` (`WorldTransitionOverlay` + `.animate-page-burn-mask` + ember sparks)
  - World 04 (`Letter World`): `camera-push` (`.transition-camera-push`)
  - World 05 (`Wish Garden World`): `particle-rebuild` (`.transition-particle-rebuild`)
  - World 06 (`Grand Finale World`): `golden-sweep` (`.transition-golden-sweep`)
  - Reverse navigation (`Previous World`): `crossfade-reverse`

## 2. Signature Page & Book Animations
- **Page Burning Transition** (`src/components/ui/PageBurnTransition.tsx`, `.animate-page-burn-mask` in `src/app/globals.css`): Golden edge glow, desktop ember sparks, and progressive clip-path mask dissolve; instant fade fallback in Calm/reduced-motion mode.
- **3D Page Curl** (`.animate-page-curl-next`, `.animate-page-curl-prev` in `src/app/globals.css`, used in `BirthdaySurpriseCenter.tsx` Wish Book): 3D perspective page curl for forward and reverse page turns.
- **3D Envelope Flap & Typewriter** (`src/components/sections/LoveLetterSection.tsx`): `rotateX(-165deg)` 3D flap rotation + progressive typewriter paragraph reveal.

## 3. Luxury, Nature & Finale Animations
- **Velvet Theatre Curtains** (`src/components/cinematic/CinematicIntro.tsx`): Parting left/right burgundy velvet curtains + `.animate-rose-breathe` + `.animate-text-reveal`.
- **Foil Shimmer & Aurora** (`.foil-shimmer-gold`, `.aurora-backdrop` in `src/app/globals.css`): Used on transition titles, `BirthdaySky`, `WishGardenSection`, and `GiftSection` finale.
- **Ambient Canvases** (`RosePetalsCanvas.tsx`, `StarFieldCanvas.tsx`): Depth-layered petals & starlight with scroll parallax and automatic mobile density scaling.
- **PBR Flower Blooms & Fireflies** (`WishGardenSection.tsx`, `.animate-firefly`): 5 interactive PBR SVG flowers with bloom scaling/rotation and twilight fireflies.
- **Grand Finale Sequence** (`GiftSection.tsx`): Aurora lighting shift, `.animate-gift-lid-lift`, glowing interior light, multi-stage `canvas-confetti` fireworks, and `Atif` signature reveal.
