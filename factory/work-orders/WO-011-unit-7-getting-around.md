# WO-011 · Write unit 7 "Getting around"

| | |
| --- | --- |
| **Status** | done |
| **Owner** | `lesson-author` |
| **May edit** | `src/content/units/u7-around.ts` (new), `src/content/index.ts` (register the module only), `src/content/units/u4-survival.ts` (remove u7 from `upcoming` only), this file |
| **Gates** | G1, G2 (`linguist-reviewer`, separate run), G4 |

## Goal

Find your way around a Chinese city: ask where something is, understand left, right and straight ahead, and take the metro, a taxi or a plane. This is the second most urgent need for a traveller, after food.

## Brief

**l-where** · glyph `在` · "¿Dónde está? / Where is it?" · unlocks `h-marco-polo`

| Hanzi | Pinyin | Meaning |
| --- | --- | --- |
| 在 | zài | estar (en un sitio) / to be at, in |
| 哪儿 | nǎr | ¿dónde? / where? |
| 这儿 | zhèr | aquí / here |
| 那儿 | nàr | allí / there |
| 厕所 | cè suǒ | el baño, el aseo / toilet, restroom |
| 酒店 | jiǔ diàn | hotel / hotel |
| 远 | yuǎn | lejos / far |
| 近 | jìn | cerca / near |

Idea: **在 = "estar" for place**, while 是 = "ser" (a gift for Spanish speakers: Chinese draws the same line as ser/estar for location). The question word stays in place: 厕所在哪儿？ = «¿el baño está dónde?». Erhua (哪儿, 这儿, 那儿) is northern; mention 哪里 in a note only.
Sentences: 厕所在哪儿？ / 酒店在那儿。 / 远吗？— 不远，很近。

**l-directions** · glyph `左` · "Izquierda, derecha / Directions" · unlocks `h-compass`

| Hanzi | Pinyin | Meaning |
| --- | --- | --- |
| 左 | zuǒ | izquierda / left |
| 右 | yòu | derecha / right |
| 前 | qián | delante / front, ahead |
| 后 | hòu | detrás / behind, back |
| 往 | wǎng | hacia / toward |
| 走 | zǒu | andar, ir a pie / to walk, go |
| 一直 | yì zhí | todo recto / straight on |
| 到 | dào | llegar a / to arrive, reach |

Idea: **往 + direction + 走** (往左走 = gira a la izquierda; 一直往前走 = sigue todo recto). Note: 一直 shows 一 as yì before a 2nd tone.
Sentences: 往左走。 / 一直往前走。 / 到了！ (了 is known only from 太…了; here it is a fixed phrase: say so in a note, do not teach a new 了 rule).

**l-transport** · glyph `车` · "En metro, en taxi / Transport" · unlocks `h-grand-canal`

| Hanzi | Pinyin | Meaning |
| --- | --- | --- |
| 车 | chē | coche, vehículo / car, vehicle |
| 坐 | zuò | ir en (transporte); sentarse / to ride, take; to sit |
| 地铁 | dì tiě | metro / subway |
| 出租车 | chū zū chē | taxi / taxi |
| 机场 | jī chǎng | aeropuerto / airport |
| 火车站 | huǒ chē zhàn | estación de tren / train station |
| 怎么 | zěn me | ¿cómo? / how? |
| 打车 | dǎ chē | coger un taxi / to take a taxi |

Idea: **坐 + vehicle + 去 + place** (坐地铁去机场). **怎么去…？** = «¿cómo se va a…?». Spanish anchor: «ir en metro» puts the vehicle after; Chinese puts it first. 火 and 车 are already known as characters (火 from l-pictographs): point it out (火车 = "fire vehicle").
Sentences: 我坐地铁去。 / 去机场怎么走？ / 我们打车去酒店。 / 火车站在哪儿？

## Rules

- Read `CLAUDE.md`, `factory/specs/content-spec.md` (including "Graded readings") and `factory/specs/pedagogy.md` first. Model the file on `src/content/units/u6-time.ts` (latest style) and `u5-food.ts`.
- Reuse only words taught in units 1–6 plus this unit's own words. A list of all taught hanzi is in the existing unit files.
- **Item ids are global and forever.** Grep `src/content` before adding one. Do not create a word item whose hanzi already exists as a word.
- Each lesson: 4–8 new words, ≤ 12 items, 2–4 sentences, tips in Spanish first (Spanish sounds and grammar as the reference point), a `write` list of 2–3 characters, `unlocks` set to the history id above.
- One graded reading per lesson in the unit's `readings` export, 5–9 lines, 2–3 questions. Use the recurring cast of earlier readings (Lucía, Wang, Li…) where it fits; keep facts about them consistent (Wang is Chinese, Lucía Spanish).
- Polyphonic single characters: if a word may be voiced with the wrong tone when it stands alone, add `say` with a single-reading homophone (see `Item.say` in `types.ts`) and list it under Result.
- The history cards are written in parallel by `history-writer` (WO-012). Until it finishes the gate may fail on the `unlocks` checks for the three ids above. Everything else must pass.
- Check with `npx tsc --noEmit` and `npx vitest run src/content`. Do not run build, smoke or check: other agents share the checkout.
- List anything you are unsure about (tone changes, naturalness, erhua) under Result for the reviewer.

## Result

`lesson-author`, 2026-12-14.

### What was added

- `src/content/units/u7-around.ts` (new): unit `u7` "Moverse / Getting around", 3 lessons, 24 words, 12 sentences, 3 graded readings.
  - **l-where** (12 items): words `zai` 在, `nar-where` 哪儿, `zher` 这儿, `nar-there` 那儿, `cesuo` 厕所, `jiudian` 酒店, `yuan-far` 远, `jin-near` 近; sentences `s-cesuo-zai-nar` 厕所在哪儿？, `s-jiudian-zai-nar` 酒店在那儿。, `s-jiudian-yuan-ma` 酒店远吗？, `s-bu-yuan-hen-jin` 不远，很近。 Write 在 远 近, 2 tone drills, unlocks `h-marco-polo`. Tip: 是 = ser / 在 = estar, question word stays in place.
  - **l-directions** (12 items): `zuo-left` 左, `you-right` 右, `qian-front` 前, `hou-back` 后, `wang-toward` 往, `zou` 走, `yizhi` 一直, `dao-arrive` 到; sentences `s-wang-zuo-zou` 往左走。, `s-yizhi-wang-qian-zou` 一直往前走。, `s-wang-you-zou-bu-yuan` 往右走，不远。, `s-dao-le` 到了！ Write 左 右 走, 3 tone drills, unlocks `h-compass`. Tip: 往 + direction + 走.
  - **l-transport** (12 items): `che` 车, `zuo-sit` 坐, `ditie` 地铁, `chuzuche` 出租车, `jichang` 机场, `huochezhan` 火车站, `zenme` 怎么, `dache` 打车; sentences `s-wo-zuo-ditie-qu` 我坐地铁去。, `s-qu-jichang-zenme-zou` 去机场怎么走？, `s-women-dache-qu-jiudian` 我们打车去酒店。, `s-huochezhan-zai-nar` 火车站在哪儿？ Write 车 火 坐, 2 tone drills, unlocks `h-grand-canal`. Tip: 坐 + vehicle + 去 + place, and 怎么 + verb.
  - Readings: `r-hotel` (after l-where, Lucía in Shanghai; the hotel is right behind her), `r-restroom` (after l-directions, Ana and Li in a park), `r-airport` (after l-transport, Lucía and Wang; Wang offers his car at 4:30 a.m.).
- `src/content/index.ts`: import `u7` and add it to `modules` (nothing else touched).
- `src/content/units/u4-survival.ts`: `upcoming` is now an empty array (the u7 placeholder is gone; the export stays because `index.ts` spreads it).

All ids were grepped across `src/content` before use; none existed. Several obvious ids were already taken or ambiguous (`you` = 有, `qian` = 钱, 哪儿/那儿 both "nar", 左/坐 both "zuo"), hence the suffixed ids.

### Checks

- `npx tsc --noEmit`: clean.
- `npx vitest run src/content`: 258 passed, 3 failed. The 3 failures are only `content.test.ts:87` (`historyIds.has(lesson.unlocks)`) for l-where, l-directions and l-transport, because `h-marco-polo`, `h-compass` and `h-grand-canal` do not exist yet (WO-012). Everything else passes.
- `npx vitest run src/engine`: 50 passed (it runs the tone-mark round-trip over every item, including the erhua syllables).
- Build, smoke and `npm run check` not run, as instructed.

### Departures from the brief

- **Erhua pinyin.** The schema needs one syllable per character, so 哪儿, 这儿, 那儿 are written `nǎ r`, `zhè r`, `nà r`, with 儿 as a toneless `r`. Word cards show "r" (neutral colour) above 儿; typed-answer checking ignores spaces, so "nar"/"nǎr" is accepted. Standard pinyin writes `nǎr`. If the reviewer or architect wants the joined form shown everywhere, that is an engine order (an erhua-aware syllable rule), not content.
- **远吗？— 不远，很近。** was split into two sentence items, 酒店远吗？ and 不远，很近。, so each is a natural standalone sentence for build/listen exercises.
- **Fourth sentence in l-directions**: added 往右走，不远。 to reuse 远 and practise 右.
- **"火 and 车 are already known as characters"**: 火 is (l-pictures), 车 is not; it is taught first in l-transport, before 火车站, and the 火车站 note builds on both.
- No `say` overrides were needed: none of the new single characters has a second reading likely to be voiced alone with the wrong tone (see 车 below).

### For the linguist reviewer

1. **Erhua representation** (`nar-where`, `zher`, `nar-there` and 3 sentences): confirm `nǎ r` / `zhè r` / `nà r` is acceptable, and that TTS reads 哪儿 / 那儿 / 这儿 as nǎr / nàr / zhèr.
2. **往 `wǎng`**: written with the third tone throughout (current standard). Older dictionaries give `wàng` in 往前 / 往左; please confirm.
3. **一直 `yì zhí`**: 一 changed to yì before a 2nd tone, per the spec.
4. **往左走 / 往右走**: 往左走 is three third tones; dictionary tones kept, sandhi mentioned in the 往 note. Check the note's wording ("the first ones rise").
5. **车 alone**: TTS could in principle say jū (the chess reading); I expect chē. No `say` added; please listen.
6. **太近了！** in `r-hotel`, used as "it's so close!" after the hotel turns out to be right behind her. Natural, or would a native say 这么近！? (这么 is not taught yet.)
7. **你打车去。** in `r-airport`: Wang's advice without 吧 (not taught). Too blunt?
8. **走！** alone as "let's go!" in `r-restroom`.
9. **打车太贵了！** ("taking a taxi is too expensive"), with 打车 as the subject.
10. **早上五点有地铁吗？** ("is there a subway at 5 a.m.?"): natural?
11. **Notes to check for truth**: 左 = hand + 工 and 右 = hand + 口 (the "hand that feeds you" is given as a memory aid); 坐 = two 人 on 土; 走 with a foot at the bottom; 车 from a top-down drawing of a cart; 酒店 once meaning a tavern; 火车 named after steam locomotives; 地铁 glossed as "iron under the ground" (it is short for 地下铁道); 远/近/这 sharing 辶; 往/行 sharing 彳; 哪 = 口 + 那.
12. **Meanings**: 坐 "ir en; sentarse / to ride, take; to sit"; 在 "estar (en un sitio) / to be at, in"; 一直 "todo recto / straight on" (it also means "always", not taught here).

## Language review

Reviewer: `linguist-reviewer` (independent of the author), 2026-12-14. I did my own pass over `src/content/units/u7-around.ts` first and read the author's doubts only afterwards. Sources: CC-CEDICT/MDBG (readings and senses: 往 wang3, 哪里 na3 li3, 酒店 "wine shop; pub; hotel", 车 che1/ju1, 场 chang3), *普通话异读词审音表* (1985, Wikisource: «往 wǎng（统读）»; «场 chǎng ～合 ～所»), Wiktionary glyph origins (车 chariot seen from above; 走 person + 止 foot; 坐 two 人 on 土; 左 𠂇 + 工; 右 又 + a distinguishing 口), Wikipedia "Stroke order" (the PRC standard writes the horizontal of 𠂇 first in both 左 and 右, so the stroke data is right). I could not listen to TTS output, so audio findings are risk calls, not observations.

**Scope checked:** 36 items (24 words + 12 sentences), 24 word notes, 3 tips with 9 examples, 3 readings (23 lines, 8 questions, 24 options), and cast consistency against `readings.ts` and the u4–u6 readings. Every hanzi is the correct simplified form (后 not 後, 车 not 車, 铁 not 鐵, 厕 not 廁, 机场 not 機場). Every pinyin syllable and tone is correct, including neutral tones (怎么 zěn me, 我们 wǒ men, 到了 dào le), the written tone change in 一直 `yì zhí`, and 不 (`bù yuǎn` in items; `不 在` in r-hotel becomes bú via the reading engine). I found no wrong tone anywhere.

### Should-fix

1. **`yizhi` meaning (en) and `l-directions` subtitle (en)**: certain. "Straight on" is British. The course is American English, and the sentences already say "Go straight ahead".
   - `yizhi`: `meaning: { es: 'todo recto', en: 'straight ahead' }`
   - `l-directions`: `subtitle: { es: 'Recto, a la izquierda y ¡ya hemos llegado!', en: 'Left, right, straight ahead, and here we are' }`
2. **`zuo-sit` meaning order**: likely. The spec says commonest sense first, and the item's own note says «Primero "sentarse"». "Sit" is by far the commonest sense of 坐.
   - `meaning: { es: 'sentarse; ir en', en: 'to sit; to ride, take' }`
3. **`r-airport`, line 6 (Wang: 没关系，我有车。我帮你！)**: likely. The two translations say different things. The Spanish «¡Te llevo yo!» means "I'll drive you"; the English "I'll help you out!" matches 我帮你. A learner who taps 帮 sees "help", so align both to the Chinese. Question 2 ("In Wang's car") still follows from 我有车 + 我帮你 + the 4:30 meeting.
   - `line(WANG, '没关系 ， 我 有 车 。 我 帮 你 ！', 'No pasa nada, tengo coche. ¡Te ayudo yo!', "Don't worry, I have a car. I'll help you!")`
4. **`zuo-left` and `cesuo` English sound anchors**: likely. "dzwaw" and "swaw" invite an American [ɑ]. WO-009 corrected the same anchor for 昨 to "dzwoh", and u6 `zuotian` now says "dzwoh", so keep the course consistent.
   - `zuo-left` en, last sentence: `Pinyin z is "ds": "dzwoh".`
   - `cesuo` en, last sentence: `Pinyin c is the "ts" in "cats": "tsuh swoh".`
5. **File header comment, lines 7–8**: certain (not learner-facing, but it misleads the next agent). "Displays join them back into 'nǎr'" is false. `joinPinyin()` is not used by any screen. `Word` shows `nǎ` over 哪 and `r` over 儿, and the Review show-card prints the raw string `nǎ r`. Replace with:
   ```
    * Erhua words (哪儿, 这儿, 那儿) carry one pinyin syllable per character, with 儿
    * written as a toneless "r": 'nǎ r'. Word cards show "r" above 儿; flat pinyin
    * (the Review show card) prints "nǎ r" as written.
   ```

### Worth a second look

6. **`chuzuche` note, "It is what the sign on the roof says"**: worth a second look. Many mainland taxi roof lights read TAXI, 出租汽车 or a company name rather than 出租车. Soften:
   - es: `出租 (alquilar) + 车 (coche): «coche de alquiler». Lo verás escrito en muchos taxis.`
   - en: `出租 (to rent out) + 车 (car): "car for hire". You will see it written on many taxis.`

### Style suggestions (not errors)

7. **`yizhi` note**: the commonest sense of 一直 overall is "all along, continuously". Flag it now so it does not surprise the learner later. Append: es `Ojo: también significa «todo el rato»: 我一直很忙.`, en `It also means "all along": 我一直很忙.` (All the words are taught by u6.)
8. **`you-right` note**: «La misma mano de 左» / "The same hand as in 左" is true of the modern shape only. In the ancient forms, 左 had a left hand (𠂇) and 右 a right hand (又), as mirror images. Suggest «La misma forma de mano que en 左» / "The same hand shape as in 左". The "hand that feeds you" picture is already framed as a memory aid, so it is fine.
9. **`wang-toward` note**: «los primeros suben» / "the first ones rise" is right for 往左走 ([往左]走 → wáng zuó zǒu), but "the first two" is more precise: es `…como en 你好, los dos primeros suben solos.`, en `…as in 你好, the first two rise automatically.`
10. **Spanish respellings**: «tsuǒ» (左) uses a pinyin tone mark, while «tsái» (在, 4th tone) and «tsé suo» (厕, 4th tone) use a Spanish acute that looks exactly like the 2nd-tone mark. Drop the marks in respellings: «tsuo», «tsai», «tse suo» (and «chien», «tsen me» for consistency). The tone is already stated in words ("cayendo").
11. **`r-airport`, line 1**: 去机场 is said twice, and the answer (坐地铁) is a means of transport, which 怎么去 asks for more directly than 怎么走. Suggest `line(LUCIA, '我 明天 早上 五 点 去 机场 。 怎么 去 ？', 'Mañana a las cinco de la mañana me voy al aeropuerto. ¿Cómo voy?', "Tomorrow at five in the morning I'm going to the airport. How do I get there?")`. The current line is not wrong.
12. **`nar-where` note**: 哪里 is southern, but it is also the standard written form everywhere. Suggest «En el sur, y por escrito, se dice 哪里 (nǎ lǐ).» / "In the south, and in writing, people use 哪里 (nǎ lǐ)."
13. **`zuo-sit` / `zuo-left`**: learners will confuse 坐 zuò and 左 zuǒ. Add a contrast to the 坐 note: es `Ojo: 坐 cae (zuò); 左 baja y sube (zuǒ).`, en `Careful: 坐 falls (zuò); 左 dips and rises (zuǒ).`
14. **`ditie` note**: «el hierro bajo tierra» is a fair literal gloss. Optionally add that it is short for 地下铁道, «vía de hierro bajo tierra» / "underground iron road".
15. **`r-hotel`, Q1 option 3**: es «Muy lejos de la estación» vs en "Far from the station". Use either «Lejos de la estación» or "Very far from the station".

### Rulings on the author's doubts

1. **Erhua display**: acceptable as is, so no engine order is needed to ship. `nǎ` over 哪 with a neutral `r` over 儿 tells the learner, correctly, that 儿 is an r-colouring and not a syllable, and the 哪儿 note says so explicitly. Typed answers `nar`, `nǎr` and `nar3` are all accepted (`checkPinyin` drops neutral tones). The only odd spot is a flat string like `cè suǒ zài nǎ r` on the Review show card. If the architect wants polish later, a small engine order could glue a toneless `r` to the previous syllable in flat displays (`Pinyin`, show card). That is optional and needs no content change. TTS: 哪儿/那儿/这儿 are lexical erhua words in zh-CN voices and should come out as nǎr / nàr / zhèr (zhèir is also a normal colloquial variant). The one real risk is a voice that says 儿 as a separate ér. No `say` homophone can fix that, so include it in the release listening check.
2. **往 `wǎng`**: correct. The 1985 审音表 gives «往 wǎng（统读）». wàng in 往前/往左 is an old reading that is no longer standard.
3. **一直 `yì zhí`**: correct. 一 becomes yì before a 2nd tone. In `r-restroom`, 一直 is a whole-word token carrying `yì zhí`, so the spec's "avoid 一" caution for readings does not apply.
4. **往左走 sandhi note**: correct in substance (2-2-3 in normal speech). See suggestion 9 for wording.
5. **车 alone**: no `say`. jū is limited to xiangqi and classical use. Every mainstream zh-CN voice reads 车 alone as chē. There is also no common single-reading homophone (砗 is too rare to rely on). Include it in the listening check. The same applies to 往 alone: if any voice says wàng, use `say: '网'` (wǎng, single reading).
6. **太近了！ (`r-hotel`)**: acceptable. 太…了 works as an exclamation of surprise here, and the stage direction makes it clear. 这么近！ or 就在这儿！ would be more idiomatic once those words are taught. Keep it.
7. **你打车去。 (`r-airport`)**: acceptable. Between friends, with advice intonation, it reads as a suggestion. 你打车去吧 would be softer but 吧 is not taught. «Coge un taxi» / "Take a taxi" match.
8. **走！ = "let's go!"**: natural and very common in speech (走！/ 走，我们去…).
9. **打车太贵了！**: natural. A verb phrase as subject is normal here.
10. **早上五点有地铁吗？**: natural. It is also realistic: most Beijing and Shanghai lines start between about 5:00 and 6:00, and the airport lines start later.
11. **Notes**: all true or framed as aids. 左 = hand + 工: true (𠂇 + 工); the "holding the tool" picture is framed with «Piensa». 右 = hand + 口: true; see suggestion 8. 坐 = two 人 on 土: the standard analysis of the 古文 form. 走 with a foot at the bottom: true (止). 车 as a cart from above: true, for the ancient form. 酒店 as a tavern: true (CC-CEDICT still lists "wine shop; pub"). 火车 after steam engines: true. 地铁 as "iron under the ground": acceptable gloss; see suggestion 14. 远/近/这 sharing 辶: true. 往/行 sharing 彳: true. 哪 = 口 + 那: true structurally (那 is the phonetic). The only factual soft spot is the taxi sign (finding 6).
12. **Meanings**: 在 «estar (en un sitio)» / "to be at, in": good. 坐: reorder (finding 2). 一直: fix the English (finding 1); the "always" sense goes in the note (suggestion 7).

### Cast consistency

There is no new contradiction. What the texts establish: Lucía is Spanish with a Chinese mother, and she met Wang in a tea house in Madrid (`r-new-friend`). Wang is Chinese. From u5 on, Lucía and Wang are classmates in Beijing (`r-hungry`: «Es mediodía en Pekín… salen de clase»; `r-busy`: «un compañero de clase»). Ana and Li are neighbors, and Li reads in the park (`r-stairs`, `r-no-watch`). u7 fits this. Lucía takes a weekend trip to Shanghai (`r-hotel`). Ana and Li walk in a park (`r-restroom`). Lucía, based in China, flies home to Spain, and Wang has a car locally (`r-airport`). Note for the architect: no text says Wang *lives* in Madrid. If that is intended as canon, the conflict is already in u5 and u6, not in u7. A one-paragraph cast sheet in `factory/specs/` would prevent drift.

### Count and verdict

Checked 36 items, 24 notes, 3 tips with 9 examples, and 3 readings with 23 lines and 8 questions. No character, pinyin or tone errors. Fixes 1–5 are required. Finding 6 should be softened or verified. Suggestions 7–15 are optional. A listening check on the target voices (哪儿/那儿/这儿, 车, 往) is advised before release. I could not do it from here.

**Verdict: changes required** (findings 1–5). Once they are applied, I will re-check only the changed lines.
