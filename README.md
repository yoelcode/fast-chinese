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

On your phone, installed and always up to date:

1. Every push to `master` that passes the check is published to GitHub Pages: <https://yoelcode.github.io/fast-chinese/>. It needs Settings → Pages → Source: **GitHub Actions**, once.
2. On iPhone, open that address in Safari and choose Share → Add to Home Screen. On Android, Chrome offers to install it.
3. When there is a new version, the app shows "Hay una versión nueva · Actualizar". Profile → Buscar actualización looks for one at once and says which version is installed.

In the installed iPhone app, longer answers are checked by the learner: WebKit gives Home Screen apps no speech recognition. Tones of single syllables are still checked. The Safari tab and the installed app keep separate progress.

On your phone, on the same Wi-Fi:

```bash
npm run dev:phone    # then open the "Network" address it prints
```

Notes for testing:

- **Audio** is recorded: every word and sentence has its clip in `public/audio/`, so it sounds the same on every phone. The device's own voice is only a fallback. Profile → Test audio says which one played.
- **Speaking exercises** check the tone of single syllables on the device. Longer answers use the browser's speech recognition, which needs Chrome, Edge or Safari and a secure page (localhost or https). Over the plain Wi-Fi address they fall back to listen-and-repeat.
- **Profile → Testing → Unlock every lesson** opens the whole course without playing it in order.
- Progress is stored on the device. Profile has export, import and erase.

## What is in version 0.5

- **Course:** 20 lessons in 7 units: tones, pinyin for Spanish and English speakers, greetings, people and countries, numbers, pictographic characters, shopping, asking for help, yes/no answers, food, ordering, paying, today and tomorrow, telling the time, days and dates, asking where things are, directions, getting around by metro, taxi and plane
- **Essentials:** the Pareto principle for vocabulary. In SUBTLEX-CH, a corpus of 33.5 million words of film and TV subtitles, the 100 most frequent words make up 56% of what is said. A separate mode in the Practice tab teaches the 869 most frequent useful words of the top 1000 (79% of speech) in frequency order, five at a time, each with an example sentence. A coverage meter shows the share of spoken Chinese made of words you know, and grows after every session. Frequencies: Cai, Q. & Brysbaert, M. (2010), SUBTLEX-CH, freely available data from Ghent University
- **Exercises (11 types):** teaching cards, reading, listening, tone recognition, pair matching, sentence building, character writing with stroke order, speaking, typing the pinyin, mini dialogues, role-plays
- **Speaking:** repeat a syllable and see whether its tone was right; say reviewed words and sentences from memory; and hold a short role-play in units 2, 4, 5, 6 and 7, where the app says one side and you say the other
- **Mini dialogues:** hear a short exchange between two people and pick the missing reply. The first exercise where meaning comes from context
- **Graded readings:** one short story or dialogue per lesson, using only words already taught. Tap a word for its meaning, hear each line, hide the text to train the ear, then answer comprehension questions
- **Tone trainer:** say a syllable and see your pitch drawn over the right tone. The analysis runs on the device
- **Phrasebook:** search every word and sentence of the course and the Essentials in Chinese, pinyin, Spanish or English. "Show it" puts a phrase in large type so you can show it to a waiter or a taxi driver
- **Unit tests:** learners who already know some Chinese can pass a unit's test and skip it
- **Motivation:** spaced-repetition review, daily goal, streak, stars, levels, a grid of the characters you know, and one illustrated history card per lesson (20)
- **Interface:** Spanish and English, light and dark themes, installable and offline (PWA)

The tone trainer needs microphone access, so it works on localhost, over https or in the store app. Over the plain Wi-Fi address it explains why it cannot listen.

## Voices

- **Words:** [Audio-CMN](https://github.com/hugolpz/audio-cmn/) (CC BY-SA 4.0, 2015), Chen Wang, Yue Tan, Nicolas Vion, Hugo Pierre Lopez. The clips here are trimmed and evened out in volume, and stay under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The tone check is measured on the same recordings
- **Sentences, and words nobody recorded:** made with [Kokoro-82M-v1.1-zh](https://huggingface.co/hexgrad/Kokoro-82M-v1.1-zh) (Apache 2.0), an artificial voice, from the reviewed pinyin

`scripts/make-audio.py` makes them all and explains its setup.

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
