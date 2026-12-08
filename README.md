# Ganesh Mamaya – Cinematic Telugu Birthday Surprise Website 🎉

A luxury, mobile-first, interactive Telugu birthday surprise website crafted for **Ganesh Mamaya** (09 December 1988) in a deep obsidian black, champagne gold, and warm white aesthetic.

## ✨ Features

- **Cinematic Introduction**: Floating golden particles, warm spotlight, and user-initiated music playback.
- **Grand Birthday Reveal**: Dynamic age calculation from `1988-12-09`, automatic **Birthday Celebration Mode** on December 9th (plus normal viewing mode on other dates), golden fireworks, and confetti.
- **Personal Photo Gallery**: Responsive cards with golden hover effects, lazy loading, click-to-expand lightbox with keyboard + mobile swipe support, and graceful placeholder cards when photos aren't added yet.
- **Special Memories & Funny Edition**: Heartfelt Telugu family messages and a randomizer for respectful, family-friendly Telugu birthday jokes.
- **Personal Letter**: Sealed golden-wax envelope animation that opens to reveal a heartfelt Telugu birthday letter.
- **Interactive 3D-Style Birthday Cake**: Light the candles, blow them out via microphone (optional permission) or click, and trigger golden fireworks + confetti.
- **Birthday Gift Box**: Animated golden gift box reveal with a special family message.
- **Floating Music Player**: Play/pause, mute/unmute (persisted in session), volume slider, animated equalizer, and graceful fallback if the audio file is missing.
- **Grand Finale & Sharing**: Full-screen celebration with native Web Share API, clipboard-copy fallback, and replay button.

---

## 🚀 Running Locally

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Start the development server**:
   ```bash
   npm run dev
   ```
3. **Build for production**:
   ```bash
   npm run build
   ```
4. **Preview production build**:
   ```bash
   npm run preview
   ```

---

## 📸 How to Add Personal Photographs

1. Place your photographs in:
   ```
   public/images/mamaya/
   ```
2. Recommended filenames:
   - `mamaya-01.jpg`
   - `mamaya-02.jpg`
   - `mamaya-03.jpg`
   - `mamaya-04.jpg`
   - `mamaya-05.jpg`
   - `family-01.jpg`
   - `family-02.jpg`
3. To add, remove, or update captions/titles without touching any React components, edit:
   [`src/data/galleryImages.ts`](src/data/galleryImages.ts)

---

## 🎵 How to Add / Replace Birthday Music

1. Place your MP3 file at:
   ```
   public/audio/birthday-music.mp3
   ```
2. If you want to use a different filename or path, update `musicPath` in:
   [`src/data/birthdayContent.ts`](src/data/birthdayContent.ts)

*(If no audio file is present, the website handles it gracefully without crashing and shows a subtle "Music unavailable" state in the player.)*

---

## ✍️ How to Edit Telugu Messages & Jokes

- **Intro, Reveal, Memories, Personal Letter, Cake, Gift Box, and Finale**:
  Edit [`src/data/birthdayContent.ts`](src/data/birthdayContent.ts).
- **Funny Telugu Jokes**:
  Edit [`src/data/jokes.ts`](src/data/jokes.ts).

---

## ▲ Deploying on Vercel

This project is pre-configured for static deployment on **Vercel** with [`vercel.json`](vercel.json) SPA routing fallback.

1. Push this repository to GitHub / GitLab / Bitbucket (or use the Vercel CLI).
2. Import the project in [Vercel](https://vercel.com).
3. Keep the default Vite settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy** — no environment variables or backend databases are required.
