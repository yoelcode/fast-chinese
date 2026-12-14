# WO-008 · Write unit 5 "Eating and drinking"

| | |
| --- | --- |
| **Status** | review |
| **Owner** | `lesson-author` |
| **May edit** | `src/content/units/u5-food.ts` only (already registered; remove `comingSoon` and fill `lessons` when done) |
| **Gates** | G1, G2 (`linguist-reviewer`, separate run), G4 |

## Brief

**l-food** · glyph `饭` · "La comida / Food" · unlocks `h-chopsticks`

| Hanzi | Pinyin | Meaning |
| --- | --- | --- |
| 饭 | fàn | comida; arroz cocido / meal; cooked rice |
| 米饭 | mǐ fàn | arroz (cocido) / rice |
| 面条 | miàn tiáo | fideos / noodles |
| 菜 | cài | plato; verdura / dish; vegetables |
| 肉 | ròu | carne / meat |
| 饺子 | jiǎo zi | empanadillas chinas / dumplings |
| 好吃 | hǎo chī | rico, sabroso / tasty |
| 饿 | è | tener hambre / hungry |

Idea: 吃饭 "eat rice" means *to have a meal*; 好 + verb = "good to …" (好吃, and 好喝 by analogy).
Sentences: 我很饿。 / 饺子很好吃。 / 我不吃肉。

**l-ordering** · glyph `来` · "Pedir en el restaurante / Ordering" · unlocks `h-noodles`

| Hanzi | Pinyin | Meaning |
| --- | --- | --- |
| 服务员 | fú wù yuán | camarero / waiter |
| 菜单 | cài dān | carta, menú / menu |
| 来 | lái | venir; «póngame» al pedir / to come; "I'll have" when ordering |
| 一个 | yí ge | un, uno / one, a |
| 两 | liǎng | dos (de algo) / two (of something) |
| 杯 | bēi | vaso, taza (clasificador) / cup, glass (measure word) |
| 碗 | wǎn | cuenco (clasificador) / bowl (measure word) |
| 啤酒 | pí jiǔ | cerveza / beer |

Idea: **number + measure word + noun** (一杯茶, 两碗米饭), and 两 not 二 before a measure word. Spanish anchor: «un vaso de», «dos platos de».
Sentences: 服务员，菜单！ / 来一碗面条。 / 来两杯啤酒。

**l-paying** · glyph `块` · "Pagar / Paying" · unlocks `h-paper-money`

| Hanzi | Pinyin | Meaning |
| --- | --- | --- |
| 块 | kuài | yuan (hablado) / yuan (spoken) |
| 一共 | yí gòng | en total / in total |
| 买单 | mǎi dān | la cuenta / the bill, check please |
| 太 | tài | demasiado / too |
| 贵 | guì | caro / expensive |
| 便宜 | pián yi | barato / cheap |
| 现金 | xiàn jīn | efectivo / cash |
| 微信 | Wēi xìn | WeChat (pago con el móvil) / WeChat (mobile pay) |
| 了 | le | (partícula en 太…了) / (particle in 太…了) |

Idea: **太…了 = "too …"** as a fixed frame (teach 了 only inside this frame here). Practical tip: in China almost everything is paid by phone (微信, 支付宝); say it in a tip, but only teach 微信.
Sentences: 一共多少钱？ / 太贵了！ / 服务员，买单！ / 我没有现金。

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

`src/content/units/u5-food.ts` is filled in: 3 lessons, 24 words, 12 sentences, 3 graded readings. `comingSoon` is removed and `unit.lessons` is `['l-food', 'l-ordering', 'l-paying']`.

**l-food** (`饭`, unlocks `h-chopsticks`, writes 米 肉 饭)
- Words: 饭 `fan`, 米饭 `mifan`, 面条 `miantiao`, 菜 `cai`, 肉 `rou`, 饺子 `jiaozi`, 好吃 `haochi`, 饿 `e-hungry`
- Sentences: 我很饿。 / 饺子很好吃。 / 我不吃肉。 / 我们去吃饭。 (added, reuses 我们, 去, 吃)
- Tip: 吃饭 = "eat rice" = have a meal; 好 + verb (好吃 / 好喝).

**l-ordering** (`来`, unlocks `h-noodles`, writes 来 杯, 3 tone drills)
- Words: 服务员 `fuwuyuan`, 菜单 `caidan`, 来 `lai`, 一个 `yige`, 两 `liang`, 杯 `bei-cup`, 碗 `wan-bowl`, 啤酒 `pijiu`
- Sentences: 服务员，菜单！ / 来一碗面条。 / 来两杯啤酒。 / 我要两碗米饭。 (added, reuses 要)
- Tip: number + measure word + noun («un vaso de…»), 个 as the default, 两 not 二.

**l-paying** (`块`, unlocks `h-paper-money`, writes 太 块)
- Words: 块 `kuai-yuan`, 一共 `yigong`, 买单 `maidan`, 太 `tai`, 贵 `gui`, 现金 `xianjin`, 微信 `weixin`, 了 `le`
- Sentences: 一共多少钱？ / 太贵了！ / 服务员，买单！ / 我没有现金。
- Tips: (1) the 太…了 frame, including 太好了 as praise; (2) paying by phone in China (微信 taught, 支付宝 only mentioned in the text).

**Readings**
- `r-hungry` (after l-food), 8 lines: Lucía is hungry, finds out the jiaozi have meat in them, and Wang points her to a vegetable dish.
- `r-restaurant` (after l-ordering), 9 lines: ordering by pointing (来一个这个), noodles and tea for Wang, and two beers for Lucía.
- `r-bill` (after l-paying), 8 lines: a 99-yuan bill, 太贵了, no cash, so she pays with WeChat.
- Prices only use numbers that are already items (九十九). 一 appears only inside the word items 一个 and 一共, so readings never show 一 with the wrong tone.

**Ids** are new and were grepped across `src/content`. Ids that could clash with later homophones carry a suffix: `e-hungry`, `bei-cup`, `wan-bowl`, `kuai-yuan`.

### Deviations from the brief

1. **便宜 (pián yi) was dropped from l-paying.** The brief listed 9 words plus 4 sentences. That is 13 items, over the gate's limit of 12, and 9 words breaks the shared 4–8 word rule. I kept all four required sentences and cut the only word no sentence used. It fits better in a later lesson on bargaining or shopping, which would also give 便's two readings (biàn / pián) proper attention.
2. Meanings for 饭 and 米饭 were split so they don't repeat each other (content spec): 饭 = «comida» / "meal, food", 米饭 = «arroz (cocido)» / "(cooked) rice".
3. 饺子 meaning in Spanish is «jiaozi (empanadillas)», not «empanadillas chinas», so the button stays short and the readings can call them jiaozi.

### Tests

- `npx tsc --noEmit`: passes.
- `npx vitest run src/content`: 203 passed, 9 failed. For this unit, the only failures are the expected `historyIds.has(lesson.unlocks)` check (content.test.ts:81) for `l-food`, `l-ordering` and `l-paying`, because `h-chopsticks`, `h-noodles` and `h-paper-money` are not in `history.ts` yet (WO-006). The same check fails for l-help, l-yes-no, l-today, l-clock and l-dates (other orders). Also out of scope: `r-birthday` (u6) uses 星期六, which is not a taught word.

### For the linguist reviewer (unsure points)

1. **一 tone changes**: `一个` is written `yí ge`, `一共` `yí gòng`, sentence `来一碗面条` `lái yì wǎn miàn tiáo`, and tip examples `一杯茶` `yì bēi chá` and `一个人` `yí ge rén`. Please confirm. The `一个` note says 一 rises "because 个 is gè": true underlyingly, but 个 is neutral in 一个. Is the wording acceptable?
2. **服务员，菜单！** (brief's sentence): terse. Natural enough at a busy Chinese restaurant, or should it be 服务员，有菜单吗？ (which I used in `r-restaurant` instead)?
3. **来一个这个** in `r-restaurant`: I believe pointing at a menu and saying this is natural. Please confirm.
4. **饺子有肉吗？** in `r-hungry`: would a native speaker say 饺子里有肉吗？ Is the version without 里 acceptable in speech?
5. **这个有菜，没有肉。** in `r-hungry`: is 菜 natural for "vegetables" here, or would a speaker say 有青菜 / 是素的?
6. **两杯！谢谢！** / **我要两碗米饭。**: two 3rd tones (两碗 liǎng wǎn, 米饭 after 碗) are written with dictionary tones per the spec; this needs no action, just confirming.
7. **Notes that are memory aids, phrased as "piensa en / think of"**: 肉 as a steak with streaks of fat, 太 as 大 plus a dot, 杯 as a wooden cup (木), 碗 as a stone bowl (石), 饿 as 饣 + 我 "feed me". Please flag any that read as claimed etymology.
8. **Factual notes to check**: 啤 was coined to imitate the sound of "beer"; 贝 = cowrie shells used as money in ancient China; 块 literally "chunk" as the spoken yuan; 饺子 as a northern dish eaten at New Year; 面 also means "face"; 米 = raw grain vs 米饭 = cooked rice; 买单 glossed as 买 (buy) + 单 (slip). I did not claim an etymology, since the word is thought to come from Cantonese 埋单.
9. **Pay-by-phone tip**: "visitors can link a foreign card to these apps today" (true since 2023 to my knowledge). Please confirm it is still accurate.
10. **微信 pinyin** is capitalised `Wēi xìn` as a proper noun. **了** is `le` (neutral). **便宜** is not taught, see deviation 1.
11. **Meaning wording**: 来 = «venir; póngame» / "to come; I'll have"; 买单 = «la cuenta» / "the check" (it is really "to pay the bill"); 块 = «yuan (hablado)». Are these OK as button labels?
12. **Spanish 块 anchor** «como decir "pavos" en vez de euros»: colloquial Spain Spanish, intended.


## Language review

Reviewer: `linguist-reviewer` (separate run). I reviewed the content myself first and only then read the author's "Result" section. Allowed vocabulary is the nine shipped lessons (l-tones … l-shopping) plus unit 5. Sources: Wiktionary entries 買單 and 太 (checked during this review), plus the standard dictionary readings (Xiandai Hanyu Cidian conventions) for every syllable.

**Scope checked:** 36 items (24 words, 12 sentences) with all 24 word notes; 4 tips and their 9 examples; 3 readings (25 lines, 8 questions, intros, titles, stage directions); unit, lesson and reading titles. Every CJK character is checked at the code-point level. All are standard simplified forms in the main CJK block, with no traditional, Japanese or radical-block variants (饣 is U+9963). Every pinyin syllable and tone is correct, including the neutral tones in 饺子, 一个, 了 and 多少, the written yí in 一个 / 一共 and the yì in 来一碗面条 / 一杯茶. Every reading token resolves to a word taught by `after`, and no unit 5 word's hanzi is redefined in another unit.

### Findings

1. **yige** (and l-ordering as a whole) · should-fix · certain. The lesson explains only 一 → yí. The same lesson also shows yì: the sentence `来一碗面条` (lái **yì** wǎn) and the tip example `一杯茶` (**yì** bēi chá). No shipped lesson explains yì. The learner has met 一 only as yī (n1) and yí (this note), so yì looks like a typo. Replace the note with:
   - es: `个 es el clasificador comodín: vale para casi todo. 一 cambia de tono: yí delante de un cuarto tono (一个: 个 es gè); delante de los demás tonos, yì (一杯 yì bēi, 一碗 yì wǎn).`
   - en: `个 is the all-purpose measure word: it fits almost anything. 一 changes tone: yí before a fourth tone (一个: 个 is gè), and yì before any other tone (一杯 yì bēi, 一碗 yì wǎn).`
2. **yige** meaning · should-fix · certain. `un, uno` / `one, a` almost duplicates n1 `uno` / `one`. `clashes()` in `src/engine/exercises.ts` blocks only exact matches, so 一 and 一个 can appear as each other's wrong options, and each one can defend the other's label. Replace with `{ es: 'un, una (de algo)', en: 'a, one (of something)' }`. This mirrors 二 / 两 `dos` / `dos (de algo)`.
3. **tai** meaning (en) · should-fix · certain. `too` overlaps 也 `also, too` (u2). Shown 也 with the options "also, too" and "too", a learner can defend both. Replace en with `too (much)`. The es `demasiado` is fine.
4. **maidan** meaning · should-fix · certain. 买单 is a verb, "to pay the bill (in a restaurant)", not the noun "the bill". Wiktionary 買單 gives it as a verb: "to pay the restaurant bill; to pay the check", a phono-semantic match of Cantonese 埋單. The noun gloss invites errors such as *给我买单 meaning "give me the bill". Replace with `{ es: 'pagar la cuenta', en: 'to pay the check' }`. The note can stay. It glosses the characters and does not claim an etymology.
5. **tai** note · should-fix · certain. «Casi siempre va en el marco 太…了» / "Nearly always in the frame 太…了" is false. 不太 ("not very") is one of the commonest uses of 太 (Wiktionary 太, sense 2). Keep the memory aid, which is also supported by the glyph history (太 is 大 differentiated with a dot). Replace the second sentence:
   - es: `… más que grande, demasiado. De momento, úsalo en el marco 太…了.`
   - en: `… bigger than big, too much. For now, use it in the frame 太…了.`
6. **s-fuwuyuan-caidan** translation (en) · should-fix · certain. "Excuse me, the menu!" is not natural English. Replace with `Excuse me! The menu, please.` The Chinese is fine (see doubt 2). The es `¡Camarero, la carta!` is fine.
7. **r-restaurant**, question 1 · should-fix · likely. "¿Qué bebe Wang? / What does Wang drink?" Lucía orders two beers and Wang is surprised (两杯？). A careful reader could argue that one of the beers is for Wang. Ask about what he orders instead, which only 我喝茶 answers: `{ es: '¿Qué pide Wang para beber?', en: 'What does Wang order to drink?' }`. Options and answer are unchanged.
8. **le** (了) audio · worth a second look · not verified on device. Spoken alone, as in listen exercises, some zh-CN voices read 了 as *liǎo*. I could not test the voices from here. Check it once with the iOS and Android voices in Profile → audio test. If a voice says liǎo, the fix belongs in the engine (for example, speaking 太贵了 for this item), not in the content. In 太贵了 and 太好了, 了 is reliably read as *le*.
9. **Engine observation, not for the author** · certain. `BuildStep.tsx` labels tiles with `pinyinFor(tile)`, so the 一 tile in `来一碗面条` shows **yī** while the sentence pinyin says **yì**. The same applies to 不 tiles before a fourth tone in earlier units. This needs an engine work order (derive tile pinyin from the sentence's own syllables). It does not block this unit.

### Style suggestions (not errors)

- **l-food tip:** «En chino no se "come" sin más: se come arroz» overstates the point, because 吃 takes any object. Suggest es `Para decir «comer» a secas, el chino dice «comer arroz»: 吃饭 es comer en general…`, en `To say just "eat", Chinese says "eat rice": 吃饭 means having a meal…`.
- **cai** note (en): "c = 'ts' in 'cats'" leaves out the aspiration that the Spanish note does mention. Suggest `c = "ts" in "cats", with a puff of air: "tsai".`
- **bei-cup** note: «Para todo lo que se bebe» / "For anything you drink" is broad (bottled beer is counted with 瓶). Suggest «Para bebidas en vaso o taza» / "For drinks served in a cup or glass".
- **r-restaurant** line 1 (es): «¿Tiene la carta?» reads oddly in Spain. «¿Tienen carta?» is the natural question.
- **r-bill** line 4 (en): "That is way too much!" → "That's way too much!" Likewise in the 太…了 tip (en): "that is way too expensive!" → "that's way too expensive!".
- **r-hungry** line 7: see doubt 5.

### Rulings on the author's doubts

1. **一 tone changes:** All five pinyin strings are correct. The «porque 个 es gè» wording is acceptable: the change follows 个's citation tone, even though 个 is light in 一个. What is missing is any explanation of yì; see finding 1.
2. **服务员，菜单！** Terse but natural when calling across a busy restaurant, and parallel to 服务员，买单！. Keep it, and use 有菜单吗？ in the reading as you did. Fix the English (finding 6).
3. **来一个这个:** Natural when pointing at a menu photo (这个来一个 and 来个这个 are also common). Confirmed.
4. **饺子有肉吗？** Acceptable in speech. 饺子里有肉吗？ is more careful, but 里 is not taught. Keep it.
5. **这个有菜，没有肉。** Understandable, and the contrast with 肉 makes 菜 read as "vegetables". A native would more often say 这个是素的 or 这个没有肉. Acceptable with the taught words; keep it, because question 2 depends on 菜.
6. **Third-tone pairs:** Confirmed. Dictionary tones are written as the spec requires; no action.
7. **Memory-aid notes:** All five (肉, 太, 杯, 碗, 饿) are framed as «piensa en» / "think of" and do not read as claimed etymology. 太 = 大 + a dot is in fact the attested glyph origin, and in 饿, 我 is the sound component. No action.
8. **Factual notes:** All true. 啤 is a loan character coined for "beer"; cowrie shells (贝) served as money in Shang/Zhou China; 块 means "lump, chunk" and is the spoken yuan; 饺子 is northern and eaten at New Year; 面 also means "face"; 米 is husked raw grain and 米饭 cooked rice; 买单 is glossed by its characters only, which is fine. Its meaning label needs fixing (finding 4).
9. **Pay-by-phone tip:** Accurate. Since 2023, Alipay and WeChat Pay let visitors link foreign Visa and Mastercard cards, and mainland merchants are required to accept cash. The advice to carry some 现金 stands.
10. **微信 Wēi xìn and 了 le:** Correct; capitalisation follows the spec. The colloquial *wéixìn* is common, but wēi is the standard reading and the TTS default. See finding 8 for the audio of 了. Dropping 便宜 is the right call.
11. **Button labels:** 来 «venir; póngame» / "to come; I'll have" is OK. 块 «yuan (hablado)» / "yuan (spoken)" is OK. 买单 is not OK (finding 4).
12. **«pavos»:** Correct colloquial Spain Spanish for euros. Keep it.

### Verdict

**Pass with fixes.** All characters and tones are correct. Findings 1 to 7 are small text edits to meanings, notes, one translation and one question; apply them before this unit ships. Finding 8 needs one check on a device. Finding 9 is for an engine work order. I will re-check only the changed items.
