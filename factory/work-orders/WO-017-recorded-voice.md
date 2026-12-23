# WO-017 · A recording for every text

| | |
| --- | --- |
| **Status** | done |
| **Owner** | `frontend-engineer` |
| **Depends on** | nothing |
| **May edit** | `src/engine/speech.ts`, `src/engine/clips.ts`, `src/content/audioTexts.ts`, `scripts/`, `public/audio/`, `src/ui/audio.tsx`, `vite.config.ts`, Profile's audio test |
| **Gates** | G1, G4, G5 |

## Goal

Every learner hears the same clear audio, whatever their phone. The device voice changed from phone to phone, and some phones had no Chinese voice at all.

## Brief

The product owner accepted an AI voice (2026-12-23). Tested, it said sentences well and lone words badly, so words come from native speakers (Audio-CMN, CC BY-SA 4.0) and the AI voice (Kokoro) says the rest. The clips are made once, on the development computer, and shipped with the app: no server, no key, no cost per learner. The AI voice is given our reviewed pinyin rather than guessing it from the characters.

`speak()` stays the only way to talk. It plays the clip of a text and falls back to the device voice when there is none.

## Acceptance

- [x] `src/content/audio.test.ts`: every text the app can say has a clip, and no clip is left over
- [x] A clip heard once works offline afterwards
- [x] "Slow audio" slows the clip without changing its pitch
- [x] An independent recogniser understands the clips, and their tones measure as written; the exceptions are listed
- [x] `npm run check` passes

## Out of scope

A second voice for dialogues. Native builds (WO-004).

## Result

1,959 clips, 20 MB, in `public/audio/`. About 390 lone characters and 457 longer words are native recordings; 993 sentences and about 120 words are Kokoro, voice `zf_008`. 星期一 is joined from two native clips.

What the independent recogniser (SenseVoice, which never saw the texts) understood, 2026-12-23:

| Clips | Understood exactly | Syllables right |
| --- | --- | --- |
| Sentences (993) | 987 | 99.9% |
| Words of two or more characters (578) | 568 | 99% |
| Lone characters (393, all native) | 370 | 94% |

- Tones of the 388 lone characters with a full tone, measured by `pitch.ts`: 386 as written before 血 and 傻 were swapped for the other speaker. 血 was a real error: the word list says it xiě.
- Not understood, worth a listen: 好啊！ · 哦，我懂了。 · 我来啦！ · 请慢慢地说。 · 绝对不行！ · 行！谢谢！ (an extra sound at the end) · 事儿.
- The misheard native clips (生日, 时候, 男人…) are people speaking; the recogniser struggles with short words out of context.
- Slowed below 0.9, Kokoro drawls short words until nobody understands them. "Slow audio" slows the clip in the player instead, which keeps the pitch.
- Offline: heard once, played again with the server stopped and the page reloaded. Slow audio played at 0.71 with its pitch kept.
- The licence of Audio-CMN asks for credit and keeps the clips under CC BY-SA 4.0. The credit is at the bottom of Profile and in the README.

**Not checked:** no person has listened to the clips. Tones inside AI sentences are only checked in so far as the recogniser wrote the right characters. No real phone.
