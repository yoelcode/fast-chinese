# WO-019 · Dialogues in every natural lesson, and one role-play per unit

| | |
| --- | --- |
| **Status** | done |
| **Owner** | `lesson-author` |
| **Depends on** | nothing (the `RolePlay` type and its tests already exist) |
| **May edit** | `src/content/units/u2-first-words.ts` … `u7-around.ts` |
| **Gates** | G1, G2, G4 |

## Goal

The app's aim is a first real conversation for a Spanish speaker. Only 4 of 20 lessons have a dialogue today. When this is done, every lesson with a natural exchange has one, and each of units 2 to 7 ends with a role-play in which the learner says one side.

## Brief

Read `factory/specs/content-spec.md`, sections "Lesson dialogues" and "Role-plays", and copy the style of the four dialogues that exist (`l-people`, `l-countries`, `l-today`, `l-dates`).

1. **Dialogues.** Add one or two to each lesson of units 2 and 4 to 7 that lacks one: `l-hello`, `l-shopping`, `l-help`, `l-yes-no`, `l-food`, `l-ordering`, `l-paying`, `l-clock`, `l-where`, `l-directions`, `l-transport`. For unit 3 (numbers, characters) add one only if it is natural. Unit 1 has none on purpose. If a lesson has no natural exchange with the sentences it has, leave it out and say so.
2. **Role-plays.** Add one `rolePlay` to the last lesson of units 2, 4, 5, 6 and 7 (and 3 if natural). The learner plays the visitor or customer.

Use the items that exist. If an exchange cannot work without a new sentence, you may add at most **one new sentence item per lesson** (built from words already taught, with a new id starting with `s-`), never above the 12-item limit. List every new sentence in the result: it needs extra review.

Item ids are forever: never rename or remove one.

## Acceptance

- [ ] Every lesson listed above has a dialogue, or a reason why not
- [ ] Units 2, 4, 5, 6 and 7 each have a role-play
- [ ] No wrong reply could be defended as a natural answer
- [ ] `npm test` passes

## Out of scope

The exercise screens (WO-018), audio (WO-017), new words, tips and readings.

## Result

Written by `lesson-author`. `npx vitest run src/content` passes (2754 tests). `npm run check` was not run, because the engine and session files were being changed at the same time. **The Chinese has not been reviewed yet (G2).**

**Dialogues, 20 new in 11 lessons:** `l-hello` 2, `l-shopping` 2, `l-help` 1, `l-yes-no` 2, `l-food` 2, `l-ordering` 1, `l-paying` 2, `l-clock` 2, `l-where` 2, `l-directions` 2, `l-transport` 2. The four that existed are unchanged.

**Role-plays, 5, six lines each, the learner is always `b`:**

| Lesson | Situation |
| --- | --- |
| `l-countries` | A classmate says hello on the first day |
| `l-yes-no` | Buying something at a market stall |
| `l-paying` | Asking for the check without cash |
| `l-dates` | Getting together with a friend before your birthday |
| `l-transport` | Asking a passer-by for the station and a restroom |

**New sentence items, 2:**

| Id | Lesson | Hanzi | Pinyin | Spanish | English |
| --- | --- | --- | --- | --- | --- |
| `s-ni-yao-zhege-ma` | `l-shopping` (now 12 items) | 你要这个吗？ | nǐ yào zhè ge ma | ¿Quieres esto? | Do you want this one? |
| `s-ni-yao-he-cha-ma` | `l-yes-no` (now 11 items) | 你要喝茶吗？ | nǐ yào hē chá ma | ¿Quieres té? | Would you like some tea? |

The second one is taught in `l-yes-no` but first used in `l-ordering`, which already has 12 items. The course had no line for a seller or a waiter.

**Left out:** unit 3 (`l-numbers-1`, `l-numbers-2`, `l-pictures`) has no dialogue and no role-play. Nothing taught by then asks for a number, and the picture words are not said on their own as replies.

**For the reviewer, the lines I am least sure of:**

1. Prices as a bare number (三十五, 九十九) with no 块, in `l-shopping`, `l-paying` and two role-plays. There is no item for "35 块".
2. `l-where` #2: 那儿 alone as the answer to 厕所在哪儿？ It is a word item, not a sentence; 在那儿 would be fuller.
3. `l-food` #1 and the `l-dates` role-play: 我们去吃饭 as a suggestion, without 吧 (not taught). Its English meaning, "We're going to eat.", also reads as a statement.
4. `l-directions` #2: 酒店远吗？ answered with 到了！, meant as a passenger and a taxi driver.
5. `l-paying` role-play: 我没有现金 answered with 没问题. The scene says the learner wants to pay by phone, because 有微信吗 is not a course item.
6. `l-transport` #1: 我坐地铁去 as a reply that turns down the taxi.
7. `l-hello` #2 offers 不客气 as a wrong reply to 对不起 on purpose, since learners confuse it with 没关系.

**Follow-up for others:** the two new sentences need audio (WO-017).

**After the review** (applied by the engineer, re-checked by the reviewer): 11 corrections. The unit 6 role-play got a new scene and a third new sentence, `s-mingtian-women-qu-chi-fan` 明天我们去吃饭！ (`l-dates`). The role-plays of `l-countries`, `l-paying` and `l-transport`, the `l-ordering` dialogue and three others changed, and so did the meanings of `s-women-qu-chi-fan`, `s-fuwuyuan-maidan` and `s-ni-yao-he-cha-ma`. The table and the numbered doubts above describe the first draft.

## Review

Reviewer: `linguist-reviewer`, 2026-12-23, two passes. The first pass was done before reading the Result section. Method: own knowledge of Mandarin, no dictionary consulted; no tests run and no audio heard in either pass.

**Verdict: pass** (first pass: changes required; all 11 fixes re-checked in the diff).

### Checked

| What | Count |
| --- | --- |
| New sentences | 3 (2 in the first pass, 1 added by fix 1) |
| Changed meanings | 3 (one of them on a new sentence) |
| Dialogues | 20 |
| Role-plays, with their scenes in both languages | 5 |

No error in hanzi, pinyin or tones was found in either pass.

### Findings and what was changed

| # | Place | Problem | Confidence | Now |
| --- | --- | --- | --- | --- |
| 1 | `l-dates` role-play | A friend who is busy today answers "tomorrow is my birthday" with a bare 我们去吃饭; the scene did not explain asking the time | certain | New sentence `s-mingtian-women-qu-chi-fan` as the last line; new scene |
| 2 | `s-women-qu-chi-fan` (en) | "We're going to eat." is a statement; it is used as a suggestion | certain | "Let's go eat." |
| 3 | `s-fuwuyuan-maidan` (en) | "Check, please!" leads to 买单 alone, which the speech matcher rejects | certain | "Excuse me! Check, please." |
| 4 | `l-transport` dialogue 2 | After 你好, the wrong reply 我没有现金 could be defended | certain | Replaced by `s-bu-yuan-hen-jin` |
| 5 | `l-countries` role-play | 你好吗？ between strangers is textbook Chinese | certain | Both lines cut; four remain |
| 6 | `l-paying` role-play | 没问题 weaker than 没关系; 谢谢 answered with 再见; the scene promised a phone payment nobody mentions | likely | `meiguanxi`, `bukeqi`, new scene |
| 7 | `s-ni-yao-he-cha-ma` (meaning) | «¿Quieres té?» leads equally to 你要茶吗？ | likely | «¿Quieres beber té?» / "Do you want to drink some tea?" |
| 8 | `l-ordering` dialogue | 你要喝茶吗？ → 来两杯啤酒 is abrupt without declining the tea | likely | 你好 → 来一碗面条 → 好 |
| 9 | `l-directions` dialogue 2 | 酒店远吗？ → 到了！ only works at the door | likely | 不远，很近 added in between |
| 10 | `l-paying` dialogue 1 | Wrong reply 来两杯啤酒 follows the price-then-order pattern `l-shopping` teaches as right | likely | Replaced by `s-wo-bu-chi-rou` |
| 11 | `l-transport` role-play | Stops a stranger without a greeting | likely | New scene: the greeting has already happened |

### Passed without changes

- `s-ni-yao-zhege-ma`.
- Dialogues: `l-hello` 1 and 2, `l-shopping` 1 and 2, `l-help`, `l-yes-no` 1 and 2, `l-food` 1 (its English changed, fix 2) and 2, `l-paying` 2, `l-clock` 1 and 2, `l-where` 1 and 2, `l-directions` 1, `l-transport` 1.
- The `l-yes-no` role-play.
- Bare prices (三十五, 九十九) and 那儿 alone are normal in speech; 九十九块 and 在那儿 would be fuller.

### Open, not blocking

1. `s-mingtian-women-qu-chi-fan`: in later review it can be asked aloud from its meaning. 我们明天去吃饭 is equally correct (the `l-today` tip teaches both orders) but the matcher would reject it. Other sentences with a time word have the same limit, so this is an engine matter, not a content error. It is not a learner line in the role-play.
2. Audio (WO-017): three new sentences need clips, not two. Listen to 差 (chà) in `s-cha-wu-fen-ba-dian` and to 行 (xíng) alone.
3. The Result section predates the fixes: it lists two new sentences and says `s-ni-yao-he-cha-ma` is used in `l-ordering`. No dialogue uses it now; it stays as a practice sentence in `l-yes-no`.
