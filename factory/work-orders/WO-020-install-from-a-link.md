# WO-020 · Install from a link, update with one tap

| | |
| --- | --- |
| **Status** | built, waiting for the owner to publish it |
| **Owner** | `release-engineer` |
| **Depends on** | WO-017, WO-018 |
| **May edit** | `.github/workflows/check.yml`, `vite.config.ts`, `src/engine/`, `src/screens/`, `src/ui/`, `src/i18n/ui.ts`, `src/styles.css`, docs |
| **Gates** | G4, G5, G6 |

## Goal

The owner opens one link on an iPhone, adds the app to the Home Screen, and gets each new version with one tap.

## Acceptance

- [x] Passing pushes to `master` are published to GitHub Pages by a `deploy` job
- [x] The app finds a new version when it comes back to the front, and on request in Profile
- [x] A new version never starts in mid-lesson, and progress is kept
- [x] Nothing waits for speech recognition where iPhone does not offer it
- [x] `npm run check` passes
- [ ] Published, installed and updated on a real iPhone

## Out of scope

App Store and TestFlight (WO-003), native speech recognition (WO-004), sync between devices.

---

## Result

- **Updates** (`src/engine/update.ts`): the new version downloads in full, waits, and starts from a card on Home or a row in Profile. It uses the browser's own events. The helper of `vite-plugin-pwa` was tried first and did not report versions found while the app was open.
- **Speech recognition is off in the installed iPhone app.** WebKit bug 225298 (resolved "later") says Home Screen apps do not have it, and reports describe it listening for ever. Longer answers are checked by the learner there.
- **Clips** (`clips.ts`): WebKit for Windows plays MP3 by address but not from memory, so a clip that fails from memory is played by its address, and one that never starts gives up after 4 s.
- **Microphone** (`mic.ts`): a recording ends even when the phone delivers no sound.

Verified with two builds served from `/fast-chinese/`: in Chrome as an iPhone (found, installed, progress kept, opens offline) and in WebKit 27.2 on Windows (start, lesson, voice online). Voice offline does not play in WebKit for Windows; it does in Chrome.

Not verified: a real iPhone, including the microphone in the installed app, voice offline, and the publishing job itself.
