<img src="public/icons/icon.svg" width="64" height="64" alt="">

# Fast Chinese

Aprende chino rápido · Learn Chinese fast.

A minimalist app that teaches Mandarin to Spanish speakers first and English speakers second: the most used words first, review just before you forget, and real practice for ear, voice and hand. Every lesson unlocks a short piece of Chinese history.

Created in [T3 Code](https://t3.codes).

## Try it

```bash
npm install
npm run dev          # http://localhost:5173
```

On your phone, on the same Wi-Fi:

```bash
npm run dev:phone    # then open the "Network" address it prints
```

Notes for testing:

- **Audio** uses the device's Chinese text-to-speech voice. Chrome, Edge and Safari have one; if a device has none, Profile shows a warning.
- **Speaking exercises** use the browser's speech recognition, which needs Chrome, Edge or Safari and a secure page (localhost or https). Over the plain Wi-Fi address they fall back to listen-and-repeat.
- **Profile → Testing → Unlock every lesson** opens the whole course without playing it in order.
- Progress is stored on the device. Profile has export, import and erase.

## What is in version 0.1

- 9 lessons in 4 units: tones, pinyin for Spanish and English speakers, greetings, pronouns, countries, numbers to 99, pictographic characters, shopping
- 8 exercise types: teaching cards, reading, listening, tone recognition, pair matching, sentence building, character writing with stroke order, speaking
- Spaced-repetition review, daily goal, streak, stars, levels
- 9 illustrated history cards, unlocked one per lesson
- Spanish and English interface, light and dark themes, installable and offline (PWA)

## Develop

| Command | |
| --- | --- |
| `npm run check` | Typecheck, tests, build and browser smoke test. The definition of done |
| `npm test` | Unit tests and the content quality gate |
| `npm run smoke` | Plays the built app in Chrome or Edge; screenshots in `.smoke/` |

React 19, TypeScript, Vite. No backend. See [CLAUDE.md](CLAUDE.md) for the code map.

## How it gets built

This project is set up as a small factory of AI agents: specialised roles, work orders and quality gates. Start at [factory/README.md](factory/README.md).

- Roster: [.claude/agents/](.claude/agents)
- Queue: [factory/work-orders/](factory/work-orders)
- What comes next: [factory/roadmap.md](factory/roadmap.md)
- Path to the App Store and Play Store: [docs/store-release.md](docs/store-release.md)
