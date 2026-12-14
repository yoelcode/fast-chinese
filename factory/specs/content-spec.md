# Content spec: how to write a lesson

The rulebook for `lesson-author`, and the checklist for `linguist-reviewer`. The schema is `src/content/types.ts`; rules marked **[test]** are enforced by `src/content/content.test.ts`.

## Shape of a lesson

A lesson is 4 to 8 new words plus 2 to 4 sentences, finishable in about five minutes.

- **[test]** At least 4 words (multiple choice needs fair wrong options) and at most 12 items in total.
- **[test]** At least one tip. One grammar or pronunciation idea per lesson, not three.
- **[test]** Every sentence uses only words taught in this lesson or earlier ones.
- **[test]** `write` lists only characters the learner has already met, and stroke data must exist for them.
- **[test]** `toneDrills` needs at least one single-syllable word with a tone.
- **[test]** Each lesson unlocks exactly one history card, and each card is unlocked by exactly one lesson. A new lesson therefore needs a new card (order one from `history-writer`).
- Reuse old words in new sentences on purpose. Reuse is free repetition.

## Items

```ts
{
  id: 'nihao',                    // forever. lowercase pinyin without tones; sentences start with 's-'
  hanzi: '你好',                   // simplified. Words: no punctuation. Sentences: end with 。？！
  pinyin: 'nǐ hǎo',               // one syllable per character, space separated, tone marks
  kind: 'word',                   // 'word' covers single words and fixed expressions
  meaning: { es: 'hola', en: 'hello' },
  note: { es: '…', en: '…' },     // optional, recommended for words
}
```

Rules:

- **[test]** One pinyin syllable per character. Write `bà ba`, not `bàba`.
- **Tone marks, never tone numbers.** Neutral tone has no mark. Proper nouns are capitalised (`Zhōng guó`).
- **Tone changes.** Write 不 as `bú` before a fourth tone and 一 with its changed tone in sentences, because that is what the learner hears. Third-tone sandhi (你好) keeps the dictionary tones and is explained in a tip instead.
- **Meanings are short.** One or two words, the commonest sense first. A learner sees them on a button.
- Avoid two items with the same meaning text unless they are a deliberate pair (妈 / 妈妈). The engine never offers identical meanings as alternatives to each other, but each such pair shrinks the pool of fair wrong answers.
- **Sentences** need `tokens`: the sentence split into words. **[test]** Joined, they must equal `hanzi` without punctuation. Split by word, not by character (`['我们', '很', '好']`).
- Translate sentences naturally, not word by word. "我很好" is «Estoy muy bien», not «Yo muy bien».

## Notes (the mnemonic line)

The note is what makes a word stick. In order of preference:

1. **A picture in the character**: «日 (sol) + 月 (luna): las dos luces del cielo».
2. **The literal meaning**: «Literalmente "otra vez ver"».
3. **A sound anchor** from the learner's language.
4. **A usage rule** the learner will need immediately.

One or two short sentences. Never an etymology lecture, and never a folk etymology presented as fact: if the picture is just a memory aid, phrase it as one ("piensa en…").

**Spanish and English notes are written separately.** A sound anchor that works in Spanish (h = jota) is wrong in English. Do not translate one into the other.

## Tips

- A title of two to four words and a body of at most two short paragraphs.
- `**bold**` for the two or three words that carry the rule. Blank line for a new paragraph.
- Use `examples` for hanzi the learner should hear; they get an audio button.
- `art` picks a diagram from `src/art/TipArt.tsx`. Need a new one? Order it from `illustrator`.

## Choosing words

The curriculum architect supplies the word list. If you think a word is missing or premature, say so in the work order result rather than changing the list.

## Graded readings

Short dialogues or stories in `src/content/readings.ts` that let the learner read and hear known words in context. Reading lots of text you almost fully understand is one of the fastest ways to grow vocabulary.

- One reading per lesson at most, unlocked by `after`. Aim for 5 to 9 lines.
- Write tokens space-separated. Every word token must be the characters of an item taught up to `after`; the gate enforces it. Pinyin and the meaning shown on tap come from that item, so no pinyin is written here. The engine adds 不 → bú before a fourth tone; avoid 一 until its tone changes are handled.
- A real situation, not a word list: someone wants something, asks, gets an answer. A small surprise or a twist helps memory.
- `intro` gives the situation in one sentence. Stage directions go in brackets in the translation, before the line.
- Two or three questions with three options each. Exactly one answer must follow from the text alone; the test is "could a careful reader defend another option?".
- English uses American spelling, like the rest of the course.
- The linguist reviewer checks readings like any other Chinese.

## Self-check before handing to review

- [ ] `npm test` passes
- [ ] Read every pinyin syllable aloud against the character
- [ ] Every sentence makes sense to a native speaker in a real situation
- [ ] Spanish reads as written by a Spaniard, English as written by a native English speaker
- [ ] No word in a sentence that the learner has not met
- [ ] New unit registered in `src/content/index.ts`

## What the linguist reviewer checks

For every item, independently and without reading the author's notes first:

1. Is the character the correct simplified form?
2. Is each syllable right, with the right tone, including neutral tones and tone changes?
3. Is the meaning the commonest sense, and right in both languages?
4. Is the sentence natural, or textbook-stiff?
5. Is the note true? Flag invented etymologies.
6. Would the audio (text-to-speech reading the hanzi) say what the pinyin says? Flag characters with several readings.

The report is a numbered list: item id, problem, correction, confidence. "No issues found" is a valid report only after every item has been checked.
