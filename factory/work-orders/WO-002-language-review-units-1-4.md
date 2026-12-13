# WO-002 · Independent language review of units 1–4

| | |
| --- | --- |
| **Status** | review |
| **Owner** | `linguist-reviewer` |
| **Depends on** | nothing |
| **May edit** | nothing (report only, appended below) |
| **Gates** | G2 |

## Goal

The Chinese in version 0.1 was written and checked by a single agent. Gate G2 requires a second, independent read before real learners use it. This order is that read.

## Brief

Review every item, tip example and history keyword in:

- `src/content/units/u1-sounds.ts`
- `src/content/units/u2-first-words.ts`
- `src/content/units/u3-numbers-characters.ts`
- `src/content/units/u4-survival.ts`
- `src/content/history.ts` (keywords, and any Chinese quoted in the text)

Follow the checklist in `factory/specs/content-spec.md`. Points the author flagged as worth a careful look:

1. **Neutral tones**: 爸爸 bà ba, 妈妈 mā ma, 谢谢 xiè xie, 不客气 bú kè qi, 对不起 duì bu qǐ, 没关系 méi guān xi, 我们 wǒ men, 这个 zhè ge, 那个 nà ge, 多少 duō shao.
2. **Tone changes as written**: 不客气 and 不是 with bú.
3. **Pronunciation advice** in the `l-sounds` tips and notes, for Spanish speakers and separately for English speakers. In particular the descriptions of x, q, j, the lone e, and ü.
4. **Mnemonics presented as fact**: 好 = 女 + 子, 中 "an arrow through a target", 八 sounding like 发, 九 sounding like 久, 多少 = many + few, 钱 with the metal radical, the pictograph origins in `l-pictures`.
5. **Naturalness**: 他是我爸爸, 我们很好, 你是美国人吗, 我没有钱, 我要喝茶, 这个十块钱 (in a tip).
6. **Single characters as words**: 明 taught as "bright", 日 as "sun, day", 木 as "tree, wood". Are the glosses fair for a beginner, or misleading about modern usage (太阳, 树)? Suggest wording if so.
7. **Text-to-speech risk**: single characters with several readings (吗, 得 is not used yet; check 行 and 长 are absent, and 长城 in the history keyword reads cháng).
8. **History**: the quotation attributed to Confucius, and the claim about the etymology of "tea" and "chá".

## Acceptance

- [ ] Every item checked; the report states the count
- [ ] Findings numbered with item id, problem, correction and confidence
- [ ] Verdict: pass or changes required

## Out of scope

Fixing anything. `lesson-author` applies corrections in a follow-up order.

---

## Result

Review carried out by an independent agent on 2026-12-13 (report below). No error was found in any character, pinyin syllable, tone mark or gloss. Fifteen findings concerned notes, tips and history wording.

Corrections applied to `src/content` after the review, by the original author:

- Findings 1–13: applied as proposed. For finding 8 the price example became a spoken tip example with pinyin and a gloss for 块. For finding 10 the dense third pinyin tip was split in two (consonants; three tricky vowels), now explaining zh, r and the buzzed i.
- Style suggestions: all applied except the `chi` one, which the new vowel tip covers.
- `npm run check` passes after the changes.

Still open:

- **Finding 14** (吗 spoken alone by text-to-speech may not sound neutral): needs a listening test on real devices. If confirmed, it is an engine order (speak 好吗 or a recorded clip for the neutral-tone card).
- **Finding 15** (你好吗 is textbook-stiff): kept on purpose as the first demonstration of 吗. Revisit when 最近怎么样 or 吃了吗 can be taught.
- **Re-check**: the corrected texts have not been re-read by the reviewer. Status stays `review` until they are.
- **History sources**: the reviewer verified part of the history online and the rest from knowledge only. The two-source check (gate G3) is still owed for the Qin, Han, Tang, Song and Ming cards.

## Review

Reviewer: `linguist-reviewer`, 2026-12-13. Read-only on `src/`; nothing was built or run.

**Verdict: changes required.** No hanzi, pinyin, tone-mark or gloss error was found. The changes are to notes, tips and history text: two folk etymologies stated as fact, pronunciation advice that misleads or leaves gaps for Spanish speakers, one Spanish/English mismatch, and two history claims that are too firm.

### Count of items checked

| File | Words | Sentences | Tips | Tip examples | History keywords |
| --- | --- | --- | --- | --- | --- |
| `u1-sounds.ts` | 13 | 2 | 5 | 0 | |
| `u2-first-words.ts` | 18 | 9 | 4 | 0 | |
| `u3-numbers-characters.ts` | 18 | 4 | 4 | 5 | |
| `u4-survival.ts` | 7 | 4 | 1 | 0 | |
| `history.ts` | | | | | 9 (9 cards) |
| **Total** | **56** | **19** | **14** | **5** | **9** |

75 items in all. Also read: every note in both languages, the Chinese quoted inline in tip bodies and notes (爸爸 bàba, 我爸爸, 我不是, 你是中国人吗？, 这个十块钱, 你们, 他们, 我也是, 发 fā, 久, 林 and others) and in history bodies (孔子 Kǒngzǐ, 汉语 Hànyǔ, 汉字 Hànzì, 日 月 山, 茶, 长城).

Mechanical check: all 91 distinct CJK characters in the five files were dumped by code point. Every one is the simplified form (没 U+6CA1, 骂 U+9A82, 们 U+4EEC, 这 U+8FD9, 钱 U+94B1, 丝绸 U+4E1D U+7EF8, 书 U+4E66, 长 U+957F and so on); no traditional or Japanese variants. All tone-marked vowels are the correct caron and macron letters (ǎ U+01CE, ě U+011B, ǐ U+01D0, ǒ U+01D2, ǔ U+01D4), with no breve look-alikes and no combining marks.

### What passed

- **Characters, pinyin and tones:** all 75 items, 5 tip examples and 9 keywords are correct, including mark placement (duì, liù, jiǔ, shuǐ, huǒ, xiū, yuè, xué, chóu).
- **Flagged point 1, neutral tones:** bà ba, mā ma, xiè xie, bú kè qi, duì bu qǐ, méi guān xi, wǒ men, zhè ge, nà ge, duō shao are all correct for mainland Standard Chinese. Wiktionary confirms duōshao and méi guānxi as the mainland readings (Taiwan: duōshǎo, guānxī).
- **Flagged point 2, tone changes:** bú kè qi and bú shì are correct and follow the spec. Third-tone sandhi keeps dictionary tones, as the spec requires.
- **Flagged point 4, mnemonics:** 好 = 女 + 子, 八 / 发, 九 / 久 (true homophones), 多少 = 多 + 少, 钱 with 钅, 明 = 日 + 月 (attested in oracle bone script alongside 囧 + 月), 休, 林, and the pictograph notes for 日 月 山 木 火 水 口 are all sound. The exceptions are 中 and 人 (findings 1 and 2).
- **Flagged point 5, naturalness:** 他是我爸爸, 我们很好, 你是美国人吗, 我没有钱, 我要喝茶 and 这个十块钱 are all natural. See finding 15 for 你好吗.
- **Flagged point 7, text-to-speech:** 行, 得, 了, 还 and 觉 do not appear in any of the five files. 长 appears only inside 长城, which any zh-CN voice reads cháng chéng. See finding 14 for 吗.
- **Flagged point 8, history:** the Confucius line is a fair rendering of Analects 1.1 (学而时习之，不亦说乎); the tea / chá account is accurate (Amoy Hokkien tê spread by the Dutch, Cantonese chá through Macau to Portuguese).
- **Spanish and English agree** on every item meaning. The two mismatches found are in a note and a history body (findings 6 and 12).

### Findings: errors and likely errors

**1. `u2-first-words.ts`, `zhongguo`, note: folk etymology stated as fact.** Confidence: likely.
中 is generally explained as a flagpole or banner marking the centre; "an arrow in a target" is a secondary interpretation (Wiktionary, 中, Glyph origin; dong-chinese.com). The spec requires a memory aid to be phrased as one.
- ES now: `中 (centro: una flecha en la diana) + 国 (país) = «el país del centro».`
- ES fix: `中 (centro: imagina una flecha clavada en el centro de la diana) + 国 (país) = «el país del centro».`
- EN now: `中 (middle: an arrow through a target) + 国 (country) = "the Middle Kingdom".`
- EN fix: `中 (middle: picture an arrow through the centre of a target) + 国 (country) = "the Middle Kingdom".`

**2. `u2-first-words.ts`, `ren`, note: wrong pictograph description.** Confidence: likely.
The old form of 人 is a standing person seen from the side, showing an arm and a leg, not a person walking (Wiktionary, 人, Glyph origin).
- ES now: `Una persona caminando. País + 人 = nacionalidad.`
- ES fix: `Nació como una persona vista de perfil; hoy parece alguien caminando. País + 人 = nacionalidad.`
- EN now: `A person walking. Country + 人 = nationality.`
- EN fix: `It began as a person seen in profile; today it looks like someone walking. Country + 人 = nationality.`

**3. `u3-numbers-characters.ts`, `n4`, Spanish note: sound anchor copied from English.** Confidence: likely.
«sz» works for an English reader. A Spaniard reads z as /θ/, so «sz» gives "s-θ". The spec says Spanish notes are written separately.
- ES now: `Una caja con cuatro lados. La i tras s es solo un zumbido: «sz».`
- ES fix: `Una caja con cuatro lados. La i tras s no suena «i»: deja la lengua en la s y añade voz, como un zumbido.`
- EN: no change.

**4. `u3-numbers-characters.ts`, lesson `l-pictures`, tip 1 body: overgeneralisation.** Confidence: likely.
Not all early characters were pictures; oracle bone script already has sound loans and compounds. The history card `h-oracle` correctly says "Muchos de esos signos".
- ES now: `los primeros caracteres eran dibujos de lo que nombraban`
- ES fix: `muchos de los primeros caracteres eran dibujos de lo que nombraban`
- EN now: `the first characters were drawings of what they named`
- EN fix: `many of the first characters were drawings of what they named`

**5. `history.ts`, `h-silk`, paragraph 3: "coined" is too firm.** Confidence: likely.
Richthofen popularised the term in 1877; it was already in use decades earlier (Wikipedia, Silk Road, Name section; Mertens 2019, "Did Richthofen Really Coin 'the Silk Road'?", which I could not open and cite only through the journal's editorial summary).
- ES now: `El nombre «Ruta de la Seda» es moderno: lo acuñó un geógrafo alemán en 1877.`
- ES fix: `El nombre «Ruta de la Seda» es moderno: lo popularizó un geógrafo alemán en 1877.`
- EN now: `The name "Silk Road" is modern: a German geographer coined it in 1877.`
- EN fix: `The name "Silk Road" is modern: a German geographer made it popular in 1877.`

**6. `history.ts`, `h-silk`, paragraph 1: Spanish and English differ.** Confidence: certain.
Spanish says "explorador", English says "envoy". Zhang Qian was an imperial envoy; English is right.
- ES now: `el emperador Wu envió al explorador Zhang Qian hacia el oeste`
- ES fix: `el emperador Wu envió al emisario Zhang Qian hacia el oeste`

**7. `history.ts`, `h-oracle`, paragraphs 1 and 2: order of writing and cracking.** Confidence: worth a second look.
The card says the question was written first and the bone heated afterwards. Sources disagree: Asia Society (Visible Traces) and Schneewind's outline history say the record was carved after the cracks were read; the lead of Wikipedia's "Oracle bone" says the questions were carved first. The wording below is true under both accounts.
- ES p1 now: `Los reyes Shang escribían en ellos preguntas a sus antepasados: ¿lloverá?, ¿habrá buena cosecha?`
- ES p1 fix: `Los reyes Shang los usaban para hacer preguntas a sus antepasados: ¿lloverá?, ¿habrá buena cosecha?`
- ES p2 now: `Después calentaban el hueso hasta que se agrietaba, y las grietas se leían como respuesta.`
- ES p2 fix: `Los adivinos calentaban el hueso hasta que se agrietaba y leían las grietas como respuesta. La pregunta, y a veces lo que acabó ocurriendo, quedaba grabada en el propio hueso.`
- EN p1 now: `The Shang kings wrote questions to their ancestors on them: will it rain? will the harvest be good?`
- EN p1 fix: `The Shang kings used them to put questions to their ancestors: will it rain? will the harvest be good?`
- EN p2 now: `They then heated the bone until it cracked, and the cracks were read as the answer.`
- EN p2 fix: `Diviners heated the bone until it cracked and read the cracks as the answer. The question, and sometimes what actually happened, was carved into the bone itself.`

**8. `u4-survival.ts`, lesson `l-shopping`, tip body: untaught character with no pinyin.** Confidence: certain.
这个十块钱 is natural Chinese, but 块 has not been taught and the tip gives neither pinyin nor a gloss, so the learner cannot read the answer.
- ES now: `这个多少钱？ → 这个十块钱 (diez yuanes).`
- ES fix: `这个多少钱？ → 这个十块钱 (zhè ge shí kuài qián: diez yuanes; 块 kuài es la forma coloquial de decir «yuan»).`
- EN now: `这个多少钱？ → 这个十块钱 (ten yuan).`
- EN fix: `这个多少钱？ → 这个十块钱 (zhè ge shí kuài qián: ten yuan; 块 kuài is the everyday word for "yuan").`
- Better, if the author prefers: move it to `examples` so it gets audio: `{ hanzi: '这个十块钱。', pinyin: 'zhè ge shí kuài qián', meaning: { es: 'Esto cuesta diez yuanes.', en: 'This one is ten yuan.' } }`.

**9. `u1-sounds.ts`, `qu`, English note: contradictory instructions.** Confidence: likely.
"Said with a smile" and "rounded lips" cannot both apply to one syllable. The smile cue is fine for qī, not for qù.
- EN now: `q = "ch" in "cheese" said with a smile. This u is ü: say "ee" with rounded lips.`
- EN fix: `q = "ch" in "cheese" with the tongue tip down behind the lower teeth. This u is ü: say "ee" with rounded lips.`
- ES: no change.

**10. `u1-sounds.ts`, lesson `l-sounds`, tip 3: zh is never explained in Spanish, and r is never explained in either language.** Confidence: certain (omission).
中国 and 这个 need zh; 人, 日 and 二 need r. A Spanish speaker will tap or trill the r and has no cue for zh. English gets zh but not r.
- ES now: `**zh, ch, sh**: la punta de la lengua hacia atrás. **sh** como en «show».`
- ES fix: `**zh, ch, sh, r**: la punta de la lengua hacia atrás. **sh** como en «show»; **ch** como la tuya, con aire; **zh** = esa «ch» sin aire. La **r** nunca vibra: es esa «sh» con voz.`
- EN now: `**zh, ch, sh**: curl the tongue tip back. **zh** ≈ "j" in "jump".`
- EN fix: `**zh, ch, sh, r**: curl the tongue tip back. **zh** ≈ "j" in "jump". **r** is never rolled: an English r with the tongue tip curled back.`

**11. `u1-sounds.ts`, `he`, Spanish note, and the same line in `l-sounds` tip 3: vague advice.** Confidence: worth a second look.
"De garganta" is not wrong (the vowel is back) but gives nothing to do. The usual working cue is tongue of «o», lips unrounded.
- ES note now: `La e sola no es la «e» española: es oscura, como una «e» dicha desde la garganta.`
- ES note fix: `La e sola no es la «e» española: pon la boca para decir «o», pero sin redondear los labios.`
- ES tip now: `**e** sola = una e oscura, de garganta: 喝 hē.`
- ES tip fix: `**e** sola = di «o» sin redondear los labios: 喝 hē.`
- EN ("uh" in "duh"): no change.

**12. `u3-numbers-characters.ts`, `n8`, English note: says more than the Spanish.** Confidence: certain, minor.
bā and fā rhyme; they do not sound alike. Spanish says "suena parecido", which is right.
- EN now: `The luckiest number: it sounds like "to prosper" (发 fā).`
- EN fix: `The luckiest number: it rhymes with "to prosper" (发 fā).`

**13. `u3-numbers-characters.ts`, `ri`, `yue`, `mu`, `ming`, `kou` (flagged point 6): glosses are fair for the character but mislead about the spoken word.** Confidence: likely.
The glosses are correct as character meanings and should stay. In modern speech, though, sun is 太阳, moon is 月亮, tree is 树, mouth is 嘴, and 明 does not stand alone. 山, 火 and 水 are real everyday words. One sentence in the tip covers all five; add it to `l-pictures` tip 2 body:
- ES add: `Ojo: varias de estas piezas ya casi no se usan solas. Hoy «sol» es 太阳 (tàiyáng) y «árbol» es 树 (shù); 日 y 木 viven dentro de otras palabras.`
- EN add: `Note: several of these pieces are rarely used alone today. "Sun" is now 太阳 (tàiyáng) and "tree" is 树 (shù); 日 and 木 live on inside other words.`
- And for `ming`, note: ES `日 (sol) + 月 (luna): las dos luces del cielo juntas. Casi nunca va solo.` / EN `日 (sun) + 月 (moon): the two lights of the sky together. Rarely used alone.`

**14. Audio risk: `u1-sounds.ts`, `ma5` (吗) spoken in isolation.** Confidence: worth a second look; I could not listen.
A neutral tone has no pitch of its own outside a sentence, and 吗 also has the readings má and mǎ. A zh-CN voice given 吗 alone may say something close to mā or má. Tone drills already exclude neutral syllables (`isSingleToned`), but the teach card and the listen-mode questions in `l-tones` still speak 吗 alone next to 妈 and 麻. Needs a listening test on the target voices; if it fails, the fix is an engine order (exclude neutral single syllables from listen modes, or speak a carrier such as 好吗), not a content change.
Minor, same cause: a voice may say duōshǎo, guānxì or zhèi ge for 多少, 没关系 and 这个. All are acceptable variants.

**15. `u2-first-words.ts`, `s-ni-hao-ma` (你好吗？): textbook-stiff.** Confidence: worth a second look.
Grammatical and universally understood, but native speakers rarely greet each other this way (Sinosplice, "A Greeting with Training Wheels"; StudyCLI). It is a clean demonstration of 吗, so keeping it is defensible. No replacement is possible with the vocabulary taught so far; if kept, do not present it elsewhere as the everyday greeting.
Related, not linguistic: its tokens include 你, which is not taught as a word until `l-people`, the lesson after.

### Style suggestions (not errors)

- `u1` tip "Buenas noticias": "ni plurales" / "no plurals" is contradicted by 们 in `l-people`. Suggest `casi sin plurales` / `almost no plurals`.
- `u1` tip 3, Spanish: add that pinyin z is never the Spanish z, as c is already marked "nunca «k»".
- `u1` `chi`: the "buzz" rule also applies to 是, 十 and 日, which have no note. One line in the tip would cover them: after zh, ch, sh, r, z, c, s the i is a buzz.
- `u3` `n6`, Spanish: «lió» loses the final glide; `«liou» en una sola sílaba` is closer.
- `u2` `shi`, Spanish: `nombres` can be read as "names"; `sustantivos` is unambiguous.
- `u2` `women`, Spanish: `vosotros` alone excludes Latin American learners; `vosotros / ustedes`.
- `u4` `nage`, Spanish: 那个 also covers `aquel`; `eso, ese, aquel`.
- `u1` `s-mama-hen-hao`, English: "Mom is very well" is stiff; "Mom is doing very well".
- `h-confucius`: "Sus enseñanzas empiezan con una frase" is more exact as `Las Analectas, el libro que recoge sus enseñanzas, empiezan con una frase` / `The Analects, the book that records his teachings, open with a line`. If the Chinese is ever quoted, 说 there reads yuè, a text-to-speech trap.
- `h-tea`: `el dialecto de la costa de Fujian` is more exact as `el dialecto del sur de Fujian`; and the closing rule has exceptions, so `casi siempre sabrás` / `usually tells you`.

### Limits of this review

- Verified online: 中 and 人 glyph origins, 明 forms, 多少 and 没关系 readings (Wiktionary); oracle bone dates, materials and procedure (Wikipedia, Asia Society, Schneewind); Silk Road naming (Wikipedia); tea etymology and Lu Yu's dates, 760 to 762 (Wikipedia); Bi Sheng, 1039 to 1048, fired clay (Wikipedia).
- From my own knowledge, not looked up: the remaining neutral tones, the Confucius dates and quotation, Qin, Han, Tang, Song and Ming dates, Zheng He, the Forbidden City, the terracotta army, the compass, gunpowder and paper money claims. I found nothing wrong in them, but they have not had the two-source check the project requires.
- Not verified: actual text-to-speech output on any device (finding 14), and the Mertens article itself (finding 5).
- Xiandai Hanyu Cidian was not consulted directly; the zdic pages I tried returned 404.
