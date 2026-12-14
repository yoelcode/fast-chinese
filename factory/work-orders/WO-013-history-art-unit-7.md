# WO-013 · History illustrations for unit 7

| | |
| --- | --- |
| **Status** | done |
| **Owner** | `illustrator` |
| **May edit** | `src/art/HistoryArt.tsx`, `src/content/types.ts` (the `HistoryArt` union only), this file |
| **Gates** | G4, G5 |

Add three keys to the `HistoryArt` union in `src/content/types.ts` and draw a scene for each in `SCENES` in `src/art/HistoryArt.tsx`, in the same style, palette and stroke weights as the existing scenes. The cards they illustrate are being written in parallel (WO-012).

| Key | Scene |
| --- | --- |
| `caravan` | Marco Polo's journey: a small caravan (two camels, a rider) crossing dunes toward a distant walled city with a gate tower. |
| `compass` | The Han "south-pointer": a lodestone spoon resting on a square bronze divination board with a round centre, the handle pointing south. |
| `canal` | The Grand Canal: a long canal between willow-lined banks, a flat-bottomed boat with a square sail, a humped stone bridge in the distance. |

Rules: colours only from the tokens in `src/styles.css` (as the other scenes use them), no text inside the art, readable at the card size in light and dark. Check with `npx tsc --noEmit`. To preview, a render helper is at `.smoke/art/render.tsx` (gitignored). Write a short Result below and set the status to review.

## Result

- Added `caravan`, `compass`, `canal` to the `HistoryArt` union in `src/content/types.ts` (only that union touched) and a scene for each in `SCENES` in `src/art/HistoryArt.tsx`. Same classes and stroke weights as the other scenes, one accent each, no text, no literal colours.
  - `caravan`: two camels (the shared `camel` shape) walking right along a dune, a rider on the front camel, toward a distant walled city with a gate tower; accent is the pennant on the tower.
  - `compass`: square divination board in three-quarter view with its graduated band and round centre plate; the lodestone spoon is the accent, its handle pointing out toward the board's edge (south).
  - `canal`: the canal recedes between two banks lined with willows to a humped stone arch bridge on the horizon; a flat-bottomed boat in the foreground with the square sail as the accent.
- `npx tsc --noEmit` passes. Build, smoke and `npm run check` not run (as instructed: other agents share the checkout).
- Previews in light and dark, at story size and 96 px thumb size: `.smoke/art/caravan-compass-canal-light.png`, `.smoke/art/caravan-compass-canal-dark.png`. The helper `.smoke/art/render.tsx` did not exist, so I wrote it (`npx tsx .smoke/art/render.tsx <keys...>`; it uses sharp and resolves the theme tokens from `src/styles.css`).
