# Content Editing Guide — Aishani's Birthday World

All personalized text, dates, photographs, timeline milestones, letters, music, and final messages are centralized in:

- **`src/config/content.ts`**

## 1. Updating Names, Dates & Messages
Open `src/config/content.ts` and update `SITE_CONFIG`:
- `names.recipient`: `"Aishani"`
- `names.sender`: Replace `"[YOUR NAME]"` with your name or signature.
- `dates.birthdayTarget`: `"2026-12-29T00:00:00+05:30"` (`Asia/Kolkata`).
- `specialMessages`: Edit `openingGreeting`, `specialMessage`, `wishes`, `quote`, and `finalAppreciation`.
- `loveLetter`: Edit `salutation`, `paragraphs`, `birthdayWish`, `closing`, and `signature`.
- `hiddenMessages`: Edit the 4 discoverable birthday wish tokens.
- `finalGift`: Edit `messageBody`, `senderName`, and `footerSignature`.

## 2. Adding Aishani's Photographs
1. Place permitted image files (`.jpg`, `.jpeg`, `.png`, `.webp`) in **`public/photos/`** using clear filenames such as:
   - `public/photos/aishani-01.jpg`
   - `public/photos/aishani-02.jpg`
2. Update `SITE_CONFIG.gallery.photos` in `src/config/content.ts`:
   - Set `url` to `"/photos/aishani-01.jpg"`
   - Set `isPlaceholder: false`
   - Update `title`, `caption`, `date`, and `category` (`"Portraits"`, `"Celebrations"`, `"Memories"`, or your own categories in `SITE_CONFIG.gallery.categories`).

> **Privacy Note:** Files inside `public/` are served as static assets by URL. Only place photographs and audio files in `public/` that you have permission to share and are comfortable serving as static assets. Do not store private addresses, phone numbers, credentials, or sensitive documents in `public/` or `src/config/content.ts`.

## 3. Adding Timeline Milestones
Update `SITE_CONFIG.timeline` in `src/config/content.ts`:
- Each entry supports `id`, `title`, `date`, `year`, `tag`, `description`, `image` (optional), `caption` (optional), and `quote` (optional).
- Entries with `isPlaceholder: true` are automatically hidden in production builds and shown with a `DEV PLACEHOLDER` tag only during local development (`npm run dev`). Set `isPlaceholder: false` when you fill in a real milestone.

## 4. Customizing Music
1. Place a permitted `.mp3` file at **`public/music/aishani-birthday.mp3`** (or update `SITE_CONFIG.music.audioSrc` in `src/config/content.ts`).
2. Update `SITE_CONFIG.music.trackTitle` and `SITE_CONFIG.music.artist`.
3. If no audio file is present, the vinyl player automatically falls back to the built-in Web Audio piano chime synthesizer.
