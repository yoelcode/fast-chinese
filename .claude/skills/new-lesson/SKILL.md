---
name: new-lesson
description: Produce one new Fast Chinese lesson end to end through the factory line (brief, authoring, independent language review, history card, QA). Use when asked to add a lesson or unit, for example "/new-lesson unit 5 lesson 1: ordering food".
---

# New lesson

Run the content line from `factory/README.md` for one lesson. You are the coordinator: you write the work order, dispatch each station as a separate agent, and carry the results between them. Do not do the stations' work yourself, and never let the author review their own Chinese.

Input: the lesson theme, and optionally its unit and position. If no theme is given, take the next planned lesson from `factory/roadmap.md`.

## Steps

1. **Work order.** Copy `factory/work-orders/_TEMPLATE.md` to the next free `WO-xxx-<slug>.md`. Set owner `lesson-author`, list the unit file it may edit.

2. **Brief** (agent: `curriculum-architect`). Ask for the lesson brief described in its instructions and have it written into the order. Check the brief yourself against the roadmap: 4 to 8 words, one idea, sentences that reuse earlier vocabulary.

3. **Author and history card, in parallel.**
   - `lesson-author`: carry out the order.
   - `history-writer`: write the card the lesson unlocks, with sources, in `src/content/history.ts`.
   - Then, once the lesson items exist, `lesson-author` writes a graded reading for the lesson in `src/content/readings.ts` (rules in `factory/specs/content-spec.md`, "Graded readings"). The reviewer in step 4 checks it with the lesson.
   These touch different files, so they can run at the same time. If the card needs a new drawing, dispatch `illustrator` afterwards.

4. **Language gate** (agent: `linguist-reviewer`, started fresh). Give it the changed files and the spec only, not the author's explanations. It appends its report to the order.

5. **Fix loop.** If the verdict is "changes required", send the numbered findings back to `lesson-author`, then have the reviewer re-check only the changed items. Repeat until it passes. If author and reviewer disagree twice on the same point, stop and ask the product owner.

6. **QA** (agent: `qa-tester`). Full run, including English and dark mode, and a read of the screenshots for the new lesson.

7. **Close.** Set the order to `done`, update the status column in `factory/roadmap.md`, and report to the user: what the lesson teaches, the words added, the history card, the reviewer's findings and how they were resolved, and anything QA could not verify.

## Stop and ask when

- The brief needs a word or structure the schema cannot express (that is an engine work order).
- A gate fails for a reason outside the content.
- Sources disagree on a historical claim that the card depends on.
