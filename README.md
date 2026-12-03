# Blockday and Quill Quest

Two installable pixel-art apps that live on one GitHub Pages site.

| App | Open it | What it does |
|---|---|---|
| **Blockday** | https://joshuaheart.github.io/blockday/ | Scores your days out of 10 for productivity and enjoyment, with quests, habit streaks, XP and levels. |
| **Quill Quest** | https://joshuaheart.github.io/blockday/quill/ | Turns college essays into a quest map: each school is a realm with its own landscape, each essay a quest you move from brainstorm to done. |

## Install them

- **iPhone or iPad:** open the link in Safari, tap the Share button, then **Add to Home Screen**.
- **Android:** open the link in Chrome, then tap **Install** (or ⋮ → **Add to Home screen**).
- **Mac or Windows (Chrome or Edge):** click the install icon at the right end of the address bar.

Each opens full-screen with its own icon and works offline.

## Your data

Everything you log is saved in the browser storage of the device you use, so each device keeps its own copy. Both apps have a **Backup** card (Blockday: Weights tab; Quill Quest: Stats tab) to save a backup file and restore it on this device or another one. Removing an app from your home screen can delete its data, so save a backup first.

Quill Quest's realms load from `quill/starter.json`, an encrypted copy of the essay tracker. It only opens with the secret code, so the college list isn't readable in this public repo.

## How it's built

| File | What it is |
|---|---|
| `src/blockday.html` | Blockday: HTML, CSS and JavaScript in one file. The same file also runs as a Claude artifact. |
| `quill/src/quillquest.html` | Quill Quest, built the same way. |
| `tools/build.mjs` | Turns each source file into the page GitHub Pages serves, plus its offline service worker. |
| `tools/sw.template.js` | The service worker both apps share. It caches each app so it opens offline. |
| `index.html`, `sw.js`, `quill/index.html`, `quill/sw.js` | Built files. Don't edit these by hand. |
| `manifest.webmanifest`, `quill/manifest.webmanifest` | Tell phones each app's name, icon and colors, and to open it full-screen. |
| `icons/`, `quill/icons/` | App icons. |

## Making changes

1. Edit `src/blockday.html` or `quill/src/quillquest.html`.
2. Run `node tools/build.mjs`.
3. Commit and push. GitHub Pages updates in about a minute, and each app picks up the new version the next time it opens with internet.
