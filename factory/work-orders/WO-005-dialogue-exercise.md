# WO-005 · New exercise type: mini dialogue

| | |
| --- | --- |
| **Status** | done |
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

- [x] Type, generator, component, strings in both languages, smoke coverage
- [x] Generator tests extended; a lesson without dialogues is unchanged
- [x] Screenshots reviewed at 390 px, light and dark, Spanish and English
- [x] `npm run check` passes

## Out of scope

Free conversation, speech input inside dialogues.

---

## Result

`frontend-engineer`, 2026-12-14. Not committed.

### What was built

- **Schema** (`src/content/types.ts`): `Lesson.dialogues?: Dialogue[]`. A `Dialogue` is `lines: { speaker: 'a' | 'b'; item; gap?: { wrong: [id, id] } }[]`. Lines are item ids, so audio, pinyin and review scheduling come from existing items. The two wrong replies are **written by the author**, not drawn at random: in a dialogue a random lesson sentence is often a defensible reply (for example 我不懂 to 你会说中文吗？), and only a person can rule that out. No stored data changes, so no store version bump.
- **Generator** (`src/engine/exercises.ts`): `dialogueStep()`, plus a `'dialogue'` variant in `Step`. `buildLesson` adds at most one dialogue (picked at random if several are authored), right after the build and write steps. The dialogue is drawn *last*, after every other random choice, so a lesson without dialogues consumes the same random numbers and comes out identical. `buildReview` and `buildUnitTest` never produce dialogues.
- **Step** (`src/session/steps/DialogueStep.tsx`): lines appear one at a time as bubbles (speaker a on the left, b on the right, no avatars) and are spoken through `usePlay`. At the gap, a dashed "Te toca / Your turn" bubble and three reply options (hanzi with pinyin) appear. After the answer, the gap fills with the right reply and the whole exchange plays from the top. A "Escuchar otra vez / Listen again" chip (it becomes "Parar / Stop" while playing) replays the lines heard so far. Speech is cancelled on unmount. Each line waits for speech to end but never longer than 1.8 s + 0.45 s per character, so a silent or stuck voice engine cannot stall the step. Number keys 1 to 3 answer. Each bubble carries a screen-reader-only "Persona A/B" label, so the speaker is not conveyed by position alone.
- **Session** (`src/session/Session.tsx`): renders the step, reshuffles options on a retry, and skips its usual after-answer audio for dialogues, which play themselves.
- **Strings** (`src/i18n/ui.ts`): `qDialogue`, `yourTurn`, `speakerA`, `speakerB`, `listenAgain`, in Spanish and English.
- **Styles** (`src/styles.css`): `.bubble*`, `.dialogue*` and a `.sr-only` utility. Existing tokens only. The speaking bubble gets an **ink** border, not the reader's red: in screenshots, a red-tinted bubble next to the wrong and right answers read as "wrong".
- **Docs**: a "Meaning from context" row in `pedagogy.md` (it also applies Chunks and Active recall), and a "Lesson dialogues" section in `content-spec.md` with the [test] rules and how to write fair wrong replies.

### Where the proof went: the content test decided

The work order's line 我很好，谢谢 does not exist as an item anywhere in the course, so it cannot be a dialogue line as written. I tried the nearest existing item, 我们很好。 (`s-women-hen-hao`), in `l-hello`. The gate failed: `s-women-hen-hao is not taught by l-hello or earlier`. Following the order, it moved to **`l-people`**, where it passes:

| Lesson | Lines (gap marked) | Wrong replies |
| --- | --- | --- |
| `l-people` (proof) | a 你好 · b 你好吗？ · a **我们很好。** | 他是我爸爸。 / 她是我妈妈。 |
| `l-countries` | a 你是美国人吗？ · b **我是西班牙人。** | 他也是中国人。 / 我不是中国人。 |
| `l-today` | a 你现在忙吗？ · b **今天我很忙。** | 我晚上不喝茶。 / 我明天去中国。 |
| `l-dates` | a 你生日几月几号？ · b **明天是我生日！** | 今天星期五。 / 今天几号？ |

The last three use only that lesson's own sentence items, both for the lines and for the wrong replies. No Chinese text was added or changed; only `dialogues` fields were added to `u2-first-words.ts` and `u6-time.ts`.

**Needs `linguist-reviewer` (naturalness of each exchange):**
1. `l-people`: answering 你好吗？ (singular "you") with 我们很好 ("we are fine") is a little off. The real fix is a content order for a sentence item 我很好。 or 我很好，谢谢。 in `l-people` (all of its words are known by then); the dialogue can then switch its gap to it. Note for `lesson-author`.
2. `l-countries`: is 我不是中国人 a fair *wrong* reply to 你是美国人吗？, or could a listener defend it?
3. `l-today`: 今天我很忙 as the answer to 你现在忙吗 (today versus right now); and is 我明天去中国 clearly wrong as a reply?
4. `l-dates`: is 今天几号？ (answering a question with a question) clearly wrong?

### Tests added

- `content.test.ts`, "lesson dialogues", for each authored dialogue: two or three lines and both speakers; every line taught in this lesson or earlier; exactly one gap, not the first line, on an item this lesson teaches; two wrong replies that are already taught, are not lines of the same dialogue, and differ from the answer in characters and in both meanings.
- `engine.test.ts`:
  - In the all-lessons generator test (4 seeds): a dialogue step appears exactly when the lesson has dialogues, sits right after the last build or write step, and its options are fair.
  - "leaves a lesson without dialogues exactly as it was": with the same seed, a lesson with an added dialogue equals the same lesson without one, step for step, once the dialogue step is removed.
  - "keeps dialogues out of reviews and unit tests".

### Verified

- `npm run check` passes: sync, typecheck, 320 tests, build, smoke (es, light).
- `SMOKE_LANG=en node scripts/smoke.mjs`: OK. `SMOKE_SCHEME=dark node scripts/smoke.mjs`: OK.
- Smoke now also plays lesson 4 (`l-people`) and fails if it has no dialogue step. A new `dialogue` branch waits for the replies, picks one, checks that the gap bubble filled, and takes screenshots. The existing write, type, build and speak branches are unchanged.
- I looked at `lesson4-dialogue`, `-dialogue-gap` and `-dialogue-feedback` at 390 px in es-light, en-light and es-dark. Nothing overflows: the longest option (她是我妈妈。) fits, and "Completa la conversación" stays on one line. Sides are clear in both themes, the ink speaking border shows in both, and the feedback bar does not hide the exchange. Both a wrong answer (es-light, first run) and a right one (en-light, dark) were seen.

### Not verified

- Real speech: smoke runs with `--mute-audio`. I did not hear the line-by-line pacing on a phone, and I did not check iOS's need for a tap before automatic speech (`primeSpeech` already runs when a lesson opens).
- English with the dark theme was not run as its own combination.
- A screen reader and reduced motion were not tried by hand. The bubble and option animations use the global reduced-motion rule.
- Bundle: the build reports 165 kB gzipped, above the ~120 kB budget in the brief. This change adds about 3 kB (gzip of the new component plus the diff). The rest predates this order or comes from content growth, including unit 7, which another agent added in parallel. This is worth its own look.

## Review

## Language re-check

`linguist-reviewer`, 2026-12-14. Scope, as ordered: (1) the WO-011 fixes in `u7-around.ts`, (2) the WO-012 fixes in the three new history cards, (3) the new item `s-wo-hen-hao`, (4) the four lesson dialogues and the four open questions above. I read the working tree (u7 is untracked, so I read the whole file; the rest via `git diff`). `npx vitest run src/content`: 262/262 pass. Sources: CC-CEDICT/MDBG for 一直 senses; otherwise the sources cited in the WO-011 and WO-012 reviews. I could not listen to TTS.

### 1. Unit 7 fixes (WO-011): all applied correctly

| # | Item | Now reads | Verdict |
| --- | --- | --- | --- |
| 1 | `yizhi` meaning; `l-directions` subtitle | «todo recto» / "straight ahead"; «Recto, a la izquierda y ¡ya hemos llegado!» / "Left, right, straight ahead, and here we are" | Correct |
| 2 | `zuo-sit` meaning | «sentarse; ir en» / "to sit; to ride, take" | Correct, matches the note's order |
| 3 | `r-airport` line 6 | 我帮你 = «¡Te ayudo yo!» / "I'll help you!" | Correct, es and en now agree; Q2 still follows |
| 4 | `zuo-left`, `cesuo` en anchors | "dzwoh"; "tsuh swoh" | Correct, consistent with u6 `zuotian` |
| 5 | File header | Matches what `Word` and the show card actually display | Correct |
| 6 | `chuzuche` note | «Lo verás escrito en muchos taxis» / "You will see it written on many taxis" | Correct, no longer overclaims |
| 7 | `yizhi` note | «también significa «todo el rato»: 我一直很忙» / "It also means "all along": 我一直很忙" | Correct (see style note a) |
| 8 | `you-right` note | «La misma forma de mano» / "The same hand shape" | Correct |
| 9 | `wang-toward` note | «los dos primeros suben solos» / "the first two rise by themselves" | Correct: 往左走 → wáng zuó zǒu |
| 12 | `nar-where` note | «En el sur, y por escrito, se dice 哪里 (nǎ lǐ)» / "In the south, and in writing…" | Correct |
| 13 | `zuo-sit` note | «Ojo: 坐 cae (zuò); 左 baja y sube (zuǒ)» / "Careful: 坐 falls…; 左 dips and rises" | Correct |
| 15 | `r-hotel` Q1 option 3 | «Lejos de la estación» / "Far from the station" | Correct, es and en now agree |

Style points 10, 11 and 14 were not applied. They were optional, so this is fine. No new Chinese was introduced, and the hanzi and pinyin in the changed lines are unchanged and correct.

### 2. History cards (WO-012): all applied correctly

| # | Card ¶ | Verdict |
| --- | --- | --- |
| 1 | h-grand-canal ¶3: «En chino, un canal es 运河» / "In Chinese, a canal is 运河" | Correct. 运河 is now presented as the common noun. |
| 2 | h-marco-polo ¶3: "most specialists think he did… The debate goes on"; «la producción de sal» | Correct. Conservative, and es/en agree. |
| 3 | h-marco-polo ¶1: «Cambaluc» (es), "Khanbaliq" (en) | Correct |
| 4 | h-compass ¶1: «aún se discute cómo funcionaba» | Correct, matches "how it worked is still debated" |
| 5 | h-grand-canal ¶2: «el primer tramo, de hacia el 486 a. C.» / "the first stretch dates from about 486 BCE" | Correct, narrowed to the canal's own first section |
| style | h-marco-polo ¶2 «papel moneda hecho con corteza de morera»; h-compass ¶2 "slightly east of due south", «Las pruebas firmes llegan con los Song» | Correct |

All 18 paragraphs were measured and are ≤ 320 characters (longest: h-marco-polo ¶3 es, 314). Keywords 指南针 zhǐ nán zhēn, 运河 yùn hé and 北京 Běi jīng are unchanged and correct.

### 3. New item `s-wo-hen-hao`: correct

我很好。 · `wǒ hěn hǎo` · tokens 我 / 很 / 好 · «Estoy bien.» / "I'm fine."

- Simplified forms and dictionary tones are correct. Writing three third tones unchanged follows the course convention (`wǒ men hěn hǎo`), and the TTS applies the sandhi. There are no polyphones, so audio risk is low.
- The meaning is right in both languages, and they agree. Leaving 很 out of the translation is correct: in 我很好 it is the default adjective link, not "very".
- Id is unique; l-people now has 10 items (≤ 12).

### 4. Dialogues: rulings on the four open questions

**l-people**: 你好 → 你好吗？ → **我很好。** Wrong: 他是我爸爸。 / 她是我妈妈。
- **Q1 resolved.** 我很好 is the natural answer to 你好吗？ and now replaces 我们很好. Do not put 我们很好 back as a wrong reply: it is a defensible answer.
- Both wrong replies are clearly wrong. Neither tells you how the speaker is.
- The exchange is acceptable. In real speech B would usually return the greeting first (你好！你好吗？), but replying to a greeting with 你好吗？ is fine for this level. **Pass.**

**l-countries**: 你是美国人吗？ → **我是西班牙人。** Wrong: 他也是中国人。 / 我不是中国人。
- 我是西班牙人 is a natural indirect "no", the case the spec itself describes.
- **Q2: 我不是中国人 is a fair wrong reply.** It does not answer the question asked: nobody asked about China, and it says nothing about being American. A listener who hears 美国 correctly cannot defend it. A listener who mishears 美国 as 中国 will pick it, and that is the listening skill this distractor should test.
- 他也是中国人 is clearly wrong (wrong person; 也 has no antecedent). **Pass.**

**l-today**: 你现在忙吗？ → **今天我很忙。** Wrong: 我晚上不喝茶。 / 我明天去中国。
- **Q3a: 今天我很忙 is natural** as a reply to 现在忙吗. "Busy today" covers "busy now" and is an ordinary yes-answer. The es and en lines also work as a pair.
- 我晚上不喝茶 is clearly wrong.
- **Q3b: 我明天去中国 is not clearly wrong.** "Are you busy right now?" / "I'm going to China tomorrow." is a natural indirect yes: I'm packing, so I'm busy. It fails the spec's own rule that no wrong option may also be a natural reply. A learner who understood every word could pick it and be marked wrong. *Confidence: likely.* **Change required.**
  - Replace the gap with `gap: { wrong: ['s-wo-wanshang-bu-he-cha', 's-jiaozi-hen-haochi'] }`. 饺子很好吃。 is taught in u5. It has the same 很 + adjective shape as the answer, so the learner must use the meaning, not the shape, and it cannot be heard as a reply to "Are you busy?".
  - The same dialogue is the worked example in `factory/specs/content-spec.md` (line 73). Update that example to the same ids so the spec does not model the weak distractor. That file belongs to this order's owner; I edited nothing.

**l-dates**: 你生日几月几号？ → **明天是我生日！** Wrong: 今天星期五。 / 今天几号？
- The answer is natural. It is an indirect but complete answer, and a pleasant one.
- 今天星期五 is clearly wrong: a weekday is not a birthday date.
- **Q4: 今天几号？ is not safely wrong.** Answering a question with a question is not wrong in itself. Here it is a natural teasing lead-in: "What's today's date?", followed by "the 10th", followed by "then it's tomorrow!". That is exactly what the right answer does in one step. A careful listener could defend it. *Confidence: likely.* **Change required.**
  - Replace the gap with `gap: { wrong: ['s-jintian-xingqi-wu', 's-xianzai-san-dian-ban'] }`. 现在三点半。 is taught in l-clock, the lesson before l-dates. It is a time of day, not a date, so it is clearly wrong but in the same field, and it still tests hearing 几月几号.

### Style suggestions (not errors)

a. `yizhi` en note: "all along" fits 我一直很忙 less well than "the whole time" ("I've been busy the whole time"). Optional: `It also means "the whole time": 我一直很忙.`
b. `s-women-hen-hao` («Estamos muy bien.» / "We are very well.") now sits in the same lesson as «Estoy bien.» / "I'm fine.". If you want them to match, use «Estamos bien.» / "We're fine." That changes the meaning text only, and the id stays. Optional.
c. `wang-toward` note: «como en 你好» could be read as saying 你好 has two rising syllables. «como el 你 de 你好» / "like the 你 in 你好" would be tighter. Optional.

### Count

- Unit 7: 12 applied changes re-checked (should-fix 1–6, with 1 in two places; style 7, 8, 9, 12, 13, 15).
- History: 5 fixes and 3 style edits re-checked, and 18 paragraph lengths measured.
- 1 new sentence item.
- 4 dialogues: 9 lines and 8 wrong replies, plus the spec example.

Nothing outside this scope was re-reviewed. I did not hear any TTS output.

### Verdict

**Changes required**, in the l-today and l-dates dialogues only. Swap one wrong reply in each, using the ids above, and update the `content-spec.md` example to match. All other areas **pass**: the unit 7 fixes, the three history cards, `s-wo-hen-hao`, and the l-people and l-countries dialogues. After the swap I will re-check only those two `gap.wrong` lists.
