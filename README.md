# Deeksha & Sainik - Wedding Website (React + Vite)

## Run on your computer
    npm install
    npm run dev          (opens http://localhost:5173)

## Deploy on Vercel
Push to GitHub and import the repo in Vercel (Framework: Vite, Build: `npm run build`, Output: `dist`).
Do NOT upload `node_modules` or `dist` (the `.gitignore` already excludes them).

## Folder guide
- `public/images/`  all pictures (torana-corner.png, torana-tile.png, ganesha.png, divider.png, toile.png, scene.webp, closing.webp)
- `public/music.mp3`  ADD your song here (the music button plays it)
- `src/index.css`  all styling and media queries
- `src/components/`  one file per section; names, dates and text (English + Kannada) are at the top of each file

## Common edits
- Names, date, venue (first screen): `Hero.jsx`
- Invitation text: `Couple.jsx`
- Parents: `Families.jsx`
- Map link and calendar time: `Venue.jsx`
- Countdown date: `Countdown.jsx`
- Schedule and notes: `MoreDetails.jsx`
- Scratch card message: `ScratchCard.jsx`
- Final names and thanks: `Closing.jsx`
