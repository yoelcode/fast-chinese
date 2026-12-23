# Pedagogy: why the app is built this way

"Fast" here means the fewest minutes of study per word that is still remembered a month later. Each method below is implemented somewhere specific; if you change that code, keep the method intact.

| Method | What it means | Where it lives |
| --- | --- | --- |
| **Frequency first** | Teach the words that cover the most real speech first. A few hundred words cover most everyday conversation. | `factory/roadmap.md` orders the vocabulary; the architect justifies every word. The **Essentials** mode applies it literally: SUBTLEX-CH rank order, five words a session, each taught with an example sentence (`buildEssentials` in `src/engine/exercises.ts`), and a coverage number, the share of speech the learner's words make up (`src/engine/essentials.ts`), as the visible win |
| **Spaced repetition** | Review each word just before it would be forgotten; each success pushes the next review further out. The largest single gain for vocabulary. | `src/engine/srs.ts`, Review tab |
| **Active recall** | Retrieving an answer strengthens memory far more than re-reading it. Every item is tested minutes after it is taught. | `buildLesson` in `src/engine/exercises.ts`: teach two, ask one |
| **Interleaving** | Mixing exercise types and old with new material beats practising one thing in a block. | Practice phase rotates modes; wrong options are drawn from earlier lessons |
| **Mastery loop** | A missed item comes back later in the same session until it is right. | `MAX_RETRIES` in `src/session/Session.tsx` |
| **Fading support** | Pinyin is shown when a word is new and withdrawn as it matures, so the eye learns the character rather than the romanisation. | `hint` flag on choose steps |
| **Tones from day one** | Tones are half of every word. They get their own lesson, their own drill and a fixed colour everywhere. | Lesson `l-tones`, `ToneStep`, tone colours in `styles.css` |
| **Chunks** | High-frequency expressions are learned whole (你好, 多少钱), not assembled from grammar. | Items of several characters; content spec |
| **Comprehensible sentences** | Every sentence is built only from words already taught, so it is always understandable. | Enforced by `content.test.ts` |
| **Generation** | Building a sentence yourself, even imperfectly, beats being shown it. | `BuildStep` |
| **Meaning from context** | A phrase heard as the reply in a real exchange is tied to *when* it is said, not just to its translation. The bridge from knowing words to following a conversation. It also applies **Chunks** and **Active recall**: the learner retrieves the whole reply after hearing the exchange so far. | `DialogueStep`, `dialogues` on a lesson; one per lesson session, never in reviews or unit tests |
| **Shadowing** | Saying the word aloud right after hearing it fixes pronunciation and tone. Every lesson checks one lone syllable by its pitch, so a wrong tone is noticed; anything longer is checked by its words only, and the screen says so. | `SpeakStep`, `pitch.ts`, audio after every answer |
| **Speaking from memory** | In a conversation nobody shows you the sentence. Seeing only the meaning and saying the Chinese is the recall that speaking needs. | `SpeakStep` with `recall`, in reviews of words already remembered once |
| **Rehearsal** | A whole exchange said out loud, one side each, before doing it for real. | `RolePlayStep`, `rolePlay` on the last lesson of a unit |
| **Motor memory** | Writing a character in stroke order makes its shape stick. | `WriteStep`, `StrokeBox` |
| **Components over strokes** | Characters are combinations of a few hundred recurring parts. Teach the parts and their stories. | Lesson `l-pictures`, item notes, pictograph art |
| **Native-language leverage** | Start from what the learner's own language already gives them. | See below |
| **Small wins** | Short lessons, visible progress, a reward at the end, a streak. Consistency beats intensity. | Five-minute lesson cap, completion screen, history unlocks |

## Leverage for Spanish speakers

Spanish gives real advantages that English-centred courses waste. Use them.

- **Unaspirated stops.** Spanish p, t, k are already pinyin b, d, g. Only the aspirated set (pinyin p, t, k) is new.
- **Pure vowels.** Spanish a, i, u, o map closely onto pinyin. Warn only about the exceptions: lone `e`, `ü`, and the buzzed `i` after z, c, s, zh, ch, sh, r.
- **Jota.** Pinyin `h` is a soft Spanish j.
- **Intonation as tones.** «¿Sí?» is tone 2, «¡No!» is tone 4. Anchor each tone to a Spanish utterance.
- **Word order.** Subject, verb, object, like Spanish. Point out the differences only (adjective before noun, time before verb, question words stay in place).
- **No verb for "to be" with adjectives** maps poorly onto ser/estar; explain 很 early.

For English speakers the anchors differ (aspirated p, t, k are familiar; unaspirated ones are the "spy, sty, sky" sounds). The two language versions of a note are therefore written separately, not translated.

## What we deliberately do not do

- No grammar lectures. One pocket-size rule per lesson, then examples.
- No characters without sound, and no sound without characters, after the first unit.
- No punishing mechanics: no lives, no lost streak guilt screens, no timers.
- No word taught that the roadmap cannot justify by frequency or usefulness.
