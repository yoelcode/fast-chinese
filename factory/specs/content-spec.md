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

- **[test]** One pinyin syllable per character. Write `bà ba`, not `bàba`. The one exception is erhua: 儿 merges into the syllable before it, as standard pinyin writes it. Write 哪儿 `nǎr`, 一会儿 `yí huìr`, 点儿 `diǎnr`. Never write `nǎ r`. 儿 as its own syllable keeps it: 儿子 `ér zi`, 女儿 `nǚ ér`.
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

## Lesson dialogues

A lesson may carry `dialogues`: a two- or three-line exchange in which the learner picks the missing reply. The lines play one at a time as chat bubbles, each spoken aloud; after the answer the whole exchange plays again. A session plays one dialogue, placed after sentence building; if you write several, one is picked at random each time.

```ts
dialogues: [
  {
    lines: [
      { speaker: 'a', item: 's-ni-xianzai-mang-ma' },
      { speaker: 'b', item: 's-jintian-wo-hen-mang', gap: { wrong: ['s-wo-wanshang-bu-he-cha', 's-jiaozi-hen-haochi'] } },
    ],
  },
],
```

- Lines are **items, not new text**: the review scheduler, the audio and the pinyin all come from the item. If the exchange needs a sentence that does not exist, add it to the lesson as an item first (and have it reviewed).
- **[test]** Two or three lines, both speakers (`'a'` left, `'b'` right) take part.
- **[test]** Every line is an item taught in this lesson or earlier. Fixed expressions like 你好 count.
- **[test]** Exactly one line has `gap`, it is not the first line, and its item is taught in this lesson.
- **[test]** `gap.wrong` names two wrong replies, already taught, not said elsewhere in the dialogue, and not the same characters or meaning as the right one.
- Wrong replies are written by you, not drawn at random, because only a person can tell that a reply does not fit. The test is the reading one: could a careful listener defend another option? An indirect answer can be the right one ("I'm Spanish" to "Are you American?"), but no wrong option may also be a natural reply.
- A real exchange, not two textbook sentences side by side. The linguist reviewer checks that a native speaker would say this reply to this line.

## Role-plays

The last lesson of a unit may carry one `rolePlay`: a whole conversation in which the learner says one side aloud, seeing only the meaning of each line. It is the closest thing in the app to a real conversation.

```ts
rolePlay: {
  scene: { es: 'Estás en un puesto y quieres pagar.', en: 'You are at a stall and want to pay.' },
  you: 'b',
  lines: [
    { speaker: 'a', item: 's-…' },
    { speaker: 'b', item: 's-…' },
  ],
},
```

- Lines are items, as in lesson dialogues.
- **[test]** Four to six lines, two or more for each speaker, all taught in this lesson or earlier. The learner never says the same line twice, and at least one of their lines comes from this unit.
- `scene` gives the situation and who the learner is, so that each line follows from the last without explanation.
- Prefer sentences the learner would really say. The meaning is the only prompt, so avoid a line whose meaning could be said in another way already taught.
- The learner's lines should be the useful half: the customer, not the waiter.

## Graded readings

Short dialogues or stories in `src/content/readings.ts` that let the learner read and hear known words in context. Reading lots of text you almost fully understand is one of the fastest ways to grow vocabulary.

- One reading per lesson at most, unlocked by `after`. Aim for 5 to 9 lines.
- Write tokens space-separated. Every word token must be the characters of an item taught up to `after`; the gate enforces it. Pinyin and the meaning shown on tap come from that item, so no pinyin is written here. The engine adds 不 → bú before a fourth tone; avoid 一 until its tone changes are handled.
- A real situation, not a word list: someone wants something, asks, gets an answer. A small surprise or a twist helps memory.
- `intro` gives the situation in one sentence. Stage directions go in brackets in the translation, before the line.
- Two or three questions with three options each. Exactly one answer must follow from the text alone; the test is "could a careful reader defend another option?".
- English uses American spelling, like the rest of the course.
- The linguist reviewer checks readings like any other Chinese.

## Essentials

`src/content/essentials/*.ts` holds the Essentials list: the most frequent words of spoken Mandarin, practised in their own mode outside the lesson path. The ranks come from SUBTLEX-CH, through `src/content/frequency.ts`, which is generated by `scripts/make-frequency.mjs`.

- **Order.** Entries follow frequency order, `{ word, example }`, one per word. The gate rejects a word that is not in the top 2000 or that is out of order.
- **Course words keep their course item.** An essentials file defines only words and sentences that the course lacks.
- **Moving a word into a lesson.** A lesson that later teaches an Essentials word moves the item into its unit file and keeps the id. An item lives in one place.
- **Examples.**
  - 2 to 7 tokens, said by real people. The word is one of the tokens, split the way SUBTLEX-CH splits it.
  - Check splits against the full SUBTLEX-CH list, not just the top 2000. When the word joins a neighbour into a listed word:
    - a transparent combination (三点, 在家, 喝茶) is fine;
    - a word with its own meaning (心跳 "heartbeat", 没事儿 "it's nothing", 十分 "very") is not, so the example changes.
  - Every token is a course word, an Essentials word or a top-2000 word.
- **Homophones and variant spellings.** Two items with the same pinyin are never offered as each other's wrong answer, in any exercise mode. So variant spellings of one word (呆 / 待, both dāi) may both be listed.
- **What stays out.** Profanity, film-only words (杀, 枪, 上帝), proper names (杰克) and segmentation fragments (么, 之) are left out. Each one is recorded with its reason in the work order that wrote the list.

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
