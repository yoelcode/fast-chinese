# WO-001 · Write the lesson "Asking for help" (unit 4)

| | |
| --- | --- |
| **Status** | review |
| **Owner** | `lesson-author` |
| **Depends on** | nothing |
| **May edit** | `src/content/units/u4-survival.ts` |
| **Gates** | G1, G2, G4, G5 · history card `h-pinyin` comes from WO-006 |

## Goal

After this lesson a learner who is lost or does not understand can say so politely and ask someone to speak slowly or help. These are the phrases that keep a beginner in a conversation instead of giving up.

## Brief

Second lesson of unit 4, after `l-shopping`. Lesson id `l-help`, glyph `请`.

Word list (all very high frequency, HSK 1–2):

| Hanzi | Pinyin | Meaning | Why |
| --- | --- | --- | --- |
| 请 | qǐng | por favor / please | Opens every polite request |
| 帮 | bāng | ayudar / to help | 请帮我 is a complete, usable request |
| 懂 | dǒng | entender / to understand | 我不懂 is the beginner's lifeline |
| 会 | huì | saber (hacer) / can, know how to | 我不会说 … |
| 说 | shuō | hablar, decir / to speak, say | Combines with everything above |
| 中文 | Zhōng wén | chino (idioma) / Chinese (language) | Reuses 中 from 中国 |
| 一点儿 | yì diǎnr | un poco / a little | Softens: 我会说一点儿中文 |

One idea: **会 means a learned skill** (know how to), as in 会说 "can speak". Negation stays 不 + verb: 不会, 不懂.

Target sentences (reuse marked):

- 请帮我。 Ayúdeme, por favor. (reuses 我)
- 我不懂。 No entiendo. (reuses 我, 不)
- 我会说一点儿中文。 Hablo un poco de chino. (reuses 我)
- 你会说中文吗？ ¿Hablas chino? (reuses 你, 吗)

Writing: 中, 文, 不.

Notes for the author:

- 一点儿 is three characters but two syllables in speech (diǎnr). The schema needs one syllable per character: check with `frontend-engineer` whether to teach 一点 (yì diǎn) instead, which is equally correct and avoids the problem. Prefer 一点 unless the reviewer objects.
- 一 changes tone here (yì before a third tone). Follow the tone-change rule in the content spec.
- Spanish anchor for 请: q = «ch» with air, so roughly «ching» in third tone.

History card this lesson unlocks: order one from `history-writer` (suggested topic: how pinyin was created in the 1950s and why Chinese children learn it first).

## Acceptance

- [ ] Lesson `l-help` appears after `l-shopping` and is playable start to finish
- [ ] Every sentence uses only known words
- [ ] Anything the author is unsure about is listed for the reviewer
- [ ] `npm run check` passes

## Out of scope

Engine or schema changes. The third lesson of the unit ("Yes, no, maybe").

---

## Result

Done by `lesson-author`, in `src/content/units/u4-survival.ts` only. Status: **review**. The Chinese has not been verified; that is the `linguist-reviewer`'s job.

**Added**

- Lesson `l-help` (glyph 请, «Pedir ayuda» / "Asking for help"), placed after `l-shopping` in `unit.lessons`. `write: 中, 文, 不`, `toneDrills: 3`, `unlocks: 'h-pinyin'`.
- Words (7): `qing` 请 qǐng, `bang` 帮 bāng, `dong` 懂 dǒng, `hui` 会 huì, `shuo` 说 shuō, `zhongwen` 中文 Zhōng wén, `yidian` 一点 yì diǎn.
- Sentences (4): `s-qing-bang-wo` 请帮我。, `s-wo-bu-dong` 我不懂。, `s-wo-hui-shuo-yidian-zhongwen` 我会说一点中文。, `s-ni-hui-shuo-zhongwen-ma` 你会说中文吗？ (11 items in total).
- One tip, «会: saber hacer» / "会: know how to": 会 means a learned skill; negate with 不; 不会 is said bú huì. Examples: 我不会说中文。, 我会说一点。
- Reading `r-too-fast` «Demasiado rápido» / "Too fast" (9 lines, 3 questions). The seller at Lucía's market talks too fast. Lucía says she doesn't understand and speaks a little. The twist: the seller points out a young customer who is also Spanish and asks him to help.
- Unit subtitle updated to match the three lessons: «Comprar, pedir ayuda y responder» / "Buy things, ask for help and answer".

**Brief points I changed or could not follow**

- Taught **一点 yì diǎn** instead of 一点儿, as the brief prefers and as the orchestrator instructed. The 一点 note mentions that in Beijing you will hear 一点儿.
- The goal mentions asking someone to **speak slowly**, but 慢 is not in the word list, so the lesson cannot teach 请说慢一点. I did not add it (spec: the architect owns the list). I suggest adding 慢 màn to this lesson or a later one.
- `npm run check` (acceptance item) was not run, per the orchestrator's instructions. Ran `npx tsc --noEmit` (clean) and `npx vitest run src/content`: everything for this lesson passes except "l-help is well formed". That fails only on `historyIds.has('h-pinyin')`, because WO-006 has not landed yet. This failure is expected.

**For the linguist reviewer: points I am unsure about**

1. `yidian`: the **word item** is written `yì diǎn` with the changed tone, not dictionary `yī diǎn`. 一点 is always followed by a third tone, so this is what the learner hears, but the spec only mentions sentences. Please confirm, or ask for `yī diǎn`.
2. `zhongwen`: capitalised `Zhōng wén` as a proper noun, like `Zhōng guó`. Confirm.
3. `s-qing-bang-wo` 请帮我。: is it natural on its own, or would a native speaker say 请帮帮我 / 能帮我一下吗? Is «Ayúdeme, por favor» (usted) the right register for a stranger?
4. `s-wo-hui-shuo-yidian-zhongwen`: check the word order 会说一点中文 (vs 会说一点儿中文), and that the TTS reads 一 as yì here.
5. Notes to fact-check: 懂 has 忄 "heart" on the left (the "understanding is felt inside" part is framed as a memory aid). 讠 means "speech" and appears in 请, 说 and 谢谢. 文 = "writing, language".
6. Sound anchors: 会 ≈ «juei» / "hway"; 请 ≈ «ching» with aspiration; 帮 ≈ «pang» / "bahng".
7. Tip: 不会 written and explained as **bú huì**. Confirm the example pinyin `wǒ bú huì shuō Zhōng wén`.
8. Reading `r-too-fast`:
   - 请帮她！ (the seller to a customer): natural, or 你帮帮她吧?
   - 西班牙人？ as an echo question without 吗.
   - 我会说一点。 as an answer (vs 会一点).
   - 好！ as "Sure!".
   - The seller uses 你 with Lucía; Lucía uses «Perdone» (usted) in the Spanish translation.

## Review
