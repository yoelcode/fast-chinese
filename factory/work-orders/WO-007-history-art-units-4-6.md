# WO-007 · History illustrations for units 4–6

| | |
| --- | --- |
| **Status** | review |
| **Owner** | `illustrator` |
| **May edit** | `src/art/HistoryArt.tsx` |
| **Gates** | G4, G5 |

Draw the eight scenes whose keys are placeholders at the end of `src/art/HistoryArt.tsx` (`SCENES.x = pending`). Replace each placeholder with a real scene in the `SCENES` object, then delete the `pending` constant and the assignments, and turn `SCENES` back into a full `Record<ArtKey, ReactNode>`.

| Key | Scene |
| --- | --- |
| `pinyin` | A school slate or notebook with ā á ǎ à and a character above, tone marks in cinnabar |
| `wall` | The Great Wall snaking over ridges, one watchtower accent |
| `chopsticks` | A rice bowl with a pair of chopsticks resting on a holder |
| `noodles` | A bowl of noodles lifted by chopsticks, steam lines |
| `money` | A Song paper note (vertical, stamped seal in cinnabar) next to a phone with a QR square |
| `zodiac` | A ring of twelve small marks around a lantern or a rat in the centre (simple, legible at 120 px) |
| `clock` | Su Song's tower: a tall pagoda-like tower with an armillary sphere on top and a water wheel |
| `mooncake` | A full moon (cinnabar) over a mooncake with a pattern |

Follow the existing style exactly: 240×140 viewBox, ink line classes (`p` paper fill, `a`/`af` the single cinnabar accent, `g` for ground/faint lines), no new colours, no text in the art except pinyin tone marks in `pinyin` if needed. Look at two or three existing scenes first.

Check each one visually: render it to PNG (for example with `sharp`, already a dev dependency, from an SVG string you assemble in a scratch script outside `src/`) and look at it at full size and at about 120 px wide. Run `npx tsc --noEmit`. Do not run build, smoke or check: other agents share the checkout.
