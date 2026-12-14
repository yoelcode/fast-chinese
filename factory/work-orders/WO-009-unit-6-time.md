# WO-009 · Write unit 6 "Time"

| | |
| --- | --- |
| **Status** | done |
| **Owner** | `lesson-author` |
| **May edit** | `src/content/units/u6-time.ts` only (already registered; remove `comingSoon` and fill `lessons` when done) |
| **Gates** | G1, G2 (`linguist-reviewer`, separate run), G4 |

## Brief

**l-today** · glyph `今` · "Hoy y mañana / Today and tomorrow" · unlocks `h-zodiac`

| Hanzi | Pinyin | Meaning |
| --- | --- | --- |
| 今天 | jīn tiān | hoy / today |
| 明天 | míng tiān | mañana / tomorrow |
| 昨天 | zuó tiān | ayer / yesterday |
| 现在 | xiàn zài | ahora / now |
| 早上 | zǎo shang | por la mañana / morning |
| 晚上 | wǎn shang | por la noche / evening |
| 忙 | máng | ocupado / busy |

Idea: **time words go before the verb**, never at the end like in Spanish «voy mañana»: 我明天去 / 明天我去. Reuse 明 from l-pictures (日 + 月).
Sentences: 我明天去中国。 / 你现在忙吗？ / 今天我很忙。

**l-clock** · glyph `点` · "¿Qué hora es? / What time is it?" · unlocks `h-su-song`

| Hanzi | Pinyin | Meaning |
| --- | --- | --- |
| 点 | diǎn | en punto, hora / o'clock |
| 分 | fēn | minuto / minute |
| 半 | bàn | y media / half |
| 几 | jǐ | cuántos (pocos) / how many (small number) |
| 两点 | liǎng diǎn | las dos / two o'clock |
| 差 | chà | menos (faltan) / to (the hour), short of |

Idea: **number + 点 + number + 分**, and 半 for half past; 几点 asks the time. Note why 两点 and not 二点. Avoid "one o'clock" (一点): its hanzi collides with 一点 "a little" from l-help.
Sentences: 现在几点？ / 现在三点半。 / 八点十分。

**l-dates** · glyph `号` · "Días y fechas / Days and dates" · unlocks `h-moon-festival`

| Hanzi | Pinyin | Meaning |
| --- | --- | --- |
| 星期 | xīng qī | semana / week |
| 星期一 | xīng qī yī | lunes / Monday |
| 星期天 | xīng qī tiān | domingo / Sunday |
| 号 | hào | día (del mes) / day of the month |
| 年 | nián | año / year |
| 生日 | shēng rì | cumpleaños / birthday |

Idea: **days are numbered** (星期 + 1…6, then 天), months are numbered (一月…十二月, reusing 月), and **dates go from big to small**: 年 → 月 → 号 → 星期, the reverse of Spanish.
Sentences: 今天几号？ / 今天星期五。 / 你生日几月几号？

## Rules shared by WO-001, WO-008, WO-009, WO-010 (written in parallel)

- Read `CLAUDE.md`, `factory/specs/content-spec.md` (including "Graded readings") and `factory/specs/pedagogy.md` first. Model your file on `src/content/units/u4-survival.ts` and `u2-first-words.ts`.
- **Reuse only words from the nine shipped lessons** (units 1–4 as of today: l-tones … l-shopping) plus the words of your own unit. Other units are being written at the same time, so you cannot rely on them.
- **Item ids are global.** Before adding one, grep `src/content` for it. Do not create a word item whose hanzi already exists as a word anywhere (readings look words up by hanzi).
- Each lesson: 4–8 new words, ≤ 12 items, 2–4 sentences, tips in Spanish first (Spanish sounds and grammar as the reference), a `write` list of 2–3 characters, `unlocks` set to the history card id given below.
- One graded reading per lesson in the unit file's `readings` export, 5–9 lines, 2–3 questions.
- The history cards are being written at the same time by `history-writer`. Until it finishes, the gate may fail on "lesson.unlocks exists" / "card unlocked by exactly one lesson" for the ids below. That is expected; everything else must pass.
- Check with `npx tsc --noEmit` and `npx vitest run src/content`. Do not run `npm run build`, `npm run smoke` or `npm run check`: several agents share the checkout and the orchestrator runs those.
- List anything you are unsure about (tone changes, naturalness) under "Result" in this order for the reviewer.

## Result

Written by `lesson-author` in `src/content/units/u6-time.ts` (already registered in `src/content/index.ts`; `comingSoon` removed, `unit.lessons` = `l-today`, `l-clock`, `l-dates`). Vocabulary reused only from the nine shipped lessons plus unit 6's own words. No unit 5 words (两, 块, 一个, …) and no l-help / l-yes-no words appear.

### What was added

**l-today** · glyph 今 · unlocks `h-zodiac` · write 今 天 明 · no tone drills (忙 is the only single-syllable word)
- Words: `jintian` 今天, `mingtian` 明天, `zuotian` 昨天, `xianzai` 现在, `zaoshang` 早上, `wanshang` 晚上, `mang` 忙
- Sentences: `s-wo-mingtian-qu-zhongguo` 我明天去中国。, `s-ni-xianzai-mang-ma` 你现在忙吗？, `s-jintian-wo-hen-mang` 今天我很忙。, `s-wo-wanshang-bu-he-cha` 我晚上不喝茶。 (an extra one so 晚上 gets a sentence)
- Tip: "El cuándo va delante / When comes first" (time word before the verb, never at the end; the time word, not the verb, says when).

**l-clock** · glyph 点 · unlocks `h-su-song` · write 点 分 半 · 3 tone drills
- Words: `dian` 点, `fen` 分, `ban` 半, `ji` 几, `liangdian` 两点, `cha-short` 差
- Sentences: `s-xianzai-ji-dian` 现在几点？, `s-xianzai-san-dian-ban` 现在三点半。, `s-ba-dian-shi-fen` 八点十分。, `s-cha-wu-fen-ba-dian` 差五分八点。 (an extra one so 差 gets a sentence)
- Tip: "La hora por piezas / Telling time in blocks" (number + 点 + number + 分, 半 after, 几 where the number goes, no verb needed). Examples: 两点, 十二点, 九点半. 两 vs 二 is explained in the 两点 note. 一点 "one o'clock" is avoided as the brief asks.

**l-dates** · glyph 号 · unlocks `h-moon-festival` · write 年 号 生 · 2 tone drills
- Words: `xingqi` 星期, `xingqiyi` 星期一, `xingqitian` 星期天, `hao-date` 号, `nian` 年, `shengri` 生日
- Sentences: `s-jintian-ji-hao` 今天几号？, `s-jintian-xingqi-wu` 今天星期五。, `s-ni-shengri-ji-yue-ji-hao` 你生日几月几号？, `s-mingtian-shi-wo-shengri` 明天是我生日！ (an extra one)
- Tip: "De grande a pequeño / From big to small" (months and weekdays are numbered; 年 → 月 → 号 → 星期). Examples: 一月, 星期六, 五月五号星期一.

**Readings** (exported from the unit file, one per lesson):
- `r-busy` (after l-today), "¿Estás liado? / Busy?": Lucía tries to find a time to meet Wang. He is busy now and in the evening, and tomorrow morning he is going to China. The twist is that she is going too. 7 lines, 3 questions.
- `r-no-watch` (after l-clock), "Sin reloj / No watch": Ana tells Li it is 两点, so he relaxes because his tea is at three. Then she looks again: it is 差五分三点. 6 lines, 2 questions.
- `r-birthday` (after l-dates), "Un cumpleaños olvidado / A forgotten birthday": Wang, swamped with exams, gives his birthday (五月十号), asks today's date and realises it is today. 8 lines, 3 questions (one asks for the weekday, which is stated as 星期六).

### Checks

- `npx tsc --noEmit`: clean.
- `npx vitest run src/content`: 204 passed, 8 failed. All 8 failures are the same assertion (`content.test.ts:81`, the history card named by `lesson.unlocks` must exist). They hit l-today, l-clock and l-dates because `h-zodiac`, `h-su-song` and `h-moon-festival` are not in `history.ts` yet (WO-006). l-help, l-yes-no, l-food, l-ordering and l-paying fail the same way for their own cards; those files are outside this order. Everything else passes, including sentence vocabulary, stroke data and reading tokens.

### For the linguist reviewer: points I am unsure about

1. **差五分八点** (sentence `s-cha-wu-fen-ba-dian`, reading `r-no-watch` 差五分三点): I chose the 差 + minutes + hour order. 八点差五分 also exists. Is 差五分八点 the more natural one for Mainland speech? Would 七点五十五 be more common in practice?
2. **Neutral tones**: 早上 `zǎo shang` and 晚上 `wǎn shang` (brief gives a neutral 上). Please confirm that TTS reading the hanzi does not produce a full shàng that clashes with the pinyin.
3. **Third-tone sandhi left in dictionary tones**, as the spec says: 几点 `jǐ diǎn`, 两点 `liǎng diǎn`, 你生日 `nǐ shēng…`. Please confirm.
4. **一 in 星期一 and 一月** is written `yī` (ordinal, no tone change). Please confirm.
5. **Polyphonic single characters taught alone**, where TTS may pick the wrong reading: 差 (chà / chā / chāi), 几 (jǐ / jī), 分 (fēn / fèn), 号 (hào / háo). Please check the audio for each.
6. **Omitted 的**: 你生日几月几号 (from the brief), 明天是我生日！ and 今天是我生日！ (reading). I believe dropping 的 is normal in speech. Please confirm.
7. **Suggestions without 吧**: 我们去喝茶！ in `r-birthday` is meant as "Let's go for tea!". Is it acceptable without 吧, or does it sound like a flat statement?
8. **我三点去喝茶** (`r-no-watch`): meant as "I'm going for tea at three". Is it natural?
9. **Notes that are memory aids or etymology claims**, which need fact-checking:
   - 忙 = 忄 + 亡 "lose your heart/mind": phrased as a memory trick, since 亡 is really the phonetic.
   - 分 = 刀 knife splitting 八: stated as fact.
   - 年 = a person carrying grain on the oracle bones: stated as fact.
   - 星期 tied to the seven heavenly bodies, like lunes/Luna and martes/Marte: stated as fact.
   - 点 "point three on the clock face": phrased as "piensa en".
   - 早 "sun 日 on top, just risen": structure true, picture is a memory aid.
   - 现 glossed as "present": its core sense is "to appear". Is that OK?
10. **Meanings**:
    - 几 "cuántos (pocos) / how many (few)".
    - 差 "menos (faltan) / to (the hour)": this is narrow. Its commonest sense is "poor, bad / to lack".
    - 晚上 "por la noche / evening": Spanish «noche» vs English "evening".
    - 号 "día (del mes) / day of the month".
    - Are these acceptable as button labels?
11. **Spanish register**: I used «liado» for 忙 in sentences and readings (Spain, colloquial). The meaning button shows «ocupado, liado».
12. **Sentence translations**: 今天几号？ is rendered «¿A cuántos estamos hoy?». That is idiomatic in Spain but may be opaque to some learners. «¿Qué día es hoy?» would be ambiguous with the weekday.

## Language review

Reviewer: `linguist-reviewer` (independent of the author). I did my own pass first and only then read the author's doubts above. Sources: CC-CEDICT/MDBG readings (早上 zao3 shang5, 晚上 wan3 shang5, 星期 xing1 qi1, 差 cha4/cha1/chai1/ci1, 几 ji3/ji1, 分 fen1/fen4, 号 hao4/hao2), Wiktionary 年 (glyph origin), cjvlang.com "'Xingqi' as a Modern Coinage" (origin of 星期), *Shuowen* for 分 (从八从刀) and 晚 (从日免声). I could not listen to TTS output, so the audio findings are risk calls, not observations.

Scope checked: 31 items (19 words + 12 sentences), 19 word notes, 3 tips with 8 examples, 3 readings (21 lines, 8 questions with 24 options). Every hanzi is the correct simplified form. Every pinyin syllable, tone mark and neutral tone is correct. I found no wrong tone anywhere. Vocabulary check: no unit 5, l-help or l-yes-no word appears in any sentence or reading line. 两 occurs only inside the unit-6 word 两点 and in a note.

### Findings

1. **`r-busy`, lines 6–7 (Wang: 明天早上我去中国！)**: should-fix, certain. Wang is established as Chinese (`r-tea-house`: 是，我是中国人, in Madrid). A Chinese person going home says 回中国, never 去中国, and a native reader stops at this line. 回 is not taught, so change the destination instead. 美国 is from l-countries.
   - Line 6: `line(WANG, '明天 早上 我 去 美国 ！', '¡Mañana por la mañana me voy a Estados Unidos!', "Tomorrow morning I'm going to the US!")`
   - Line 7: `line(LUCIA, '我 也 去 美国 ！', '(Se echa a reír.) ¡Yo también me voy a Estados Unidos!', "(She bursts out laughing.) I'm going to the US too!")`
   - Q1 option 0: `{ es: 'Se va a Estados Unidos', en: 'Going to the US' }`
   - Q3 options: `{ es: 'Lucía también va a Estados Unidos', en: 'Lucía is going to the US too' }`, `{ es: 'Lucía es china', en: 'Lucía is Chinese' }` (unchanged), `{ es: 'Wang no va a Estados Unidos', en: "Wang isn't going to the US" }`
   - The lesson sentence `s-wo-mingtian-qu-zhongguo` is fine as it is, because its speaker is the learner.
2. **`xingqi` note**: should-fix, certain. The note presents a disputed etymology as fact. The *Xiandai Hanyu Cidian* links 星期 to the seven luminaries (七曜), but the "week" sense is first attested in 1889. Before that, 星期 meant the Qixi meeting of the Herd Boy and the Weaver Girl, and the link to 七曜 is unproven (cjvlang). The facts about the planetary week and lunes/martes are true. Only the implied "that is why it is called 星期" is not. Reframe it as a memory aid:
   - es: `星 es «estrella». Para recordarlo, piensa en los siete astros que dan nombre a los días en español: lunes (Luna), martes (Marte)…`
   - en: `星 means "star". To remember it, think of the seven heavenly bodies behind the English day names: Sunday (Sun), Monday (Moon)…`
3. **`cha-short` 差, audio**: should-fix, worth a second look. 差 has four readings: chà (short of, bad), chā (difference: 差别, 差距), chāi (出差) and cī (参差). Inside a sentence (差五分八点) TTS is very likely to say chà. Spoken alone on the teaching card, a listening option or a tone drill, an engine may say chā. That would contradict the pinyin and teach the wrong tone. The other single characters carry low risk: 几 (jǐ is the default; jī only appears in 茶几/几乎), 分 (fēn is the default), 号 (hào is the default). This matters most in l-clock's tone drills. `toneDrills: 3` draws from the single-syllable words 点, 分, 半, 几 and 差 (`src/engine/exercises.ts`), so 差 is drilled in most sessions. If the voice says chā, the answer key (4th tone) contradicts what the learner hears.
   - Mitigation, step 1 (no code): listen to 差 alone on the three target voices (iOS zh-CN, Android Google TTS, desktop Chrome) before release.
   - Mitigation, step 2 (if any voice says chā): open an engine work order for `frontend-engineer` to add an optional `speak?: string` to `Item`, read only by `src/engine/speech.ts`. It would hold a homophone that has a single reading: 差 → `岔` (chà). That keeps `hanzi` honest and leaves ids untouched. The same field can later serve 行, 还, 长, 得 and 了. I am not proposing a content workaround (for example changing the hanzi to 差五分), because it would break the "one word, one item" lookup.
4. **`ban` note (es)**: should-fix, likely. «Va detrás, como en español» is stated without limits. Outside clock time, 半 goes *before* the measure word (半杯, 半个), so the learner who reads the meaning «mitad» overgeneralizes. The English note already says "after the hour". Replace the first sentence with: `En la hora va detrás, como en español: 三点半 = «tres y media».` and keep the rest.

### Style suggestions (not errors)

5. **`r-no-watch`, line 3**: 很好 as a reaction sounds like a teacher grading an answer. A native speaker says 好. Replace it with `line(LI, '两点 ？ 好 。 我 三 点 去 喝 茶 。', '¿Las dos? Vale. A las tres me voy a tomar un té.', "Two? OK. I'm going for tea at three.")`.
6. **`r-busy`, line 3**: 你晚上忙吗？ can also be read as the habitual "are you busy in the evenings?". `你 今天 晚上 忙 吗 ？` pins it to tonight and reuses 今天. Keep the translations.
7. **`nian` note**: the oracle-bone glyph does look like 禾 over 人, but Wiktionary analyses 人 as phonetic, not as "a person". Describe the shape instead of asserting what it meant: es `En los huesos oraculares parece una persona bajo una espiga de grano: una cosecha, un año.`, en `On the oracle bones it looks like a person under a stalk of grain: one harvest, one year.`
8. **`ji` note**: it says "small numbers", but 几号 can be 31. Add: es `…Para la hora y la fecha, siempre 几: 几点, 几号.`, en `…For the time and the date it is always 几: 几点, 几号.`
9. **`fen` meaning**: 分 is the minute *on the clock*. For a duration of minutes, Chinese uses 分钟, so learners will say 五分 for "five minutes". This can wait until 分钟 is taught. Then add to the note: «para duraciones, 分钟».
10. **`zuotian` note (en)**: "dzwaw" invites an "aw" that many American speakers pronounce as [ɑ]. "dzwoh" is closer to zuó.
11. **`liangdian` note**: «nunca 二点» is true for clock time. 二点五 (2.5) is a different thing, so there is no need to change anything now. Bear it in mind when decimals are taught.
12. **`cha-short` meaning**: «menos (faltan)» / "to (the hour)" is fine for this lesson. When 差 "bad" is taught later, consider «faltar; menos (hora)» / "short of; to (the hour)", so the button does not need a rename.

### Rulings on the author's doubts

1. **差五分八点**: natural and standard in the Mainland. 八点差五分 is also common, and in everyday speech 七点五十五 is probably the most frequent. Keep 差五分八点. It is the form learners will see in materials, and it is what 差 is for.
2. **Neutral 上 in 早上 / 晚上**: the pinyin `zǎo shang` and `wǎn shang` is correct (CC-CEDICT, 现汉 zǎo·shang, wǎn·shang). Both words are lexicalized in Mandarin TTS lexicons, so a full shàng is unlikely. I could not test playback (see the scope note).
3. **Third-tone sandhi**: correct per spec. 几点, 两点 and 九点 keep their dictionary tones. 你生日 (3+1) involves no sandhi.
4. **一 in 星期一 and 一月**: correct. As an ordinal or in dates, 一 stays yī.
5. **Polyphonic singles**: 差 is the real risk; see finding 3. 几, 分 and 号 are low risk; no action beyond the listening check.
6. **Omitted 的**: confirmed natural. 你生日几月几号, 明天是我生日 and 今天是我生日 are all normal speech with kin or personal nouns.
7. **我们去喝茶！ without 吧**: acceptable. With exclamatory intonation it reads as a proposal, and the translation «¡Vamos a tomar un té!» matches. 吧 would be more natural but is not taught.
8. **我三点去喝茶**: natural.
9. **Notes**: 忙 is fine (framed as a trick). 分 is fine (*Shuowen* 从八从刀, a true fact). 年 should be softened (suggestion 7). 星期 must be reframed (finding 2). 点 is fine (framed with «piensa en»). 早 is fine: *Shuowen* gives the sun above, and "just risen" works as a picture. 现 as «presente»/"present" is fine: "current, on hand" is a real and very common sense (现在, 现金, 现代).
10. **Meanings**: all four are acceptable as button labels. 晚上 «por la noche» / "evening" is acceptable, because 晚上 covers both the evening and the night. See suggestion 12 for 差.
11. **«liado»**: good. It is natural Spain register, and the button carries «ocupado» as well.
12. **«¿A cuántos estamos hoy?»**: keep it. It is idiomatic in Spain and unambiguous. «¿Qué fecha es hoy?» would be an acceptable plainer alternative.

### Verdict

**Pass with fixes.** The hanzi, pinyin, tones and sentence grammar are all correct. Before shipping, fix findings 1, 2 and 4, and do the listening check in finding 3 (with the `speak` work order if any target voice says chā). Suggestions 5–12 are optional. I will re-check only the changed items.

## Re-check

`linguist-reviewer`, 2026-12-14. I re-checked only the items changed after the reviews in WO-006, WO-008, WO-009 and WO-010, reading the current files (the changes are now in commit 5cda09d). `npx vitest run src/content` passes (212 tests). Sources: Wiktionary 岔 (Mandarin chà only, plus erhua chàr), CC-CEDICT 岔 cha4, and the Spanish day-name etymologies (sábado from Hebrew *shabbat*, domingo from Latin *dies Dominicus*).

### 1. `u6-time.ts`

- **r-busy** (美国 lines 6–7, Q1 and Q3 options, line 3 `你 今天 晚上 忙 吗 ？`): OK. 美国 is taught in u2 (`meiguo`). Q2 «esta noche» / "this evening" now matches line 3.
- **r-no-watch line 3** (`两点 ？ 好 。 …`): OK.
- **xingqi**: **fix, certain.** The Spanish says «los siete astros que dan nombre a los días en español», but only five Spanish days come from heavenly bodies. Sábado comes from *shabbat* and domingo from *dies Dominicus*. This wording was mine (WO-009 finding 2), so the error is mine. The English is fine: Sunday, Monday and Saturday are planetary names, and Tuesday to Friday are the Germanic equivalents of Mars, Mercury, Jupiter and Venus. Replace es with: `星 es «estrella». Para recordarlo, piensa en los astros que dan nombre a cinco días de la semana: lunes (Luna), martes (Marte), miércoles (Mercurio)…`
- **ban**: OK.
- **nian**: OK.
- **ji**: OK. Optional: the Spanish now says the hour twice («como la hora» … «Para la hora y la fecha»). You could cut the first one: `Pregunta por números pequeños: 几点？ = ¿qué hora? …`
- **zuotian** (en "dzwoh"): OK.
- **cha-short `say: '岔'`**: OK, and a sound choice. 岔 has a single Mandarin reading, chà (Wiktionary, CC-CEDICT), so it is an exact homophone of 差 chà with no second reading for the engine to choose. It is also common enough (岔路, 打岔) that every zh-CN voice has it in its lexicon. `spokenForm()` in `src/content/index.ts` matches only the exact string `差`, so these all say 岔 when the word plays alone: the teaching card, listen options, tone drills and a tapped reading token. Sentences (`差五分八点`, r-no-watch) still send the real text, where chà comes from context. Engine note, not blocking: `sayIndex` is keyed by hanzi, not by item id. If a future item ever uses 差 with another reading (chā, as in 差别, if taught alone), the two will collide. Add a test or a comment when that happens. A listening check on the target voices before release is still worthwhile, but the risk is now low.

### 2. `u4-survival.ts`

- **xing** note: OK. 行 itself still has no `say`. If the WO-010 finding 5 listening check finds a voice that says háng, `say: '形'` (xíng, single reading) is the matching fix.
- **meiwenti** note: OK.
- **l-help tip** (会, «como con casi todos los verbos (有 es la excepción)» / "as with almost every verb (有 is the exception)"): OK, and accurate at this level.
- **l-yes-no tips** («no tiene una palabra única para «sí»»; the "English uses 'know' for…" body): OK.

### 3. `u2-first-words.ts`

- **meiguanxi** en "it's OK, never mind": OK. It no longer overlaps with 没问题 "no problem", and it is distinct from 行 "OK, that works".

### 4. `history.ts`

- **h-paper-money**: 交子 (jiāozi) in both languages: OK. Paragraph 3: OK.
- **h-su-song**: paragraph 2 («desmontó la torre» / "dismantled the tower"): OK. 12 meters: OK. Paragraph 3 («las tres» … 三点 o 三点钟): OK.
- **h-pinyin**: paragraph 3 es (Pekín/RAE) and en (English-language newspapers): OK. "first grade": OK. Keyword en "joining sounds": OK.
- **h-zodiac**: paragraph 3 (你属什么？ … 我属马) in both languages: OK. "January 1": OK.
- **h-chopsticks**: 箸 (zhù) «se pronuncia igual que 住», and «el radical del bambú (⺮)»: OK. ⺮ is the correct form (U+2EAE, CJK Radicals Supplement). Two optional points. First, the English still says "sounds like 住" and "the bamboo sign was added on top". For parity, use "which is pronounced exactly like 住" and "the bamboo radical (⺮) was added on top". Second, «la misma zona de los huesos oraculares» would read better as «la misma zona que los huesos oraculares».
- **h-noodles**: "an unusual find", meters: OK.
- **h-moon-festival**: es «La luna llena más famosa es la del 15 del octavo mes»: OK. Optional: the English still says "The most famous night is the 15th…". For parity, use "The most famous full moon is on the 15th of the eighth month".
- **h-han**: paragraph 2 word order: OK.
- **h-silk**: "traveled": OK.

### Count and verdict

Re-checked 13 changed items and 10 history cards: 8 items in u6 (r-busy, r-no-watch, the 5 notes and the `say` override), 4 in u4, 1 in u2, and every changed string in the 10 history cards (15 strings). There are no character, pinyin or tone errors in any of them. One fix is required: the **xingqi** Spanish note. Three suggestions are optional (ji wording, plus en parity in h-chopsticks and h-moon-festival). I could not listen to TTS output from here.

**Verdict: changes required** (xingqi es only). Once that one line is fixed, the unit passes, and I will re-check only that line.
