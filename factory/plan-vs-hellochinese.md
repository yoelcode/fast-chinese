# Plan: beat HelloChinese at one thing

Approved by the product owner on 2026-12-23, with these decisions:

- The goal is speed to speaking Mandarin, for Spanish speakers. More languages may come later.
- Stage 1 comes before any new unit.
- An AI voice is good enough for now. In practice only sentences needed it: free recordings by two native speakers cover nearly all single words, and they are better (WO-017).
- No paid native teacher. The Chinese is checked by the independent `linguist-reviewer`, plus automatic checks of the recorded voice.

Stage 1 is WO-017 (voice), WO-018 (speaking) and WO-019 (dialogues and role-plays).

## The bet

HelloChinese Premium has more of everything: about 2,500 words, 2,000 native-speaker videos, 1,000 graded stories. We do not win by copying that.

We win for one person: **a Spanish speaker who wants to hold a first real conversation in the fewest minutes.** Every item below makes that person faster or makes the app trustworthy enough to rely on.

## Stage 1: sound and speaking

The largest gap, and it affects every lesson already built. Do this before adding units.

| # | What | Why | Owner | Done when |
| --- | --- | --- | --- | --- |
| 1 | **A fixed, good recording for every text**: native speakers for words, one AI voice for sentences and reading lines, about 1,960 clips. Ship them and play them through `speech.ts`, with the device voice as fallback | Today the voice depends on the phone, and some have no Chinese voice | `frontend-engineer` | Every item and reading line has a clip; clips download as needed and then work offline; a recogniser understands the clips and their tones measure as written, with the exceptions listed |
| 2 | **Speaking exercises check tones.** Reuse `pitch.ts`: single syllables inside lessons. Two-syllable tone pairs were tried and left out: measured on 445 native recordings, no version was fair enough to a correct speaker (WO-018) | `speechMatch.ts` compares pinyin without tones, so saying mǎ for mā can pass | `frontend-engineer` | A wrong tone on a single syllable is shown to the learner. Longer phrases say plainly that only the words were checked |
| 3 | **Say it from memory.** A new speaking mode: see the Spanish or English, say the Chinese, then compare | Today the learner reads the answer off the screen. Reviewers say HelloChinese also mostly has people repeat | `frontend-engineer` | Used for words already reviewed at least once; the characters and pinyin stay hidden until the answer |
| 4 | **Dialogues in every lesson with a natural exchange** (4 of 20 have one now), then a role-play per unit where the learner speaks one side | It is the exercise closest to a conversation | `lesson-author`, `linguist-reviewer` | Units 4, 5 and 7 have dialogues; each of units 2–7 has one role-play |

Risk in item 2: a phone may not let speech recognition and the pitch recorder use the microphone together. Test that on a real Android and a real iPhone before designing the screen. If it fails, ask for one recording for words and a second for tone.

## Stage 2: enough Chinese to have the conversation

| # | What | Why | Owner | Done when |
| --- | --- | --- | --- | --- |
| 5 | **Units 8–10** (family, daily life, talking), already on the roadmap | Without 什么, 谁, 为什么, 喜欢, 想 and 的 in the course, there is no conversation | `curriculum-architect`, `lesson-author`, `linguist-reviewer` | About 300 course words, with a reading and a dialogue per lesson |
| 6 | **A grammar page.** The existing tips, searchable, one pattern per card, with sentences to build | There are 28 tips and no way to find one again after its lesson | `frontend-engineer`, `lesson-author` | Every tip is reachable outside its lesson; new patterns added up to about 60 |
| 7 | **Stories that use the Essentials.** One short story for every 50 Essentials words | 779 of the 869 Essentials words are outside the course and no reading uses them; they are learned in single sentences only | `lesson-author`, `linguist-reviewer`; `frontend-engineer` for the unlock rule | 10 stories covering the first 500 words |
| 8 | **A second independent review of units 1–10**, by a reviewer that has not seen the first reports | The owner decided against a paid native teacher (2026-12-23), so no native speaker checks the Chinese. A second blind read is the next best thing | `linguist-reviewer`; `lesson-author` fixes | Both reports agree, or each disagreement is settled with a dictionary source |

## Stage 3: make "fast" true

| # | What | Why | Owner | Done when |
| --- | --- | --- | --- | --- |
| 9 | **One "Today" button**: due reviews, then the next lesson, then one speaking exercise, sized to the daily goal | The learner now chooses between lessons, reviews, Essentials and the tone trainer | `frontend-engineer` | One tap from opening the app to studying; the other modes stay where they are |
| 10 | **Placement test at the start** | "I know some Chinese" now only shows a hint to take each unit's test | `curriculum-architect`, `frontend-engineer` | A short test unlocks the right unit |
| 11 | **FSRS** in place of the current review scheduler | Designed to give the same memory with fewer reviews | `frontend-engineer` | Existing progress migrates without loss, with tests |

## Stage 4: put it on phones

Work orders WO-003 (Capacitor) and WO-004 (native speech) already exist. Also needed: progress saved outside browser storage, a daily reminder, and sync between devices. Item 1 solves half of WO-004.

Before any store release: written permission for the SUBTLEX-CH frequency data, or a different source.

## What we do not copy

Thousands of videos, 1,000 stories, coins, leaderboards, a mini-game section, HSK exam preparation. They cost a lot and do not help the first conversation.

## How we know it worked

Three to five Spanish-speaking beginners use it for 30 days:

- They still remember at least 85% of the words they reviewed.
- Without help, they can greet someone, say where they are from, order food, pay and ask where something is, and a native speaker understands them.
- They would rather keep this than go back to what they used before.

The targets are ours, not an industry standard. If the second one fails, stop adding content and return to stage 1.
