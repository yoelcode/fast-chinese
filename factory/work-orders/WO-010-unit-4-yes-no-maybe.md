# WO-010 · Write the lesson "Yes, no, maybe" (unit 4)

| | |
| --- | --- |
| **Status** | review |
| **Owner** | `lesson-author` |
| **May edit** | `src/content/units/u4-survival.ts` (after WO-001, same agent) |
| **Gates** | G1, G2 (`linguist-reviewer`, separate run), G4 |

## Brief

Third lesson of unit 4, after `l-help`. Id `l-yes-no`, glyph `对`. Unlocks `h-wall`.

| Hanzi | Pinyin | Meaning |
| --- | --- | --- |
| 对 | duì | correcto, sí (eso es) / right, correct |
| 可以 | kě yǐ | se puede, vale / may, can (permission), OK |
| 行 | xíng | vale, funciona / OK, that works |
| 没问题 | méi wèn tí | no hay problema / no problem |
| 知道 | zhī dao | saber (un dato) / to know (a fact) |
| 可能 | kě néng | quizás, posible / maybe, possibly |

One idea: **Chinese has no single word for "yes"**. You answer with the verb of the question (你会说中文吗？——会。) or with 对 to confirm a fact; 不 + verb for no. Contrast 知道 (know a fact) with 会 (know how) and 懂 (understand) from l-help.

Target sentences: 对，我是西班牙人。 / 可以吗？ / 我不知道。 / 没问题！

## Rules shared by WO-001, WO-008, WO-009, WO-010 (written in parallel)

- Read `CLAUDE.md`, `factory/specs/content-spec.md` (including "Graded readings") and `factory/specs/pedagogy.md` first. Model your file on `src/content/units/u4-survival.ts` and `u2-first-words.ts`.
- **Reuse only words from the nine shipped lessons** (units 1–4 as of today: l-tones … l-shopping) plus the words of your own unit. Other units are being written at the same time, so you cannot rely on them.
- **Item ids are global.** Before adding one, grep `src/content` for it. Do not create a word item whose hanzi already exists as a word anywhere (readings look words up by hanzi).
- Each lesson: 4–8 new words, ≤ 12 items, 2–4 sentences, tips in Spanish first (Spanish sounds and grammar as the reference), a `write` list of 2–3 characters, `unlocks` set to the history card id given below.
- One graded reading per lesson in the unit file's `readings` export, 5–9 lines, 2–3 questions.
- The history cards are being written at the same time by `history-writer`. Until it finishes, the gate may fail on "lesson.unlocks exists" / "card unlocked by exactly one lesson" for the ids below. That is expected; everything else must pass.
- Check with `npx tsc --noEmit` and `npx vitest run src/content`. Do not run `npm run build`, `npm run smoke` or `npm run check`: several agents share the checkout and the orchestrator runs those.
- List anything you are unsure about (tone changes, naturalness) under "Result" in this order for the reviewer.

---

## Result

Done by `lesson-author`, in `src/content/units/u4-survival.ts` only. Status: **review**. The Chinese has not been verified; that is the `linguist-reviewer`'s job.

**Added**

- Lesson `l-yes-no` (glyph 对, «Sí, no, quizás» / "Yes, no, maybe"), placed after `l-help`. `write: 对, 可, 知`, `toneDrills: 2`, `unlocks: 'h-wall'`.
- Words (6): `dui` 对 duì, `keyi` 可以 kě yǐ, `xing` 行 xíng, `meiwenti` 没问题 méi wèn tí, `zhidao` 知道 zhī dao, `keneng` 可能 kě néng.
- Sentences (4): `s-dui-wo-shi-xibanya-ren` 对，我是西班牙人。, `s-keyi-ma` 可以吗？, `s-wo-bu-zhidao` 我不知道。, `s-meiwenti-wo-bang-ni` 没问题，我帮你！ (10 items in total).
- Two tips:
  - «No hay «sí»» / "There is no 'yes'": answer with the verb of the question (会。/ 不会。), or with 对 to confirm a fact.
  - «Tres maneras de saber» / "Three kinds of knowing": 知道 a fact, 会 a skill, 懂 understand, with one example each.
- Reading `r-next-table` «La mesa de al lado» / "The next table" (9 lines, 3 questions). Lucía and Wang wonder whether the man at the next table is Chinese. Wang: 我不知道。可能是。 Lucía asks 可以吗？ to sit down and finds out that he is Spanish too.

**Brief points I changed or could not follow**

- The target sentence **没问题！** cannot be a sentence item on its own: the gate requires at least two tokens. I used **没问题，我帮你！** instead, which also reuses 帮 from `l-help`.
- I wrote **two tips** instead of one, because the brief asks for two things: the "no word for yes" idea and the 知道 / 会 / 懂 contrast. The second tip is a three-line table. Merge them if the reviewer prefers one.

**Tests**

`npx tsc --noEmit` is clean. In `npx vitest run src/content`, every item, sentence, write list and reading of this lesson passes. "l-yes-no is well formed" fails only on `historyIds.has('h-wall')`, because WO-006 has not landed yet. This failure is expected. The same failure appears for l-food, l-ordering, l-paying, l-today, l-clock and l-dates (units 5 and 6, other agents). During one run, `r-birthday` (unit 6) also failed on the unknown word 星期六. That is outside my scope, and it was gone on the next run.

**For the linguist reviewer: points I am unsure about**

1. `zhidao` 知道 written **zhī dao** (neutral 道), as in the brief. In 不知道, many speakers keep the full tone (bù zhī dào), and the TTS may say dào. Confirm the form we want in `s-wo-bu-zhidao` and in the tip example 我知道.
2. `keyi` 可以 keeps the dictionary tones `kě yǐ`, per the spec on third-tone sandhi. The note tells learners to say «ké yǐ». Same for 可能: is `kě néng` right? (No sandhi there; 能 is second tone.)
3. `xing` 行 is a polyphone (xíng / háng). Check that the TTS reads the single character as xíng in the teaching card and in 行！谢谢！
4. **Meaning overlap, outside my file:** 没问题 en "no problem" vs the existing `meiguanxi` 没关系 en "it's okay, no problem" (u2). The engine only keeps exact duplicates apart, so these can appear as rival options. 行 "OK, that works" is also close to "it's okay". Suggested fix for the u2 owner: change `meiguanxi` en to "it's okay, never mind". Spanish is fine (no pasa nada / no hay problema / vale).
5. Notes to fact-check:
   - 行 "began as a drawing of a crossroads" (I believe this is the standard view of the oracle-bone form).
   - 知 = 矢 (arrow) + 口 (mouth); the decomposition is real, and "an answer shooting out" is framed as a memory aid.
   - 对 "opens 对不起": same character, no claim of the same meaning.
   - 没问题 literally «no hay cuestión» / "there is no question".
   - 可能 = 可 + 能 "able".
6. Naturalness:
   - Answering a 是…吗 question with 对，我是西班牙人 (vs 是，我是…).
   - 可以吗？ translated «¿Se puede?» / "Is that OK?".
   - 没问题，我帮你！
7. Reading `r-next-table`:
   - 可能是。 as "Maybe."
   - 可以！没问题。 as the reply to someone asking to sit down.
   - 喝茶吗？ as an offer.
   - 行！谢谢！ as an acceptance (would 好啊 be likelier?).
   - 对！ as the answer to 你也是西班牙人吗？
8. Tip examples: 会。 `huì` and 不会。 `bú huì` as stand-alone answers.

## Language review (l-help and l-yes-no)

Reviewer: `linguist-reviewer`, an independent pass made before reading the author's Result sections. Scope: `src/content/units/u4-survival.ts`, covering the lessons `l-help` and `l-yes-no` (items, notes, tips, tip examples) and the readings `r-too-fast` and `r-next-table`. `l-shopping` was not re-reviewed.

**Summary.** Every hanzi is the correct simplified form. Every pinyin syllable and tone mark is correct, including 不 (bù before 懂/知, bú before 会, and bú shì as the reading engine produces it), 一点 yì, the neutral tones in 知道 and 谢谢, and the capitals in Zhōng wén and Xī bān yá. No tone or character errors. The fixes below concern two claims in tips, two glosses and one audio check.

### Findings

1. **`l-yes-no`, tip «No hay «sí»», `body.es`.** Severity: should-fix. Confidence: certain.
   - Problem: «El chino **no tiene una palabra para «sí»**» says too much. 是 / 是的, 对, 好 and 嗯 all work as "yes", and this same lesson translates 对！ as «¡Sí!» in `r-next-table`. The English is already hedged ("no single word"); the Spanish is not.
   - Replacement: «El chino **no tiene una palabra única para «sí»**.» The rest of the body stays as it is.
2. **`l-yes-no`, tip "Three kinds of knowing", `body.en`.** Severity: should-fix. Confidence: likely.
   - Problem: 'English "know" and "can" blur together' doesn't describe what the tip contrasts (fact / skill / understanding), and it isn't really true of English.
   - Replacement: `English uses "know" for facts, skills and understanding alike. Chinese uses three words:\n\n**知道** know a fact · **会** know how to · **懂** understand`
3. **`l-help`, tip «会: saber hacer», `body.es` and `body.en`.** Severity: should-fix. Confidence: certain.
   - Problem: «不 delante, como siempre» / "as always" contradicts the previous lesson, where the `meiyou` note teaches that 有 is negated with 没 («La única excepción»).
   - Replacement ES: «Para negar, **不 delante**, como con casi todos los verbos (有 es la excepción): …»
   - Replacement EN: "To negate, put **不 in front**, as with almost every verb (有 is the exception): …"
4. **`xing` note.** Severity: should-fix. Confidence: likely.
   - Problem: «不行 = ni hablar» / "no way" is too strong. 不行 is the ordinary "no, that's not OK / no, you can't" (for example a parent's refusal, or "that won't work"). Learners will think it is more rude or emphatic than it is.
   - Replacement ES: «… 行！ = ¡vale!; 不行 = no, no se puede.»
   - Replacement EN: "… 行！ = OK!; 不行 = no, that's not OK."
   - The crossroads origin in the same note is the mainstream reading of the oracle-bone form (Wiktionary, 行: "Pictogram (象形) – a street intersection"). It can stay as written.
5. **`xing` 行, audio.** Severity: should-fix if the check fails. Confidence: worth a second look.
   - Problem: 行 is a polyphone (xíng / háng). It is spoken alone on its teaching card and in tone drills (`toneDrills: 2` draws from 对 and 行). I could not hear the voices from here. Modern zh-CN voices normally default to xíng, but this is unverified.
   - Action: `qa-tester` listens to 行 alone, and to 行！谢谢！ in `r-next-table`, on Chrome desktop (zh-CN), iOS Safari and Android Chrome.
   - If any voice says háng, the fix belongs in the engine (a speech override; the schema has no field for this). The content stays as it is.
   - The other single-character items, 请 帮 懂 会 说 对, carry no realistic risk when spoken alone. 会 kuài and 说 shuì occur only inside compounds.
6. **`meiwenti` note.** Severity: style. Confidence: likely.
   - Problem: «Literalmente «no hay cuestión»» is not idiomatic Spanish. "Literally" is also misleading, because "problem" is already the commonest sense of 问题.
   - Replacement ES: «问题 es a la vez «pregunta» y «problema». El mismo 没 de 没有 y 没关系.»
   - Replacement EN: "问题 means both "question" and "problem". The same 没 as in 没有 and 没关系."
7. **`meiguanxi` (u2, outside this file; for the owner of `u2-first-words.ts`).** Severity: should-fix. Confidence: certain.
   - Problem: the English "it's okay, no problem" overlaps with 没问题 "no problem", so the two can appear as rival options. It also spells "okay", while the course uses "OK" (`xing`, `s-keyi-ma`).
   - Replacement: `en: "it's OK, never mind"`. Keep the Spanish «no pasa nada». The id does not change.

### Style suggestions (not errors)

- `s-wo-bu-dong` and `r-too-fast` line 2: for not catching what someone said, natives usually say 我听不懂. 我不懂 is correct and common in textbooks. Revisit when 听 is taught.
- `s-qing-bang-wo` 请帮我。: correct and usable. 请帮帮我 is the more natural plea, but the second 帮 is neutral (bāng bang), and reduplication isn't taught. Keep it as it is for now.
- `r-next-table` line 9 行！谢谢！: 好，谢谢 is a slightly likelier way to accept tea. 行 is fine colloquially, and it's the only place the new word appears in context, so keep it.
- `l-yes-no` has two tips. That's acceptable, since the second is a three-word contrast rather than a second grammar idea.
- Outside scope, noticed in passing:
  - `src/content/readings.ts` `r-market` intro: "travelling" should be "traveling" (American spelling).
  - `src/content/units/u5-food.ts` reading lines translate 没关系 as "No problem". "That's OK" would keep the 没关系 / 没问题 contrast. This is for the WO-008 review.

### Rulings on the author's doubts

**WO-001 (`l-help`)**

1. **`yidian` written yì diǎn in the word item.** Approved. 一点 is always followed by 点 (third tone), so yì is what the learner always hears. The spec's reason for writing tone changes applies, and the shipped word `bukeqi` bú kè qi is a precedent. Dictionaries (CC-CEDICT) list the citation form yī diǎn. I suggest the spec say explicitly that fixed tone changes are written in word items too.
2. **Zhōng wén capitalised.** Correct. 中文 is a language name; proper-noun capitals follow the pinyin orthography rules and match Zhōng guó.
3. **请帮我。** Natural enough as a stand-alone request. «Ayúdeme, por favor» (usted) is the right register for a stranger. See the style note for 请帮帮我.
4. **会说一点中文.** The word order is correct. 一点 and 一点儿 are both standard. TTS engines apply 一's tone change in 一点 reliably (likely; not heard by me).
5. **Notes fact-checked.**
   - 懂 = 忄 + 董, and 忄 is the "heart" radical. True, and the "felt inside" part is framed as a memory aid.
   - 讠 is the "speech" radical in 请, 说 and 谢. True.
   - 文 "writing, language". Fine.
6. **Sound anchors.** All right for the language they're written for:
   - 请: «ching» with a puff of air (ES) / "ching" with a smile, i.e. spread lips for the i (EN).
   - 帮: b = Spanish p, «pang» (ES) / the p of "spy" (EN).
   - 会: «juei» with a soft jota (ES) / "hway" (EN).
7. **wǒ bú huì shuō Zhōng wén.** Correct.
8. **`r-too-fast`.**
   - 请帮她！ Acceptable. 你帮帮她吧 is likelier, but it needs untaught 吧 and a neutral-tone reduplication that the reading can't show.
   - The echo question 西班牙人？ without 吗 is natural.
   - 我会说一点。 is natural. 会一点 is equally fine.
   - 好！ for "Sure!" is fine.
   - 你 from the seller next to Lucía's «Perdone» is fine. Market sellers use 你, and a polite usted from a customer in Spain is natural.
   - The three questions each have exactly one defensible answer.
9. **Adding 慢.** Supported. 请说慢一点。 qǐng shuō màn yì diǎn is natural and is what the WO-001 goal promises. `l-help` already has 11 items, so adding a word and a sentence would break the 12-item cap. This is for `curriculum-architect`: either in a later lesson, or by swapping out an item of `l-help` before it ships.

**WO-010 (`l-yes-no`)**

1. **知道 zhī dao.** Keep it. Both forms are attested: CC-CEDICT (MDBG) gives zhī dào "also pr. zhi1dao5", and other learner dictionaries write zhīdao. A TTS voice that gives 道 a light full tone is within normal variation. In 不知道, 不 stays bù either way (知 is first tone), and the engine's 不 rule keys on 知, so it is unaffected. I could not open 现代汉语词典 online to confirm its notation (I recall zhī·dào, but that is unverified).
2. **可以 kě yǐ and 可能 kě néng.** Both correct. The dictionary tones are kept, as the spec requires, and the «ké yǐ» advice in the note is correct. 可能 has no sandhi.
3. **行 TTS.** See finding 5. Not verifiable here; a listening check is required before ship.
4. **Meaning overlap.** Agreed. See finding 7: change it to "it's OK, never mind". 行 "OK, that works" is then distinct enough.
5. **Notes.**
   - 行 crossroads: fine (see finding 4).
   - 知 = 矢 + 口: a real decomposition, with the image framed as a memory aid. Fine.
   - 对 / 对不起: fine.
   - 没问题 literal gloss: see finding 6.
   - 可 + 能: fine.
6. **Naturalness.**
   - 对，我是西班牙人 is natural (是，我是… is equally so).
   - 可以吗？ = «¿Se puede?» / "Is that OK?" is right.
   - 没问题，我帮你！ is natural.
7. **`r-next-table`.**
   - 可能是。 for "Maybe." is natural.
   - 可以！没问题。 is a natural reply.
   - 喝茶吗？ is a natural offer.
   - 行！谢谢！ is acceptable (see style notes).
   - 对！ is a natural answer to 你也是西班牙人吗？
   - The three questions each have exactly one defensible answer.
8. **会。 huì and 不会。 bú huì as stand-alone answers.** Correct and natural.

### Coverage

Checked:
- 21 items: 11 in `l-help` and 10 in `l-yes-no`, each with its hanzi, pinyin, ES/EN meaning, note and tokens.
- 3 tips (titles and bodies) and 8 tip examples.
- Every Chinese example inside notes (帮我, 我不懂, 说中文, 可以吗, 行/不行, 我知道, 他可能是中国人).
- 2 lesson titles and subtitles, and the unit subtitle.
- 2 readings: titles and intros, 18 lines (tokens, resolved pinyin including the bú rule, ES/EN translations and stage directions), and 6 questions with 18 options.

Every token in both readings is a word taught by the reading's `after` lesson.

`npx vitest run src/content`: every item and reading in scope passes. "l-help / l-yes-no is well formed" fails only on the missing history cards `h-pinyin` and `h-wall` (WO-006), as expected.

Not verified:
- Actual TTS output (no audio in this environment).
- The 现代汉语词典 entry for 知道.

### Verdict

**Pass with fixes.** No character or tone errors. Before shipping:
- Apply findings 1, 2, 3 and 4 in `u4-survival.ts`.
- Apply finding 7 in `u2-first-words.ts` (its owner).
- Complete the 行 listening check in finding 5.

Finding 6 is optional. I will re-check only the changed lines.
