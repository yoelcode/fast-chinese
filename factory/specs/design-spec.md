# Design spec: rice paper, ink, one red seal

The app should feel like a clean sheet of paper with ink on it and a single cinnabar seal as the accent. Quiet until you get something right; then it rewards you.

## Tokens

All colours, radii and fonts are CSS variables at the top of `src/styles.css`, with a dark set under `prefers-color-scheme: dark`. Use the variables. Do not write a hex colour anywhere else.

| Token | Role |
| --- | --- |
| `--bg` | Paper. The page background |
| `--surface` / `--surface-2` | Cards / recessed areas |
| `--ink` / `--ink-2` / `--muted` | Text, primary to tertiary |
| `--accent` | Cinnabar red. The seal, the current lesson, streak. Used sparingly |
| `--ok` / `--bad` | Right and wrong answers only |
| `--gold` | Stars only |
| `--tone-1` … `--tone-5` | Tone colours. Tone 1 red, 2 amber, 3 green, 4 blue, neutral grey. Identical everywhere a tone appears |

Primary buttons are ink, not red. Red is reserved so that it keeps meaning something.

## Rules

- **One primary action per screen**, a full-width button at the bottom within thumb reach.
- **Chinese is the hero.** The character is the largest thing on any teaching screen. Always set `lang="zh-Hans"` on Chinese text (the `Word` and `Zh` components do it) so devices pick Chinese glyph shapes rather than Japanese ones.
- **Pinyin sits above the character**, tone-coloured, never beside it.
- **No emoji, no stock imagery, no gradients, no decorative illustration.** Art exists only when it teaches: a tone contour, the drawing a character came from, a scene for a history card.
- **Touch targets at least 44 px.** Options and tiles are larger.
- **Width**: one column, at most 520 px, centred on wide screens.
- **Both themes** must be checked. **Reduced motion** is respected globally.
- **Text never overflows**: Spanish runs about 20% longer than English; check both.

## Motion and reward

Motion is short and means something.

- Steps slide in (0.3 s). Feedback rises from the bottom.
- A right answer pops, a wrong one shakes once. Never both, never looping.
- Rewards escalate: a tick and a two-note chime for an answer; stars, a stamped seal, confetti and a five-note phrase for a lesson; an unlocked history card as the lasting prize.
- Sounds are synthesised in `src/engine/sfx.ts`. No audio files.

## Illustration house style

- Inline SVG components in `src/art/`, drawn with strokes, round caps and joins, on the documented view box of each file.
- Ink lines plus at most one accent element in `--accent`.
- Colours only through the CSS classes provided (`.picto`, `.hart .p/.g/.a/.af`), so every drawing follows the theme.
- Pictographs show the thing the character depicts, simple enough to recognise at 96 px.

## Adding to the system

A new colour, font, shadow, animation or dependency needs a design work order with the reason. "It looked nice" is not a reason; "learners could not tell X from Y" is.
