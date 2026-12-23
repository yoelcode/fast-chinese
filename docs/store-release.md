# From web app to the App Store and Play Store

The plan for shipping Fast Chinese natively. **Status: not started.** This document was written from general knowledge of the tools, not from a completed release. The release engineer must check each step against current documentation and correct this file as they go (see `factory/work-orders/WO-003-capacitor-shell.md`).

## Why Capacitor

The app is a web app by design: one codebase, instant updates on the web, and character writing and stroke animation that rely on web technology. Capacitor wraps that same build in a native shell for each store. The alternative, rewriting in React Native or Flutter, would mean maintaining a second implementation of everything for no benefit to learners at this stage.

What already makes the build shell-ready:

- `base: './'` in `vite.config.ts`: all asset paths are relative.
- No backend, no cookies, no third-party requests. Everything works offline.
- Safe-area insets are handled in `src/styles.css`.
- `public/icons/icon-1024.png` is the icon master (`npm run icons`).

## Known gaps before a native release

| Gap | Why it matters | Where it is tracked |
| --- | --- | --- |
| Speech in webviews | Android's webview has no speech synthesis; iOS's has no speech recognition. Without a native adapter the app is silent on Android | WO-004 |
| Storage durability | The operating system may clear webview localStorage under storage pressure (notably iOS). Move progress to Capacitor Preferences or a file | to be ordered |
| Service worker | Not needed inside the shell (files are local). Disable PWA registration in native builds | WO-003 |
| Export / import of progress | Uses a browser download; needs the Filesystem and Share plugins natively | to be ordered |
| Reminders | Local notifications for the daily goal | roadmap |
| Independent language review | Do not put unreviewed Chinese in front of store users | WO-002 |

## Steps (outline)

1. **Decide identifiers** with the product owner: app id (reverse-domain, permanent) and display name.
2. **Add Capacitor**: install the core, CLI, Android and iOS packages; `npx cap init` with `webDir: dist`; `npx cap add android`; `npx cap add ios` (on a Mac).
3. **Build loop**: `npm run build && npx cap sync`, then open the native project (`npx cap open android`).
4. **Native speech adapter** (WO-004) and storage move.
5. **Assets**: generate icons and splash screens from the 1024 master; set status-bar style for light and dark.
6. **Test on devices**: audio, microphone permission flow, offline lesson, restart persistence, small and large screens.
7. **Store accounts and listings**: Apple Developer Program and Google Play Console (both paid, both the owner's accounts). Listing text in Spanish and English, screenshots (the `.smoke/` screenshots are a starting point), privacy declarations (the app collects no data today), age rating.
8. **Signing**: Android upload keystore, Apple certificates and provisioning. Stored outside the repository; document where.
9. **Submit**: internal testing track / TestFlight first, then review.

## Requirements to check at the time

These change every year, so they are deliberately not written down here as facts: minimum Android target API level for new apps, Apple's Xcode and SDK requirement, privacy manifest rules, and whether Google still requires a closed test with a minimum number of testers for new personal developer accounts.

## Web release

The web version is published to GitHub Pages by the `deploy` job in `.github/workflows/check.yml`, after the check passes on `master` (WO-020). Any other static host works too: upload `dist/`. HTTPS is required for installation, offline support and the microphone.
