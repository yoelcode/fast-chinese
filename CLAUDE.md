# Fast Chinese

A minimalist app that teaches Mandarin Chinese fast, to Spanish speakers first and English speakers second. One web codebase (PWA) that will be wrapped with Capacitor for the App Store and Play Store.

Every agent working in this repo reads this file. The detailed rules live in `factory/`; this page is the map and the non-negotiables.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server on localhost |
| `npm run dev:phone` | Dev server reachable from a phone on the same Wi-Fi |
| `npm test` | Unit tests, including the content quality gate |
| `npm run typecheck` | TypeScript |
| `npm run build` | Production build into `dist/` |
| `npm run smoke` | Plays the built app in a real browser, screenshots into `.smoke/` |
| `npm run check` | All of the above in order. **This is the definition of done.** |
| `npm run icons` | Regenerates the app icons |
| `scripts/make-audio.py` | Records the voice clips that are missing. Needed after adding any Chinese text; setup is at the top of the file |

GitHub Actions runs `npm run check` on every push to `master` and on every pull request (`.github/workflows/check.yml`), in Spanish/light and English/dark.

## Where things live

```
src/content/     Course data: units, lessons, items, history cards. No UI code.
  types.ts         The content schema
  units/*.ts       One file per unit (items + lessons)
  history.ts       History cards
  content.test.ts  The content quality gate
src/engine/      Pure logic: exercise generator, spaced repetition, pinyin, speech, sounds
src/state/       Learner progress (localStorage)
src/session/     The lesson player and one component per exercise type
src/screens/     Learn, Review, History, Profile, Onboarding
src/art/         Illustrations as inline SVG components
src/ui/          Shared components (Word, Sheet, StrokeBox, icons)
src/i18n/ui.ts   Interface strings, Spanish and English
src/styles.css   All styling; design tokens at the top
scripts/         sync-hanzi (stroke data), make-icons, smoke test
factory/         How agents build this product: specs, roadmap, work orders
.claude/agents/  The agent roster
```

## Non-negotiables

1. **Content is data.** Lessons are added in `src/content/`, never by writing screens. If a lesson needs something the schema cannot express, that is an engine work order, not a workaround.
2. **Bilingual always.** Every learner-facing string exists in Spanish and English. Spanish is written first and is not a translation of the English: explanations use Spanish sounds and Spanish grammar as the reference point.
3. **Item ids are forever.** Progress is stored against `Item.id` and `Lesson.id`. Never rename or reuse one.
4. **Chinese must be verified.** Hanzi, pinyin (with tone marks) and meanings are checked by the `linguist-reviewer` agent, a different agent from the one that wrote them. Never ship Chinese that only its author has read.
5. **History must be sourced.** Every date and claim in a history card is checked against two independent sources and stays conservative ("is thought to", "about") where historians disagree.
6. **One visual language.** Colours come from the tokens in `src/styles.css`. No new colours, fonts, shadows or dependencies without a design work order. No emoji in the interface; icons are SVG.
7. **Speech goes through `src/engine/speech.ts`.** It plays the recorded clip in `public/audio/` and falls back to the device voice. Nothing else touches the Web Speech API, so the native builds can swap it. New Chinese text needs its clip: `npm test` fails until it is recorded.
8. **`npm run check` passes before a work order is reported done.** Report failures as failures.

## How work flows

Work arrives as a work order in `factory/work-orders/`. Each order names one owner agent, the files it may touch and its acceptance checks. See `factory/README.md` for the stations and gates, and `.claude/agents/` for the roster.
