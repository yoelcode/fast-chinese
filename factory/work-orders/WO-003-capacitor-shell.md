# WO-003 · Wrap the app with Capacitor for Android and iOS

| | |
| --- | --- |
| **Status** | ready |
| **Owner** | `release-engineer` |
| **Depends on** | WO-004 for working audio on device (can start in parallel) |
| **May edit** | `capacitor.config.*`, `android/`, `ios/`, `package.json` scripts, `docs/store-release.md`, `.gitignore` |
| **Gates** | G4, G6 |

## Goal

The same web build runs as an installable Android app and iOS app from this repository, so the product owner can test on real phones and later submit to the stores.

## Brief

Follow `docs/store-release.md`. Verify every command and version against the current Capacitor documentation before running it; that file was written from general knowledge, not from a completed release.

Decisions the product owner must make first (ask, do not assume):

- The bundle identifier / application id (for example `com.<owner>.fastchinese`). It cannot be changed after the first store release.
- The display name shown under the icon.
- Whether an Apple developer account and a Google Play developer account exist yet.

This machine is Windows: the Android project can be built here with Android Studio; the iOS project needs a Mac or a cloud build service. Set up Android first and document exactly what is needed for iOS.

## Acceptance

- [ ] `npm run build && npx cap sync` succeeds
- [ ] Debug build installs and launches on an Android emulator or device
- [ ] A lesson can be completed with the device offline; progress survives an app restart
- [ ] Safe areas (notch, gesture bar) look right
- [ ] `docs/store-release.md` updated to match what actually worked
- [ ] No keystore, key or credential committed

## Out of scope

Store listings, screenshots and submission. Native speech (WO-004).

---

## Result

## Review
