# Content Editing Guide

All personalized text, dates, photographs, timeline milestones, letters, music, and final messages are centralized in:

- **`src/config/content.ts`**

## 1. Updating Names, Dates & Messages
Open `src/config/content.ts` and edit `SITE_CONFIG`:
- `names.recipient`: `"Aishani"`
- `names.sender`: `"Atif"` (`senderRole`: `"Older Brother (Dada)"`)
- `dates.birthdayTarget`: `"2026-12-29T00:00:00+05:30"` (`Asia/Kolkata`)
- `specialMessages`: Edit `openingGreeting`, `specialMessage`, `wishes`, `quote`, and `finalAppreciation`.
- `loveLetter`: Edit `salutation`, `paragraphs`, `birthdayWish`, `closing` (`"With Best Wishes,"`), and `signature` (`"Atif"`).
- `hiddenMessages`: Edit the 4 discoverable birthday wish tokens.
- `finalGift`: Edit `messageBody`, `signoff`, `senderName`, and `footerSignature`.

## 2. Adding Aishani's Photographs
1. Place permitted image files (`.jpg`, `.jpeg`, `.png`, `.webp`) in **`public/photos/`** using clear filenames:
   - `public/photos/aishani-01.jpg`
   - `public/photos/aishani-02.jpg`
2. Update `SITE_CONFIG.gallery.photos` in `src/config/content.ts`:
   - Set `url` to `"/photos/aishani-01.jpg"`
   - Set `isPlaceholder: false`
   - Update `title`, `caption`, `date`, and `category` (`"Portraits"`, `"Celebrations"`, `"Memories"`, or custom categories in `SITE_CONFIG.gallery.categories`).

> **Privacy Reminder:** Files inside `public/` are served as static assets by URL. Only place photographs and audio files in `public/` that you have permission to share and are comfortable serving statically.

## 3. Adding Timeline Milestones
Update `SITE_CONFIG.timeline` in `src/config/content.ts`:
- Each entry supports `id`, `title`, `date`, `year`, `tag`, `description`, `image` (optional), `caption` (optional), `quote` (optional), and `isPlaceholder`.
- Entries with `isPlaceholder: true` are **automatically hidden in production builds** (`NODE_ENV !== "development"`) and shown with a `DEV PLACEHOLDER` badge only during local development. Set `isPlaceholder: false` when adding real milestones.

## 4. Customizing Background Music
1. Place a permitted `.mp3` file at **`public/music/aishani-birthday.mp3`**.
2. In `src/config/content.ts`, set `SITE_CONFIG.music.audioSrc` to `"/music/aishani-birthday.mp3"` and update `trackTitle` / `artist`.
3. Leave `audioSrc` as `""` to use the built-in Web Audio piano chime synthesizer with zero network requests.
