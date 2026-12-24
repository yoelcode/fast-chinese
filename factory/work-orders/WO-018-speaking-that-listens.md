# WO-018 · Speaking exercises that check tones, and speaking from memory

| | |
| --- | --- |
| **Status** | done |
| **Owner** | `frontend-engineer` |
| **Depends on** | WO-019 for the role-play content |
| **May edit** | `src/engine/`, `src/session/`, `src/ui/`, `src/i18n/ui.ts`, `src/styles.css`, `scripts/smoke.mjs`, tests |
| **Gates** | G4, G5 |

## Goal

The learner speaks Chinese, not just repeats it, and finds out when a tone is wrong. Until now the speaking exercise showed the answer, and compared pinyin without tones, so a wrong tone passed.

## Brief

Three ways of speaking, by what each can honestly check:

| Exercise | Learner sees | Checked by |
| --- | --- | --- |
| Read aloud, one syllable | The word | Its tone: pitch against how natives say it (`src/engine/pitch.ts`) |
| Read aloud, longer | The sentence | Its words, by speech recognition. The screen says the tones are not checked |
| From memory (`recall`) and role-plays | Only the meaning | Its words |

- The microphone goes to one check at a time: Android does not share it between speech recognition and a recorder.
- The tone check knows the answer. It objects only when another tone fits clearly better.
- From memory appears only for cards already reviewed successfully at least once.
- "I can't speak now" turns the remaining from-memory cards into written ones, so no review is lost.
- Role-plays are not graded: they always reach the end, and finish with a count.

## Acceptance

- [x] Tone check measured on native recordings: right words accepted, wrong tones caught, both figures in the result
- [x] A correct sentence with its time word in the other usual place is accepted
- [x] Without a microphone or recogniser, every exercise still works by self-check
- [x] `npm run check` passes, and the smoke test plays a role-play

## Out of scope

Judging the tones of whole sentences. A list of role-plays outside their lesson.

## Result

> The tone figures below did not hold for other speakers: see WO-021.

**The tone check that shipped before was wrong too often.** On 386 native syllables the old `pitch.ts` recognised 254. It was compared with textbook shapes, and lost the voice in creaky third tones. The new one follows the smoothest pitch through the whole recording and compares it with how two native speakers really say each tone. The Tone Trainer uses it too.

| Lone syllables, native speakers | Right word accepted | Wrong tone caught |
| --- | --- | --- |
| Templates from one speaker, tested on the other | 95–96% | 97–98% |
| The code as shipped, clean and with added noise (same recordings its templates come from) | 96% | 98% |

Played through Chrome's microphone, a native tone 4 and a native tone 3 got the right verdict on 24 of 24 trainer words, and in a lesson.

**Two-syllable words are not judged by tone.** Tried on 445 native words with templates for the 20 tone pairs, with time warping and with a trained classifier (the best: 73% of pairs recognised). To accept 95% of correct speakers it would miss about a third of the errors in the first syllable and more than half in the second. They are checked by their words, and the screen says so.

Two rounds of an independent look at the screens. Changed because of it: asking to see the answer is no longer called a mistake; the chart has a key and draws a first tone high; role-play buttons stay at the bottom; lines can be heard again.

Also fixed: the microphone kept listening after the answer was shown, and could wait for ever if the browser's recogniser never replied (12 s limit now).

**Not checked:** learners' voices (only native ones), a real phone, and the browser's own speech recognition, which does not run in the test browser. Its answers are covered by unit tests only.
