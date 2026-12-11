# ICU Tutor (formerly ABG Tutor), iPhone app (web app / PWA)

This folder is a complete installable web app: index.html, manifest.webmanifest,
sw.js (stores every file on the phone at install), fonts/ (IBM Plex, bundled so
nothing loads from the internet) and icons/ (icon.svg plus PNGs 32 to 1024 px, logo.png).
The case generator and the Ask search run entirely on the phone. Written answers
to questions and photo reading need the Claude version of the course.

## Put it online (any static https host)
Upload the whole folder, unchanged, to GitHub Pages, Netlify or Cloudflare Pages.
It must be served over https for offline mode to work.

## Install on iPhone
1. Open the app's https link in Safari.
2. Tap Share, then "Add to Home Screen", then Add.
3. Open ABG Tutor from the home screen once while online. After that it works with no signal.
   Updates download quietly in the background and appear the next time you open it.

Progress in the installed app is stored on the phone, separately from Safari.
When index.html changes, bump VERSION in sw.js so phones pick up the update.

## App Store / native build
Wrapping it with Capacitor needs a Mac with Xcode; installing permanently on a
phone or publishing needs an Apple Developer account (US$99 a year).
