# The Fast Chinese factory

How this product gets built by a team of AI agents with one human owner. The idea is the same as a physical factory: work moves through **stations**, each station has **one owner** with a narrow job, and nothing moves on until it passes a **gate**. Agents can then work in parallel without stepping on each other, and quality does not depend on any single agent being right.

## The line

```mermaid
flowchart LR
  O([Product owner]) --> WO[Work order]
  WO --> A[curriculum-architect<br/>what to teach, in what order]
  A --> B[lesson-author<br/>items, tips, sentences]
  A --> H[history-writer<br/>history cards]
  B --> C{linguist-reviewer<br/>Chinese is correct}
  H --> F{fact check<br/>two sources}
  B -.needs art.-> I[illustrator<br/>SVG drawings]
  C --> Q{qa-tester<br/>npm run check + screenshots}
  F --> Q
  I --> Q
  WO --> E[frontend-engineer<br/>engine, screens, new exercise types]
  E --> Q
  Q --> R[release-engineer<br/>web deploy, store builds]
  R --> O
```

Two lines run side by side:

- **Content line** (most of the work): architect → author → reviewer → QA. Adds lessons and history without touching UI code.
- **Product line**: frontend engineer → QA → release. Adds exercise types, screens, native builds.

## Stations

| Agent | Job | Owns (may edit) | Hands off |
| --- | --- | --- | --- |
| `curriculum-architect` | Decides what is taught next and why | `factory/roadmap.md`, lesson briefs inside work orders | A lesson brief: word list, grammar point, sentences to reach |
| `lesson-author` | Writes lessons as data | `src/content/units/*.ts`, `src/content/index.ts` (registering a unit) | A unit file that passes `npm test` |
| `linguist-reviewer` | Independently verifies all Chinese | Nothing. Reports findings; the author fixes | A review report: pass, or a numbered list of errors |
| `history-writer` | Writes and sources history cards | `src/content/history.ts` | Cards plus a source list in the work order |
| `illustrator` | Draws pictographs, tip diagrams, history scenes | `src/art/*`, art keys in `src/content/types.ts` | SVG components in the house style |
| `frontend-engineer` | Engine, screens, exercise types, performance | `src/engine`, `src/session`, `src/screens`, `src/ui`, `src/state`, `src/styles.css`, `scripts` | Code with tests |
| `qa-tester` | Runs the gates, reads the screenshots, tries to break it | `scripts/smoke.mjs`, test files | A QA report: pass, or reproducible failures |
| `release-engineer` | Ships: web hosting, Capacitor, store listings | `capacitor.config.*`, `android/`, `ios/`, `docs/store-release.md`, CI config | A build and a release note |

**Ownership is the collision rule.** Two agents can run at the same time if their "owns" columns do not overlap. Two lesson authors can work in parallel as long as each has a different unit file.

## Gates

| Gate | Who | Passes when |
| --- | --- | --- |
| G1 Schema | automatic (`npm test`) | Content obeys every machine-checkable rule in `specs/content-spec.md` |
| G2 Language | `linguist-reviewer` | Every hanzi, pinyin syllable, tone mark, meaning and note is confirmed by an agent that did not write it |
| G3 Facts | `history-writer` + reviewer | Each historical claim has two independent sources listed in the work order |
| G4 Build | automatic (`npm run check`) | Typecheck, tests, production build and browser smoke test all pass |
| G5 Eyes | `qa-tester` | Screenshots in `.smoke/` reviewed in light and dark, Spanish and English, phone and desktop |
| G6 Owner | product owner | The human tries it and accepts |

G2 and G3 exist because a language app that teaches something wrong is worse than no app. They are never skipped and never done by the author of the content under review.

## Work orders

A work order is one markdown file in `factory/work-orders/`, copied from `_TEMPLATE.md`. It is the whole brief: an agent that reads only `CLAUDE.md` and the order should be able to do the job.

Lifecycle, recorded in the order's `status` field:

`ready` → `in-progress` → `review` → `done` (or `blocked`, with the reason)

Rules:

- One owner agent per order. Split the order if two stations are needed.
- The order lists the files the owner may touch. Anything else needs a new order.
- The owner appends a short **result** section when finished: what changed, what was verified and how, what was not done.
- Reviewers append their report to the same file, so the history of a piece of work is in one place.

## Dispatching

With Claude Code, in this repo:

```
Use the lesson-author agent to carry out factory/work-orders/WO-001-unit-5-food.md
```

or run the packaged pipeline, which chains author → reviewer → QA for one lesson:

```
/new-lesson unit 5, lesson 1: ordering food and drink
```

Running several at once:

- Orders with non-overlapping ownership can be dispatched in parallel in the same checkout.
- Orders that touch the same files, or any engine work alongside content work, should each run in their own git worktree and come back as a pull request.
- The reviewer agent always starts fresh, with the content and the spec but **not** the author's reasoning, so its read is independent.

## Files in this folder

- `roadmap.md`: what gets built next, curriculum and product.
- `specs/pedagogy.md`: the learning methods the product is built on.
- `specs/content-spec.md`: how to write a lesson. The author's rulebook.
- `specs/design-spec.md`: the visual language and what counts as "minimal" here.
- `work-orders/`: the queue.
