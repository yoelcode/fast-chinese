# WO-004 · Speech adapter so audio works in the native apps

| | |
| --- | --- |
| **Status** | ready |
| **Owner** | `frontend-engineer` |
| **Depends on** | nothing (integration test needs WO-003) |
| **May edit** | `src/engine/speech.ts`, new files under `src/engine/`, tests, `package.json` |
| **Gates** | G4, G5 |

## Goal

Every word is audible and speaking exercises work whether the app runs in a browser or inside the Capacitor shell.

## Brief

Today `src/engine/speech.ts` calls the Web Speech API directly. That works in desktop and mobile browsers, but:

- Android's system webview does not implement `speechSynthesis`.
- iOS's webview does not implement speech recognition.
- Even in browsers, quality depends on the installed voices, and some devices have no Chinese voice at all (the Profile screen already warns about this).

Do this in two steps:

1. **Introduce a provider interface** behind the existing exports (`speak`, `stopSpeaking`, `canSpeak`, `hasChineseVoice`, `listen`, `canRecognize`, `primeSpeech`, `onVoicesChanged`). The current code becomes the `web` provider. No screen should change.
2. **Add a `native` provider** selected when `Capacitor.isNativePlatform()` is true, using community text-to-speech and speech-recognition plugins. Check which plugins are current and maintained before choosing; record the choice and the reason.

Also evaluate, and report on without building: shipping pre-generated audio files per item (best and most consistent quality, works offline, costs storage and a generation pipeline) versus relying on device voices. Give sizes and a recommendation.

## Acceptance

- [ ] Web behaviour unchanged; `npm run check` passes
- [ ] Provider selection covered by a unit test
- [ ] On an Android device or emulator: a word is spoken in Mandarin, and a speaking exercise recognises 你好
- [ ] Microphone permission is requested only when the learner first taps the microphone, with a clear reason string
- [ ] The evaluation of recorded audio is written into this order's result

## Out of scope

Building the recorded-audio pipeline itself.

---

## Result

## Review
