# WO-005 · New exercise type: mini dialogue

| | |
| --- | --- |
| **Status** | ready |
| **Owner** | `frontend-engineer` |
| **Depends on** | nothing |
| **May edit** | `src/content/types.ts`, `src/engine/exercises.ts`, `src/session/`, `src/i18n/ui.ts`, `src/styles.css`, tests, `scripts/smoke.mjs`, `factory/specs/pedagogy.md`, `factory/specs/content-spec.md` |
| **Gates** | G4, G5 |

## Goal

Learners hear a two- or three-line exchange between two people and pick the right reply. This is the bridge from knowing words to following a conversation, and the first exercise where meaning comes from context.

## Brief

Design, then build:

- **Schema**: a lesson may carry `dialogues`: an ordered list of lines (`speaker`, item id of a sentence already in the lesson) with one line marked as the gap. Reuse existing sentence items so the review system and the audio keep working. Add the content tests that keep authors honest (every line is a known sentence, exactly one gap).
- **Step**: lines appear one at a time as chat bubbles, each spoken aloud; at the gap the learner chooses among three sentences (hanzi with pinyin while new). After answering, the whole dialogue plays through.
- **Generation**: at most one dialogue per lesson, placed after the sentence-building steps.
- **Look**: two bubble alignments, no avatars, no new colours. Follow `factory/specs/design-spec.md`.
- **Proof**: add one dialogue to `l-hello` (你好 / 你好吗？ / 我很好，谢谢) as the example. Note that 我 is taught in the next lesson: either move the dialogue to `l-people` or pick lines that only use known words. The content test must decide, not you.

Write the rule into `pedagogy.md` (which method it serves) and `content-spec.md` (how authors write one).

## Acceptance

- [ ] Type, generator, component, strings in both languages, smoke coverage
- [ ] Generator tests extended; a lesson without dialogues is unchanged
- [ ] Screenshots reviewed at 390 px, light and dark, Spanish and English
- [ ] `npm run check` passes

## Out of scope

Free conversation, speech input inside dialogues.

---

## Result

## Review
