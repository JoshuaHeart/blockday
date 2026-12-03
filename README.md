# Blockday

A game-style day tracker. Score your days out of 10 for productivity and enjoyment, clear quests, keep habit streaks, and level up while a pixel landscape follows your real clock.

**Open the app:** https://joshuaheart.github.io/blockday/

Quill Quest, the essay app, lives in its own repo and at its own address: https://joshuaheart.github.io/quillquest/. The `quill/` folder here only holds a page that points there.

## Install it

- **iPhone or iPad:** open the link in Safari, tap the Share button, then **Add to Home Screen**.
- **Android:** open the link in Chrome, then tap **Install** (or ⋮ → **Add to Home screen**).
- **Mac or Windows (Chrome or Edge):** click the install icon at the right end of the address bar.

It opens full-screen with its own icon and works offline.

## Your data

Everything you log is saved in the browser storage of the device you use, so each device keeps its own copy. Use **Weights → Backup** to save a backup file, and to restore it on this device or another one. Removing the app from your home screen can delete its data, so save a backup first.

## How it's built

| File | What it is |
|---|---|
| `src/blockday.html` | The whole app: HTML, CSS and JavaScript in one file. The same file also runs as a Claude artifact. |
| `tools/build.mjs` | Turns `src/blockday.html` into the page GitHub Pages serves, plus its offline service worker. |
| `tools/sw.template.js` | The service worker. It caches the app so it opens offline. |
| `index.html`, `sw.js` | Built files. Don't edit these by hand. |
| `manifest.webmanifest` | Tells phones the app's name, icon and colors, and to open it full-screen. |
| `icons/` | App icons. |

## Making changes

1. Edit `src/blockday.html`.
2. Run `node tools/build.mjs`.
3. Commit and push. GitHub Pages updates in about a minute, and the app picks up the new version the next time it opens with internet.
