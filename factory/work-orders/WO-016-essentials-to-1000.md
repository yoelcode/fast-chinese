# WO-016 · Extend the Essentials to rank 1000

| | |
| --- | --- |
| **Status** | done |
| **Owner** | `lesson-author`, four runs in parallel: one per file, D, E, F and G below |
| **Depends on** | WO-014 (done), WO-015 (done) |
| **May edit** | D: `src/content/essentials/e4-ranks-401-550.ts` · E: `e5-ranks-551-700.ts` · F: `e6-ranks-701-850.ts` · G: `e7-ranks-851-1000.ts` · each run: its own section of this file |
| **Gates** | G1, G2 (`linguist-reviewer`, separate run), G4 |

## Goal

The Essentials list stops at rank 400 (383 words, 71% of everything said in SUBTLEX-CH). The top 1000 covers 81.5%. This order writes ranks 401–1000, so a learner who finishes the Essentials understands about four words in five of everyday speech.

## Brief

**Follow WO-014's Brief exactly.** It covers the data you have, the gate, the exclusion policy, word items, example sentences, and polyphonic characters. Read it whole before starting: `factory/work-orders/WO-014-essentials-word-list.md`, sections "Brief" and "Acceptance".

Then read WO-014's four language reviews (A, B, C and the re-check). They list the mistakes the first three runs made. Do not repeat them. The most common ones were:

1. **Character notes stated as etymology when they are not.** If the right-hand part is a sound component (话, 问, 住, 打), frame the note as a memory aid ("piensa en…" / "think of…"). State something as fact only if Shuowen or a dictionary supports it.
2. **es and en meanings that say different things.** They must say the same thing, each in natural wording.
3. **Meanings identical to another word item.** No two word items may share the same es or the same en meaning; they sit side by side as multiple-choice buttons. Before finishing, check your meanings by script against every word item in `src/content/` (all units, all seven essentials files).
4. **Spanish that is not Spain's Spanish.** Write it as a Spaniard says it: «pez» for a live fish, «vale», «estar liado», not «ello» for a thing.
5. **Pinyin that disagrees with the rest of the app.** Match the existing spelling of the same word or family:
   - directional complements have a neutral second syllable: 起来 qǐ lai, 出来 chū lai, 回来 huí lai, 下来 xià lai, 出去 chū qu;
   - 这里 / 那里 / 哪里 are zhè lǐ / nà lǐ / nǎ lǐ;
   - 嗯 is ǹg.
   - Search the content for a word before you write its pinyin.
6. **Examples shared between entries.** Each entry gets its own sentence unless one sentence is clearly the best for both.
7. **Neutral-tone particles never get `say`.** The app already voices them through their example sentence.

### Your range

| Run | File | SUBTLEX-CH ranks |
| --- | --- | --- |
| D | `e4-ranks-401-550.ts` | 401–550 |
| E | `e5-ranks-551-700.ts` | 551–700 |
| F | `e6-ranks-701-850.ts` | 701–850 |
| G | `e7-ranks-851-1000.ts` | 851–1000 |

Go through every rank in your range. Each rank becomes an entry or an exclusion with a reason.

### Seeds and course words

- Each file is already seeded with the course words in its range that have a good course sentence. These came from e3 and from the course. **Keep the seeds**, and insert new entries between them in rank order.
- A few course words in these ranks have no usable course sentence. Give each one a **new example sentence**, and use the course item id for the word. Never redefine a course word.
  - D: 水 `shui` (443), 四 `n4` (481), 马 `ma3` (489)
  - E: 没关系 `meiguanxi` (619), 早上 `zaoshang` (655), 二 `n2` (664; the only course sentence is the bare number 二十)
  - F: 昨天 `zuotian` (704), 口 `kou` (758), 日 `ri` (761), 六 `n6` (802)
  - G: 火 `huo` (882), 十 `n10` (865; the only course sentence is the bare number 十一)
- F: 星期 (812) shares its seed example 今天星期五 with 五 (563, run E). Give 星期 its own sentence.
- Before you use an id, search for it with `grep -rn "id: '<id>'" src/content`.

### Exclusion policy additions for ranks 401–1000

WO-014's policy applies. Expect more exclusions in this range, roughly 15–25%, because film artefacts become common. In addition:

- **Proper names and transliterated film names:** 杰克, 约翰, 迈克 and similar. Exclude them.
- **Film and crime vocabulary that is rare in a learner's daily life:** for example 子弹, 尸体, 凶手, 谋杀, 将军, 长官, 陛下, 上尉, 探长.
  - Keep words that are everyday even if films inflate them: 医院, 警察, 安全, 危险, 死, 打架.
- **Formal or written words** when a common spoken equivalent exists in the list. Name the equivalent in your reason.
- When unsure, include, and list the word under "unsure" for the reviewer.

### Parallel runs

- Four runs write at the same time. Sentence ids such as `s-wo-hen-lei` may clash.
  - Before finishing, grep every id you created across all of `src/content/`, all seven essentials files included.
  - If one clashes with another run's file, change **your** id or your example. Never edit another run's file.
- A word may appear in your sentences as a token even if it is another run's entry. It passes the gate because it is in the top 2000.
- **Do not run `npm run check`, the build or the smoke test.** Run `npx vitest run src/content` and `npx tsc --noEmit -p .` only.

## Acceptance

- [ ] Every rank in the run's range is either an entry or listed as excluded with a reason
- [ ] Every entry has a natural example sentence that uses the word as a token, split as SUBTLEX-CH splits it
- [ ] Notes are short, true and Spanish-first; no meaning duplicates another word item's
- [ ] `npx vitest run src/content` and `npx tsc --noEmit -p .` pass
- [ ] A result section below, per run, in WO-014's format: counts, exclusions, readings chosen for polyphonic characters, Chinese you are unsure about

## Out of scope

App code, tiers and loading (the coordinator does these). Other runs' files. Course units.

---

## Result E (ranks 551–700)

_Appended by run E (`lesson-author`). File: `src/content/essentials/e5-ranks-551-700.ts`. Chinese not verified: waiting for `linguist-reviewer`._

### Counts

| | |
| --- | --- |
| Ranks covered | 150 (551–700), every rank an entry or an exclusion |
| Entries | **124** |
| of which seeds, kept as they were | 4: 往 (556), 五 (563), 分 (605), 半 (612) |
| of which course words with a new example | 3: 没关系 `meiguanxi` (619), 早上 `zaoshang` (655), 二 `n2` (664) |
| New word items | **117** |
| New sentence items | **120** (one per new word, plus the three for the course words) |
| Exclusions | **26** (17%) |

- Inside e5 no two entries share an example, and no new sentence repeats a sentence anywhere else in `src/content/`. 偷 gets 谁偷了我的车？ rather than e1's 我的手机被偷了.
- Self-checks, scripted: every entry comment's rank and hanzi match `FREQUENCY_WORDS`; tokens join to the hanzi; one pinyin syllable per character; every new id and every es/en meaning was compared against every item in `src/content/` (course, e1–e3, and e6 as it stood when I finished; e4 and e7 were still empty). No clash, no identical meaning.
- **Segmentation:** no adjacent pair or triple of tokens in my 120 sentences is a top-2000 word. Splits to note: 待|着, 一|万, 一|次, 一|句, 一|间, 二|楼, 糟|了, 说|一|句. 极了 and 还要 are single tokens because SUBTLEX lists them.
- **`say`** on five words, each a single-reading homophone with the same tone: 待→呆 dāi, 倒→到 dào, 教→交 jiāo, 重→众 zhòng, 血→写 xiě.
- The course word 二 gets 我住二楼。 with a sentence note: in China 一楼 is the ground floor, so the es says «primer piso» and the en "second floor". Both are right for their reader.

### Exclusions (26)

| Rank | Word | Reason |
| --- | --- | --- |
| 577 | 如 | Written connector ("if, like"); listed in WO-014's policy. Spoken: 如果 (e1), 像 (e1) |
| 586 | 处 | Bound form; the everyday words 处理, 到处, 好处, 相处 are separate words in the list |
| 600 | 进入 | Formal "to enter"; spoken equivalent 进 (e2), with 进来 / 进去 |
| 601 | 能够 | Formal "to be able to"; spoken equivalent 能 (e1) |
| 602 | 事实上 | Formal "in fact"; spoken equivalent 其实 (rank 476) |
| 603 | 哈 | Interjection, laughter "ha!"; no job of its own (WO-014 policy 4) |
| 609 | 同 | Formal "same; with" as a lone token; spoken equivalents 一样 (e2) and 跟 (e1). Kept inside 同意 and 不同 |
| 620 | 斯 | Transliteration fragment of foreign names (…斯) |
| 621 | 杰克 | Proper name (Jack) |
| 634 | 证据 | Crime vocabulary ("evidence"); everyday "proof" is covered by 证明 (561) |
| 639 | 夫人 | Formal "Mrs., madam", common in dubbed films; spoken equivalents 太太 (rank 714) and 女士 (e3) |
| 642 | 恩 | Mostly a subtitle misspelling of 嗯 (e2); as "kindness" it is written |
| 643 | 曾 | Formal short form of 曾经 (583) |
| 647 | 象 | Mostly a subtitle variant of 像 (e1); "elephant" is 大象 |
| 650 | 法 | Bound form; the everyday words 办法, 方法, 想法 are listed separately (see unsure item 2) |
| 651 | 尸体 | Crime vocabulary ("corpse"); listed in WO-016's policy |
| 653 | 季 | TV-series artefact ("第一季", season 1, in subtitle headers); spoken seasons use 天 (春天) |
| 658 | 现场 | Crime-film vocabulary ("crime scene"); "live" (现场直播) is rare in daily speech |
| 659 | 使 | Formal "to make (someone do)"; spoken equivalent 让 (e1) |
| 661 | 博士 | Film artefact ("Dr." in dubbed films); everyday "doctor" is 医生 (e2) |
| 667 | 小子 | Film artefact (addressing a "kid, boy" in dubbed films); everyday words 孩子 (e2) and 男孩 (676) |
| 673 | 特 | Bound form (特别, 特殊) and transliteration fragment |
| 685 | 监狱 | Crime-film vocabulary ("prison") |
| 695 | 纽约 | Proper name (New York) |
| 698 | 身 | Bound form; the everyday words are 身体 (678) and 身上 |
| 700 | 作 | Bound or written form of 做 (e1): 工作, 作为, 作业 |

**Borderline words I kept** ("when unsure, include"): 总统 (news, not crime), 危险, 伤害, 伤, 血, 偷, 医院, 任务, 控制, 疯狂, 证明, 由.

### Readings chosen for polyphonic characters

| Item | Reading | Why |
| --- | --- | --- |
| 待 `dai-stay` | **dāi** | "To stay", its main spoken use as a lone token (待在家). The note gives dài (等待, 对待). `say: '呆'` |
| 倒 `dao-pour` | **dào** | "To pour" (倒水, 倒茶). The note gives dǎo (摔倒). `say: '到'` |
| 教 `jiao-teach` | **jiāo** | "To teach" as a verb (教我). The note gives jiào (教室, 教授). `say: '交'` |
| 重 `zhong-heavy` | **zhòng** | "Heavy". The note gives chóng, and 重新 (688) is chóng xīn. `say: '众'` |
| 血 `xie-blood` | **xiě** | 现代汉语词典: xiě is the colloquial reading, used when 血 stands alone (流血了). The note gives xuè for compounds (血型). `say: '写'`. See unsure item 4 |
| 转 `zhuan-turn` | **zhuǎn** | "To turn" (往右转), the useful sense. The note gives zhuàn (转圈). **No `say`**: I found no common single-reading zhuǎn homophone. Please check the audio |
| 生 `sheng-born` | shēng | "To be born; give birth" (哪年生的) |
| 要求 | **yāo** qiú | 要 is yāo here; the note says so |
| 的确 | **dí** què | 的 is dí here; the note says so |
| 作为 | zuò **wéi** | 为 second tone |
| 音乐 / 快乐 | yīn **yuè** / kuài **lè** | The 音乐 note contrasts the two readings of 乐 |
| 间 `jian-room` | jiān | Measure word; not jiàn (间断) |
| 少 `shao-few` | shǎo | Not shào (少年). No `say`: shǎo is the default reading |
| 强 `qiang-strong` | qiáng | Not qiǎng (勉强) |
| 片 `pian-slice` | piàn | Not piān (片子, colloquial "film") |
| 看上去 | kàn shàng **qu** | Neutral 去, like the directional complements in e2/e3 |
| 得 in 他伤得很重 | de | Complement marker |
| 还 in 还要, 还没来, 还记得 | hái | |
| 过 in 你去过几个国家 | guo | Neutral, matching e1 `guo-ever` |
| 不 | bù xíng, bù tóng, bù hǎo yì si, bù zhī dao, bù xiǎng, bù dǒng | No 不 before a fourth tone in my sentences |
| 一 | yí wàn, yí cì, yí jù, yí xià, yí ge; yì jiān | |

### Chinese I am unsure about (for the reviewer)

1. **由 `you-up-to` (573), kept with 由你决定。** I think 由你决定 is everyday ("it's your call"), so I did not exclude 由 as formal. The meaning «a cargo de» / "up to (someone)" is narrow on purpose. Please confirm, or exclude it as formal.
2. **Borderline exclusions.** 进入, 能够, 事实上, 同 (formal, with spoken equivalents), 哈, 博士, 小子. For 法: colloquial 没法 ("no way to", 我没法去) may be segmented 没|法 by SUBTLEX, which would make 法 a real spoken token. I excluded it as a bound form. The reviewer may want it back with 我没法去。
3. **Neutral tones.** Neutral: 眼睛 yǎn jing, 样子 yàng zi, 部分 bù fen (XDHC bù·fen), 任务 rèn wu (XDHC rèn·wu; rèn wù is also heard), 看上去 kàn shàng qu, 窗户 chuāng hu (in a sentence). Full tone, to match 里面 lǐ miàn and 这里 zhè lǐ: 外面 wài miàn, 上面 shàng miàn, 家里 jiā lǐ. Full: 想法 xiǎng fǎ.
4. **血 xiě.** HSK and many learner dictionaries give xuè. I followed 现代汉语词典's colloquial reading for the standalone word, and `say: '写'` makes the card say xiě. Please confirm.
5. **美元 `měi yuán`** in lower case. It is a common noun, but CC-CEDICT capitalises it (Mei3 yuan2). The course capitalises 美国 Měi guó.
6. **Naturalness:**
   - 我今天在家待着。
   - 我就说一句。 («Déjame decir solo una cosa.»)
   - 我要一间房。 (at a hotel desk; 房 alone)
   - 这个药一次吃两片。
   - 你控制一下自己！ («¡Contrólate un poco!»)
   - 今天的任务完成了。 («La tarea de hoy, hecha.»)
   - 水变成冰了。
   - 作为朋友，我想帮你。
   - 我想回到过去。: the es «Ojalá pudiera volver atrás en el tiempo.» and the en "I wish I could go back in time." read 想 as a wish. Is that fair?
   - 我住二楼。 (rather than 我住在二楼)
   - 今天真糟糕。 («Hoy ha sido un día horrible.»)
7. **Notes stated as fact; please check each:**
   - 醒: 酉 + "to sober up" (说文 醒，醉解也; I believe it is in the 新附)
   - 片: half of 木, a split log (说文 判木也)
   - 黑: the colour of soot, 灬 = fire (说文 火所熏之色也)
   - 男: 田 + 力
   - 首: originally "head" (首都)
   - 药: 艹, medicine used to be herbs (说文 治病艸)
   - 读: 讠, reading aloud (说文 诵书也)
   - 提: carrying by the handle (说文 挈也)
   - 指: 扌, originally "finger"
   - 脸: 月 = 肉 (flesh)
   - 紧张: 张 = to draw a bow (说文 施弓弦也)
   - 间: "the gap between two things"
   - 讨厌！ said with a laugh, as a teasing "oh, stop it!"
   - 收到！ = "got it!"
   - 靠窗 = by the window
   - 帮忙我 is wrong
   - 派 for people, 寄 for letters, 发 for messages
   - China's head of state is titled 主席, not 总统
   - 万: 一百万 = a million
8. **Memory aids, framed as such («piensa en» / "think of"):** 解释 (untying a knot), 国家 (one big family), 控 (扌), 偷 (亻), 强 (弓), 怪 (忄).
9. **Near meanings I separated on purpose** (no identical strings, but close):
   - 糟 «¡ay, no! (糟了)» against 糟糕 «fatal, desastroso»
   - 伤 «herida; herido» against 伤害 «hacer daño»
   - 留下 «dejar (atrás)» against e3 留 «quedarse; guardar, dejar»
   - 变成 «transformarse en» against 成 and 成为
   - 理解 «comprender (a alguien)» against 懂, 明白 and 了解
   - 真的 «¿en serio?; de verdad» against 真 «de verdad; ¡qué…!»
   - 而已 «(al final) y ya está» against 只是 «solo, nada más»
   - 打开 «abrir (algo cerrado)» against 开
   - 家庭 «familia (como hogar)» and 家里 «en casa; la familia» against 家
   - 回到 «volver a (un sitio)» against 回
   - 完成 «completar, llevar a cabo» against 完
   - 简单 «sencillo, simple» against 容易 «fácil»
   - 奇怪 «raro, extraño» against 怪 «culpar; raro»
10. **Audio.** 转 has no `say` (see the readings table). The examples 糟了，我忘了 and 生日快乐 are voiced from their hanzi, which should be fine.

### Verification

- `npx vitest run src/content`: 2000 tests pass, including every e5 item and entry.
- `npx tsc --noEmit -p .`: clean.
- **`npm run check`, the build and the smoke test were not run**, as the order says.

### Fixes applied (run E)

These apply Language review E, as the coordinator directed. Only `e5-ranks-551-700.ts` was edited.

- **Finding 1, `jianzhi`:** meaning is now es `es que…; prácticamente (exagerando)`, en `simply; practically (exaggerating)`.
- **Finding 2, `you-up-to`:** meaning.es is now `en manos de (alguien)`.
- **Finding 3:** "favour" → "favor" in the `bangmang` note, and "colour" → "color" in the `hei-black` note.
- **Finding 4, 血:**
  - The word id is renamed `xie-blood` → `xue-blood`, and its pinyin is now `xuè`. `say` is removed. The es/en notes are the reviewer's.
  - The sentence id is renamed `s-ni-liu-xie-le` → `s-ni-liu-xue-le`, and its pinyin is now `nǐ liú xuè le`.
  - I grepped first: nothing else referred to either id.
- **Finding 5, `huidao`:** the example is now the new `s-wo-gang-huidao-jia` 我刚回到家。 (`wǒ gāng huí dào jiā`). `s-wo-xiang-huidao-guoqu` is removed.
- **Finding 6, `sheng-born`:** the notes now use 生肉 = carne cruda / raw meat.
- **Finding 7, `kanshangqu`:**
  - The word pinyin is now `kàn shang qu`, and the sentence pinyin is now `nǐ kàn shang qu hěn lèi`.
  - The notes now end «上去 va átono: kàn shang qu.» / "上去 is light: kàn shang qu."
- **Style suggestions applied:**
  - `xiangfa` meaning: es `opinión, lo que piensas`, en `view, what you think`.
  - `shoudao` meaning: es `recibir (algo enviado)`, en `to receive (something sent)`.
  - `bu-measure`: "films" → "movies" in the en meaning and the en note.
  - `pian-slice` meaning.es: `(clasificador) rebanadas, pastillas`.
  - `jiao-teach` note: 教授 is glossed «profesor de universidad».
  - `shangmian` note: «Detrás de un nombre» / "After a noun".
  - `cengjing` note: «Para algo que pasó alguna vez en el pasado» / "For something that happened at some point in the past".
  - `wanxiao` note: 开个玩笑 is now «gastar una broma» / "to make a joke".
  - `s-zuowan-ni-qu-nar-le`: es is now «¿Adónde fuiste anoche?».
  - `s-wo-yao-yi-jian-fang`: es is now «Quería una habitación.».
  - `mimi` note: the example is now 这是秘密 = «es un secreto» / "it's a secret".
  - `buxing`:
    - The example is now the new `s-zheyang-buxing` 这样不行。 (`zhè yàng bù xíng`, «Así no vale.» / "That won't do.").
    - `s-buxing-tai-gui-le` is removed.
  - `kao-lean` note: it now ends «Ojo: 靠！ solo es una palabrota.» / "Careful: 靠！ on its own is a swear word."
- **Not changed:** the 外面 / 外 overlap, which the coordinator is handling across files.
- **Checks:**
  - `npx vitest run src/content`: 2727 pass.
  - `npx tsc --noEmit -p .`: clean.
  - Counts are unchanged: 124 entries, 117 words, 120 sentences, 26 exclusions. `say` overrides go from 5 to 4.

## Result D (ranks 401–550)

_Appended by run D (`lesson-author`). File: `src/content/essentials/e4-ranks-401-550.ts`. Chinese not verified: waiting for `linguist-reviewer`._

### Counts

| | |
| --- | --- |
| Ranks covered | 150 (401–550): 128 entries + 22 exclusions |
| Seeds kept as they were | 4: 忙 413, 杯 445, 懂 485, 远 508 |
| Course words given a new example | 3: 水 `shui` (443), 四 `n4` (481), 马 `ma3` (489) |
| New word items | **121** |
| New sentence items | **124** (one per new word, plus the three course words) |
| Exclusions | **22** (14.7%) |

Inside e4 no two entries share an example. The seeds 杯 and 懂 still share their course sentence with 两 (e2) and 不 (e1); I left them as seeded.

### Exclusions (22)

| Rank | Word | Reason |
| --- | --- | --- |
| 414 | 或许 | Formal "perhaps". The spoken 也许 (e2) and 可能 (course) are listed; a third "maybe" button would only blur them |
| 415 | 如此 | Written "so, such". Spoken: 这么, 这样 (e1) |
| 417 | 无法 | Written "unable to". Spoken: 没办法 (办法 424), 不能 (381) |
| 430 | 该死 | Profanity (WO-014 policy 1) |
| 442 | 此 | Written pronoun, named in WO-014. Spoken: 这 |
| 444 | 混蛋 | Insult (WO-014 policy 1) |
| 484 | 或 | Written short form of 或者 (e3, 268) |
| 492 | 长官 | Film artefact, named in WO-016 |
| 493 | 员 | Bound suffix (服务员, 演员) |
| 497 | 喔 | English-film filler, named in WO-014 policy 4 |
| 502 | 无 | Written "not have". Spoken: 没有 (course) |
| 503 | 已 | Written short form of 已经 (e1) |
| 509 | 儿 | Bound suffix (erhua -r). The words built on it (这儿, 那儿, 哪儿, 女儿, 儿子) are listed |
| 519 | 进行 | Formal "carry out". Spoken: 做, 干, 搞 |
| 520 | 内 | Written "inside". Spoken: 里 (e1), 里面 (e3) |
| 521 | 是否 | Written "whether". Spoken: A-not-A (是不是) |
| 523 | 令 | Written "make, cause". Spoken: 让 (e1) |
| 525 | 案子 | Crime and court vocabulary |
| 526 | 行动 | Film and military artefact ("operation!", "move!") |
| 532 | 调查 | Crime vocabulary ("investigation"); the "survey" sense is formal |
| 533 | 失去 | Formal or literary "lose" (a person, a chance). Spoken: 丢, 没了 |
| 549 | 探 | Fragment of 探长 / 侦探 (film detective vocabulary) |

**Borderline words I kept**, per "when unsure, include": 律师 (a common job, though legal dramas inflate it), 人们 (a little written; 大家 is the spoken "everyone"), 感到 (a little more formal than 觉得), 甚至, 通过, 妻子 and 母亲 (formal, with 老婆 / 太太 and 妈妈 named in the notes), 小姐 (the note warns against calling a waitress so), 保护, 抓, 救 (救命 is essential).

### Readings chosen for polyphonic and risky characters

- **发 → fā** (send). The note says 头发 (hair) was a different traditional character, 髮.
- **处理 → chǔ lǐ.** 处 is chù in 好处 / 到处; the note says it is chǔ here.
- **只有 → zhǐ yǒu**; **当时 → dāng shí**; **正在 → zhèng zài**; **至少 → zhì shǎo**.
- **结果, 结婚 → jié.** I avoided calling 结果 "bear fruit" as fact, because that verb is read jiē guǒ; the note is a memory aid.
- **呆 → dāi.** Its first sense is "dazed"; in speech it is mostly the same as 待 dāi "to stay" (rank 551, run E, which voices 待 with `say: '呆'`). I gave it the meaning «quedarse (= 待); atontado» / "to stay (= 待); dazed", so it does not duplicate 待.
- **Directional complements, neutral second syllable** (per WO-016): 回去 huí qu, 下去 xià qu, 进来 jìn lai, 进去 jìn qu; 出去 chū qu in a sentence; 闭上 → bì shang (like e3's 关上 guān shang).
- **看来 → kàn lái**, full tone: it is not a directional complement here. 现代汉语词典 marks it kàn·lái (light tone allowed). *Reviewer's call.*
- **Neutral second syllables:** 消息 xiāo xi, 衣服 yī fu, 房子 fáng zi, 麻烦 má fan, 故事 gù shi, 妻子 qī zi, 丈夫 zhàng fu, 主意 zhǔ yi, 身上 shēn shang, 咱们 zán men; in sentences 舒服 shū fu, 眼睛 yǎn jing, 休息 xiū xi, 有意思 yǒu yì si.
- **Full tones kept:** 打算 dǎ suàn, 小姐 xiǎo jiě, 女儿 nǚ ér, 好好 hǎo hǎo (Beijing speech often says hǎo hāor), 整个 zhěng gè.
- **个 after numbers and in 有个 / 讲个 / 跳个 → ge**, as review A confirmed.
- **一 / 不:** 一瓶 yì píng, 一下 yí xià, 一个 yí ge, 唯一 wéi yī; 不信 bú xìn, 不太 bú tài, 不错 bú cuò, 不认识 bú rèn shi, 不见 bú jiàn, 不管 bù guǎn, 不知道 bù zhī dao, 不能 bù néng, 不行 bù xíng.
- **`say`:** none. No word in the range needs it: each single character has one common reading.

### Token splits

I scripted a check of every pair, triple and quadruple of adjacent tokens against the top 2000:

- 还要别的吗 is split 还要 | 别的 | 吗, because 还要 is listed (699).
- Three joins remain. None of them touches the entry word:
  - 我 | 会 (我会, 1964, the artefact run A already noted) in 我会保护你 and 我会努力的.
  - 个 | 人 (个人, 868) in 我们四个人. Here 个人 would be a mis-segmentation ("individual"); 四 stays its own token either way.
- I avoided splits that would hide a listed word: 跳舞 (897), 喝酒, 救命, 抓住, 试试, 全都, 唱歌. So 跳 uses 我心跳得好快, 舞 uses 我们跳个舞吧, and 试 uses 我想试一下这件.
- Tokens with no item of their own pass as top-2000 words: 迟到, 瓶, 骑, 周末, 吃饭 (one SUBTLEX word, rank 1336), 舒服, 有意思, plus words in e5–e7 (终于, 简单, 休息, 眼睛, 秘密, 不行, 真的, 还要, 甜, 首, 祝, 男).

### Ids and clashes

- Every id was checked by script against all of `src/content/` (course units and all seven essentials files) right before reporting: no duplicates.
- **Two clashes came up and were fixed on my side:**
  - `dai-stay` was taken by run E's 待. My 呆 is now `dai-dazed`, with a distinct meaning (see above).
  - `s-duibuqi-wo-lai-wan-le` (对不起，我来晚了) is e2's example for 对不起. 晚 now has its own sentence, 已经很晚了 (`s-yijing-hen-wan-le`).
- **Meanings:** I compared each es and en meaning against every word item in the course and in e1–e7. None is identical. Near pairs were given distinct wording:
  - 选择 «elegir; opción» / 选 «escoger»
  - 全 «todo, completo» / 整个 «el… entero»
  - 刚 / 刚刚 «justo ahora, hace nada» / 刚才 «hace un momento»
  - 回 / 回去 "to go back (there)"
  - 进 / 进来 "to come in (here)"
  - 女人 / 女 «femenino»
  - 口 / 嘴 «boca (palabra de diario)»
  - 高兴 / 开心 «feliz, pasarlo bien»
  - 连 «hasta, ni siquiera (连…都)» / 甚至 «incluso, es más»

### Chinese I am unsure about (for the reviewer)

1. **Pinyin:**
   - 看来 kàn lái (full) against kàn lai.
   - 好好 hǎo hǎo against the colloquial hǎo hāor.
   - 主意 zhǔ yi (Beijing often zhú yi).
   - 整个 zhěng gè (full 个).
   - 闭上 bì shang (neutral, like 关上).
2. **呆 as "stay"**: 现代汉语词典 lists 呆 = 待 (dāi) for "stay", and subtitles use it that way. Please confirm that keeping both 呆 (480) and 待 (551) is right, and that the meaning «quedarse (= 待); atontado» is fair. If not, 呆 could move to the exclusions as a variant spelling of 待.
3. **Naturalness:**
   - 我心跳得好快！ for 跳.
   - 你第几次来中国？ translated as «¿Cuántas veces has venido ya a China?»
   - 我们四个人。 as the answer to 几位？
   - 你就在这儿呆着。
   - 现在人们都用微信。 (人们 is a little written).
   - 你参加比赛吗？
   - 我们跳个舞吧？ (a 吧 suggestion with a question mark).
   - 这个怎么卖？ translated «¿A cuánto está esto?» / "How much are you selling this for?"
   - 你嘴真甜！ «¡Qué zalamero eres!»
4. **Notes with claims to verify:**
   - 女: a kneeling woman in oracle bone script.
   - 高: a drawing of a tall tower (说文 象台观高之形).
   - 睡: 目 + 垂 (说文 从目垂).
   - 闭: first meant "shut the door" (说文 阖门也).
   - 歌: 欠 is a person with an open mouth.
   - 发 / 髮 merged in simplification.
   - 美国: 美 echoes "A-me-rica".
   - 春晚 is "one of the most watched broadcasts in the world".
   - 讲 is used for "speak" in the south (讲中文).
   - 动物 literally "moving thing".
   - 电影 literally "electric shadows".
   - 小心 literally "small heart".
   - 酒店 literally "wine shop".
   - The memory aids framed with «piensa en» / "think of": 抓, 忘, 笑, 疯, 床, 连, 故事, 结果.
5. **Exclusions most likely to be challenged:** 或许 and 失去 (both do occur in speech), and 调查.

### Verification

- `npx vitest run src/content`: 2369 tests pass, including every e4 item and entry.
- `npx tsc --noEmit -p .`: clean.
- **`npm run check`, the build and the smoke test were not run**, as the order says.

### Fixes applied (run D)

After "Language review D", per the coordinator's instructions.

- **Findings 1–5: new examples, used exactly as the reviewer proposed.** The old sentences were removed.
  - 跳 → 他跳得很高。
  - 久 → 我们很久没见了。 The note now carries 好久不见.
  - 马 → 这匹马好漂亮！ It still uses the course id `ma3`, and has the optional sentence note on 匹.
  - 球 → 把球给我！
  - 发 → 你发个地址给我吧。
- **Finding 12:** I took the fallback for 换: 我想换个房间。 It is about as useful for a traveller as 我想换钱, and it is safe on segmentation. 我想换钱 was removed.
- **Findings 6–10 applied as written:**
  - the 绝对 note is now framed as a memory aid;
  - the 晚 note now says the learner will meet 晚安 later;
  - the 改变 note's Spanish now says «por sí solo»;
  - 表现's en meaning is now "to behave; to do (well or badly)";
  - 他终于出现了 is now «¡Por fin ha aparecido!».
- **Finding 11:** not changed in content. The coordinator fixed it in the engine.
- **All style suggestions applied:**
  - **Translations:** 这个怎么卖 "How much for this one?"; 今天特别冷 "It's really cold today."; 是男的还是女的 «¿Era un hombre o una mujer?» / "Was it a man or a woman?"; 你第几次来中国 "…to China now?"; 我没有选择 «No me queda otra.»
  - **参加:** new sentence 你要参加比赛吗？ (`s-ni-yao-canjia-bisai-ma`), which replaces `s-ni-canjia-bisai-ma`.
  - **Meanings:** 主意 «idea (de qué hacer)» / "idea (what to do)"; 看来 "apparently, so it seems"; 妻子 and 丈夫 marked «(formal)» / "(formal)"; 拜托 en "I'm asking you! (a favor); come on!"; 从来 «desde siempre; nunca (con 不/没)» / "always, all along; never (with 不/没)".
  - **闭:** the note drops 闭嘴, which 嘴's note already gives, and keeps the door story.
- **Segmentation:** every new sentence was rechecked against the full SUBTLEX-CH-WF list (2- to 4-token joins, any count). No join touches an entry word. The remaining joins are transparent combinations or artefacts, which stay under the coordinator's rule: 在|家, 我|会, 个|人, and joins with under 15 occurrences.
- **Checks:**
  - All new ids were grepped across `src/content/`; each is used only in e4.
  - No meaning duplicates another word item's.
  - `npx vitest run src/content`: 2727 pass.
  - `npx tsc --noEmit -p .`: clean.

## Result F (ranks 701–850)

_Appended by run F (`lesson-author`). File: `src/content/essentials/e6-ranks-701-850.ts`. Chinese not verified: waiting for `linguist-reviewer`._

### Counts

| | |
| --- | --- |
| Ranks covered | 150 (701–850), each an entry or an exclusion |
| Entries | **120** |
| of which course words | 6: 昨天 `zuotian`, 口 `kou`, 日 `ri`, 六 `n6` (new examples), 星期 `xingqi` (own example now), 生日 `shengri` (seed kept) |
| New word items | **114** |
| New sentence items | **119**: one per new word, plus the four course words without a usable sentence and 星期 |
| Course sentences reused | 1: 明天是我生日！ for 生日 (seed) |
| Exclusions | **30** (20%) |

Inside e6, no two entries share an example.

### Seeds and course words

- **星期** (812) no longer shares 今天星期五 with 五. Its example is the new `s-jintian-xingqi-ji` 今天星期几？.
- **生日** (822) keeps its seed 明天是我生日！.
- **昨天** → 你昨天怎么没来？ (`s-ni-zuotian-zenme-mei-lai`).
- **口** → 你家有几口人？ (`s-ni-jia-you-ji-kou-ren`). The course meaning is «boca» / "mouth" only, so the sentence carries a note: 口 counts family members.
- **日** → 今天是五月一日。 (`s-jintian-shi-wu-yue-yi-ri`). The sentence note says speech uses 号 and 日 is the written form.
- **六** → 我们六点见。 (`s-women-liu-dian-jian`).

### Exclusions (30)

| Rank | Word | Reason |
| --- | --- | --- |
| 702 | 性 | Mostly a bound suffix (可能性, 重要性) or "sex" in film dialogue; no natural beginner sentence with it as a token |
| 707 | 记录 | Mostly police and film "records". The everyday "write down" is 记 (725); the sports "record" is properly 纪录 |
| 709 | 老兄 | Film artefact ("buddy, pal"), like 伙计 (251) |
| 722 | 并且 | Formal connector; the spoken equivalent is 而且 (212) |
| 724 | 对于 | Formal preposition; speech uses 对 (36) and 对…来说 (359) |
| 728 | 开枪 | Film artefact ("open fire") |
| 735 | 死亡 | Formal and film register; the spoken word is 死 (103) |
| 737 | 拥有 | Formal; the spoken equivalent is 有 (11) |
| 738 | 警 | Segmentation fragment (警官, 警探); the word is 警察 (318) |
| 748 | 阻止 | Film artefact ("we have to stop him"); everyday speech uses 别 or 拦 |
| 757 | 克 | Mostly a transliteration fragment of names (马克, 克拉克); for food, people say 斤 |
| 760 | 耶 | Interjection "yay" and fragment of 耶稣; English-film filler |
| 770 | 凶手 | Crime-film vocabulary (named in the policy) |
| 781 | 滚 | Rude ("get lost!"), an insult |
| 782 | 谋杀 | Crime-film vocabulary (named in the policy) |
| 788 | 子 | Bound suffix (孩子, 桌子), not a word on its own |
| 793 | 底 | Bound form: lives in 到底 (350), 月底, 底下; no natural sentence with 底 as its own top-2000 token |
| 796 | 情 | Bound form (事情, 感情, 情况) |
| 808 | 人类 | Documentary and science-fiction register ("humanity"); everyday speech uses 人 |
| 809 | 冲 | Film "charge!/rush!"; the everyday senses (冲澡, 冲咖啡) need words outside the list |
| 815 | 毁 | Film "destroy"; everyday speech uses 弄坏 or 坏了 |
| 821 | 屁股 | Everyday "bottom" (not vulgar in Chinese), but inflated by dubbed insults ("kick your ass"); low priority for a learner |
| 824 | 否则 | Formal connector; the spoken equivalent is 不然 (1109) |
| 830 | 神 | Film artefact (dubbed "God", "gods"), like 上帝 (257) |
| 832 | 操 | Profanity |
| 838 | 法官 | Courtroom-film vocabulary ("judge") |
| 841 | 自 | Bound or written form ("from"); lives in 自己 and 来自 (710) |
| 845 | 投票 | Election and TV-contest vocabulary, rare in a learner's daily life |
| 847 | 手术 | Medical-drama vocabulary ("surgery"); 医院 and 医生 cover the everyday need |
| 850 | 知 | Bound or written form; the spoken word is 知道 (23) |

**Borderline exclusions** the reviewer may want back: 记录, 阻止, 克, 底, 冲, 毁, 神, 投票, 手术, 人类.
**Borderline inclusions** ("when unsure, include"): 系统 (系统坏了, heard at banks and ticket counters), 选手 (TV contests, sport), 报告 (work), 鬼, 命, 傻, 有关, 集 (TV episodes).

### Readings chosen for polyphonic and risky characters

| Item | Reading | Why |
| --- | --- | --- |
| 睡觉 `shuijiao` | shuì jiào | 觉 = jiào; the note contrasts it with jué in 觉得 |
| 头发 `toufa` | tóu fa | Neutral 发, as e3's sentence 她的头发很长 already writes it. In 发信息 (`s-wo-gei-ni-fa-xinxi`) 发 is fā |
| 随便 `suibian` | suí biàn | 便 = biàn, not pián (便宜) |
| 那种 `nazhong` | nà zhǒng | 种 = zhǒng, as in e3's 这种 |
| 藏 `cang-hide` | cáng | The note gives zàng (西藏). No `say`: I found no common single-reading cáng homophone. TTS should default to cáng, but please check the word card |
| 兴趣 `xingqu` | xìng qù | 兴 = xìng, as in 高兴 |
| 干吗 `ganma` | gàn má | CC-CEDICT gan4 ma2; matches e2's note on 干嘛 (má). A TTS voice may read the card as gān ma |
| 系统 `xitong` | xì tǒng | 系 = xì, not jì (系鞋带) |
| 精神 `jingshen` | jīng shen | Taught as "energy, liveliness" (没精神), where the second syllable is light (XDHC jīng·shen). The note gives full-tone shén for "spirit, mind" |
| 道 `dao-measure` | dào | Measure word for dishes and questions |
| 一 sandhi | yí bù yí bù, yí tào, yí ge, yí xià; yì shēng, yì zhí | In the date 五月一日 it stays yī |
| 不 sandhi | bú yòng, bú zài (不再, 不在), bú qù, bú cuò; bù hǎo, bù xiǎng, bù shuō, bù zhī dao, bù xǐ huan | |
| 过 in 我从没吃过这个 | guo | Matches e1's `guo-ever` |

**Neutral tones chosen:** 太太 tài tai, 聪明 cōng ming, 休息 xiū xi, 头发 tóu fa, 姑娘 gū niang, 钥匙 yào shi, 哥哥 gē ge, 试试 shì shi, 精神 jīng shen; in sentences 厉害 lì hai, 帽子 mào zi, 桌子 zhuō zi, 房子 fáng zi, plus the course's 知道 zhī dao, 晚上 wǎn shang, 喜欢 xǐ huan, 漂亮 piào liang, 多少 duō shao, and e2's 回来 huí lai.

**Full tones kept:** 后面 hòu miàn and 下面 xià miàn (to match e3's 里面 lǐ miàn and e5's 上面 shàng miàn; XDHC has hòu·mian, xià·mian), 带来 dài lái, 照顾 zhào gù, 实际上 shí jì shàng, 关心 guān xīn.

`say` is not set on any e6 item. No e6 word is a neutral-tone particle.

### Token splits

I checked every pair, triple and quadruple of adjacent tokens against the top 2000. The only join that is a listed word is 我|会 in `s-wo-hui-yizhi-zai-ni-shenbian` (我会 #1964). Review A called 我会 a segmentation artefact. It does not touch the entry word 身边. Other splits to confirm: 越|快|越|好, 几|号|线, 花|光|了, 门|外, 一|步|一|步|来, 说|一|声, 五|月|一|日, 一|套|房子, 看|了|三|遍.

### Clashes with other runs

- `s-zhu-ni-chenggong` 祝你成功！ was also written by run D (for 成功). I changed my 祝 example to 祝你玩得开心！ (`s-zhu-ni-wan-de-kaixin`).
- Near copies avoided:
  - 从没: D's 从来 has 我从来没去过中国, so mine is 我从没吃过这个。
  - 昨天: E's 昨晚 has 昨晚你去哪儿了, so mine is 你昨天怎么没来？
  - 放松: E's 紧张 has 别紧张！, so mine is 周末我想放松一下。
  - 祝: E's 快乐 has 生日快乐, so 祝 does not use it.
  - 包, 头发, 画, 甜, 另外, 不再, 丢, 小孩: each was moved off a pattern that already exists in e1–e5 (这个多少钱, 我不能喝酒, 我要一杯茶, 我的手机被偷了 and others).
- My word id `xiangxiang` (想象) clashed with run G's `xiangxiang` (想想). I renamed mine to **`xiangxiang-imagine`**.
- Ids, meanings and sentences were checked by script against the course and e1–e7 as they stood at 14:16, with e7 filled in. There are no duplicate ids in `src/content`. No sentence repeats one in another file, and none is a near copy of an e7 sentence. Run D, E or G may still change their files after this, so re-run the duplicate-id grep at merge.
- No e6 word has an es or en meaning identical to another word item's. Close pairs on purpose: 声 «voz, ruido» against e5 声音 «sonido; voz»; 睡觉 «dormir; irse a la cama» against e4 睡 «dormir»; 抓住 «atrapar, agarrar sin soltar» against e4 抓 «agarrar, pillar»; 怕 «tener miedo de, temer» against e4 害怕 «tener miedo»; 外 «fuera de; extranjero» against e5 外面 «fuera» (changed after review F); 面 «fideos; cara, lado» against course 面条 «fideos» and e5 脸 «cara».

### Chinese I am unsure about (for the reviewer)

1. **带来 `dailai` dài lái.** Full tone, because 带来好运 is the "bring about" sense (CC-CEDICT dai4 lai2). WO-016 writes directional complements with a light 来. Make it dài lai if you prefer consistency.
2. **后面 / 下面 with full miàn.** This matches 里面 and 上面. XDHC writes them light.
3. **精神 `jingshen` jīng shen** with the meaning «energía, vitalidad», and the example 我今天没精神。
4. **聪明 cōng ming** (light; CC-CEDICT cong1 ming5, XDHC cōng·míng) and **实际上 shí jì shàng**.
5. **Naturalness:**
   - 他命真好。 («Ha nacido con estrella.»)
   - 别气了。 (I chose it over 别生气了 to show 气 alone)
   - 系统坏了。
   - 这家店不错。 (店 for a restaurant or shop)
   - 你给我带来了好运！
   - 我本来不想来。
   - 他突然不说话了。
   - 冷静点儿！
   - 我在门外等你。
   - 你家小孩几岁了？
   - 我会一直在你身边。
6. **日 with 今天是五月一日。**
   - 一 is written yī in the date.
   - The sentence note says speech uses 号.
   - The reviewer may prefer another example. Every spoken use of 日 that I found is inside a longer word (生日, 日本, 星期日), and those are not top-2000 tokens, or are other entries.
7. **口 with 你家有几口人？** The example shows the measure-word use, not the course meaning «boca». There is a sentence note. Alternatively, the course owner could widen the course meaning.
8. **点儿 `dianr` diǎn r**, following the course's 哪儿 nǎ r. Meaning «un poco (más)» / "a bit (more)", next to course 一点 «un poco».
9. **Notes stated as fact. Please check each:**
   - 甜: 说文 从甘从舌
   - 休: 人依木
   - 付: 说文 从寸持物对人
   - 祝: 礻 altar; 说文 祭主赞词者
   - 船: 舟 a boat pictograph
   - 脚, 腿: ⺼ = flesh
   - 病: 疒 pictures a bed
   - 线: 纟 silk
   - 面 / 麵 merged in simplification
   - 酷: a loan from English "cool", earlier "cruel, extreme" as in 残酷
   - 礼物: 送钟 sounds like 送终
   - 钥匙: counted with 把
   - 加油: literally "add oil"
   - 咖啡: the 口 on each character often marks a borrowed sound
   - 选手: 手 = skilled person, as in 歌手
   - 啥: northern and colloquial
   - 姑娘: "a little more northern" than 女孩, as a tendency
10. **Notes framed as memory aids ("piensa en…" / "think of…"):** 聪 (耳, sharp hearing), 犯 (犭), 碰 (石), 梦 (夕), 哭 (two 口), 腿 (退, mainly phonetic), 飞 (a wing), 怕 (忄, where fear is felt).
11. **太太:** the note says it is more formal than 老婆.

### Verification

- `npx vitest run src/content`: 2727 tests pass, with all seven essentials files as they stood at 14:16.
- `npx tsc --noEmit -p .`: clean.
- **`npm run check`, the build and the smoke test were not run**, as the order says.

### Fixes applied (run F)

**Language review F: all 13 findings applied as written.**

1. 信息: new note.
2. 除非: new note.
3. 酷: new note.
4. 病: new note.
5. 多久: note.es now says «hora del reloj».
6. 本来: meaning.es is «en un principio, al principio», and its sentence is «En un principio no quería venir.»
7. `s-xiexie-guanxin`: en is "Thanks for caring!"
8. 礼物: note.es now says «reloj de pared o de mesa».
9. 声: the new example is 小点儿声！ (`s-xiao-dianr-sheng`). `s-dao-le-gen-wo-shuo-yi-sheng` is removed, and the note now says just «= avisar» / "= to let someone know".
10. 啥: meaning is «¿qué? (coloquial)» / "what? (casual)", with the new note.
11. 带来: meaning is «traer; dar (suerte, problemas)» / "to bring; bring about".
12. 屁股: exclusion reason rewritten above.
13. Audio risk: nothing to change in content. It is left for the device test.

The reason for excluding 克 is also rewritten above.

**Style suggestions applied:**
- 干吗 → 你干吗不早说？ (`s-ni-ganma-bu-zao-shuo`), so it is no longer a near copy of e7's 你在干什么.
- 鬼 → 你怕鬼吗？ (`s-ni-pa-gui-ma`), so it no longer asks the same thing as e7's 鬼真的存在吗.
- 终于: meaning.es «por fin».
- 店: «Este sitio no está nada mal.»
- 画: the sentence now ends in ！, and es and en are exclamations.
- 姑娘: en "young woman, gal".
- 选手: en note "in sports".
- 套: en "set (measure word)".
- 小孩: «tu niño».
- 那天: note «Va delante del verbo…».
- 必要: note «Sobre todo con 没» / "Mostly with 没 (and in 有必要吗？)".
- 突然: note «¡qué repentino!».
- 扔: «Tíralo a la basura.»
- 加油: en "go for it!; to refuel".
- 经历: note on 经验 as know-how.

**Style suggestion skipped:** 这部电影 for `s-zhege-dianying-wo-kan-le-san-bian`. With 部 the sentence would have 8 tokens, over the brief's limit of 7. The review accepts 这个电影 as fine in speech.

**Coordinator's change:** 外 `wai-outside` now has the meaning «fuera de; extranjero» / "outside of; foreign". The note says that plain «fuera» / "outside" is 外面. I checked this meaning by script against every word item in `src/content/`: no identical es or en.

**Joins checked against the full SUBTLEX-CH list** (99,121 words, not only the top 2000), pairs to quadruples:
- Four joins swallow an entry word. All four are transparent: 坐|船 (坐船), 五月|一|日 (一日, the date), 门|外 (门外), 六|点 (六点, like 三点).
- The other joins do not touch the entry and are also transparent: 这家, 你家, 在家, 五月, 八点, 想来, 我会 and similar.
- No lexicalised join hides an entry word.

**Ids:** no duplicate ids in `src/content`. Tests: `npx vitest run src/content` 2727 pass, and `npx tsc --noEmit -p .` is clean.

## Result G (ranks 851–1000)

_Appended by run G (`lesson-author`). File: `src/content/essentials/e7-ranks-851-1000.ts`. Chinese not verified: waiting for `linguist-reviewer`._

### Counts

| | |
| --- | --- |
| Ranks covered | 150 (851–1000) |
| Entries | **120** |
| of which course words | 2: 十 `n10` (865) and 火 `huo` (882), each with a new sentence |
| New word items | **118** |
| New sentence items | **120**, one per entry; no entry shares an example, inside e7 or with another file |
| Exclusions | **30** (20%) |

- The file arrived with no seeds: the only course words in range are 十 and 火, and neither has a usable course sentence.
- **Self-check, by script, against all seven essentials files and the course:**
  - every comment's rank and hanzi match `FREQUENCY_WORDS`, and every comment's sentence matches its item;
  - no id of mine exists elsewhere;
  - no sentence of mine has the same hanzi as another sentence;
  - no word meaning of mine is identical, in es or en, to another word item's;
  - every token is a course word or a top-2000 word, and no adjacent pair or triple of tokens is a top-2000 or course word (so the splits match SUBTLEX-CH);
  - syllable count matches character count.
- **Clashes found and fixed:**
  - My first id for 想想, `xiangxiang`, was taken by run F for 想象. I renamed mine `xiangxiang-think`.
  - 不是 is not a SUBTLEX word: I split 这不是理由 as 这 / 不 / 是 / 理由.
  - 收 at first had es «recibir, aceptar», too close to 收到 «recibir» (e5) and 接受 «aceptar» (e4). It is now «aceptar, cobrar; recoger» / "to accept, take; to put away".

### Exclusions (30)

| Rank | Word | Reason |
| --- | --- | --- |
| 854 | 武器 | Film and crime vocabulary ("weapon") |
| 864 | 以及 | Written connector; spoken equivalents 和, 还有 |
| 876 | 显然 | Written "obviously"; the spoken equivalent 明显 (940) is listed |
| 877 | 局 | In subtitles mostly 警察局 / 调查局 (police bureau, FBI); the game sense 一局 is rare for a learner. Borderline |
| 895 | 犯罪 | Crime vocabulary |
| 898 | 白痴 | Insult (policy 1) |
| 908 | 案 | Crime vocabulary; the spoken word is 案子, and it is crime-only too |
| 913 | 行为 | Formal ("conduct, behaviour"); in speech 表现 or 这样做 |
| 915 | 边 | Bound form: the spoken words are 这边, 那边, 旁边 and 一边, all listed. Lone 边 needs a compound I could not split as SUBTLEX does |
| 930 | 尔 | Transliteration fragment of names (…尔) |
| 944 | 同性恋 | Frequency inflated by American film and TV dialogue; not a beginner word. Neutral term, not a slur. **Reviewer: confirm the exclusion** |
| 947 | 线索 | Crime vocabulary ("clue") |
| 951 | 正确 | Formal "correct"; in speech 对 (36) |
| 955 | 砸 | Action-film verb ("smash"); the everyday 搞砸 is a different token |
| 962 | 似乎 | Written "seem"; the spoken equivalent 好像 is listed |
| 964 | 力量 | Abstract "power, force", inflated by action and fantasy films; physical strength in speech is 力气 |
| 965 | 命令 | Military and film vocabulary ("order, command") |
| 967 | 提供 | Formal "provide"; in speech 给 |
| 968 | 威胁 | Film and crime vocabulary ("threaten") |
| 977 | 感 | Bound form (感觉, 感到, 好感, 安全感); 感觉 and 感到 are listed |
| 979 | 战争 | Film artefact ("war") |
| 981 | 杀死 | Film artefact ("kill"), like 杀 |
| 982 | 其 | Written pronoun; listed in WO-014's policy |
| 986 | 杀人 | Film and crime vocabulary |
| 989 | 失踪 | Crime vocabulary ("go missing") |
| 991 | 真相 | Crime and drama vocabulary ("the truth of the case"); in speech 实话, 真的 |
| 992 | 法律 | Courtroom vocabulary ("law") |
| 996 | 阿 | Prefix and transliteration fragment (阿姨, names) |
| 997 | 主 | Bound form (主意, 主人, 主要) and, alone, "the Lord" in films |
| 1000 | 使用 | Formal "use"; in speech 用 |

**Borderline words I kept** (the policy says "when unsure, include"): 撒谎 (everyday "lie"), 存在, 混 (taught through the friends' greeting 你最近混得怎么样？), 治疗, 组织 (as "organise a party"), 意识 (through 意识到), 研究, 利用 (example in the neutral sense "make good use of"), 恨, 政府.

### Readings chosen for polyphonic and risky characters

| Item | Reading | Why |
| --- | --- | --- |
| 假 `jia-fake` | jiǎ | "Fake", the commoner use as a lone token. The note gives jià (放假, holidays). `say: '甲'` (single reading jiǎ), so a lone 假 is not voiced jià |
| 处 in 到处 | chù | Place. The note says so; chǔ (处理) is not mentioned |
| 重 in 严重 | zhòng | The note says so. chóng is not used |
| 干 in 干什么 | gàn | As in e2's 干 `gan-do` |
| 得 in 混得怎么样 | de | Complement marker |
| 只 in 这只狗 | zhī | Measure word for animals. 只 is e1's word (zhǐ), so this is a token, not an entry |
| 倒 in 别倒了 | dào | "To pour". dǎo (fall over) is the other reading |
| 卡 `ka-card` | kǎ | qiǎ (stuck, 卡住) is not mentioned |
| 吓 `xia-scare` | xià | hè (恐吓) is literary. No `say` |
| 答应 `daying` | dā ying | 答 is dā in this word, not dá; neutral 应, as in CC-CEDICT |
| 生意 `shengyi` | shēng yi | Neutral 意, as in CC-CEDICT and 现代汉语词典 |
| 老婆 `laopo` | lǎo po | Neutral 婆 |
| 差不多 `chabuduo` | chà bu duō | Neutral 不. 差 = chà, not chā or chāi |
| 一会儿 `yihuir` | yí huì r | 一 with its changed tone before huì; 儿 written `r` as in the course's 哪儿 nǎ r. Beijing speakers also say yì huǐr |
| 事儿 `shir` | shì r | Same 儿 spelling |
| 想想 `xiangxiang-think` | xiǎng xiang | Neutral second syllable, like 看看 kàn kan |
| 比较 `bijiao` | bǐ jiào | Standard. bǐ jiǎo is heard but non-standard |
| 一 sandhi | yì yǎn, yì tái, yì gēn, yì shuāng, yì mǐ, yì diǎn; yí xià, yí ge, yí huì r | |
| 不 sandhi | bú shì, bú ràng, bú hèn; bù chéng rèn | |

### Chinese I am unsure about (please check)

1. **Tones I am not sure match the app's family spelling:**
   - 记住 `jì zhù`: full tone, as in CC-CEDICT. The resultative 住 is often light in speech.
   - 放下 `fàng xià` and 剩下 `shèng xià`: full tones, as in CC-CEDICT. The brief makes *directional* 下来 neutral; these are single-syllable complements, and I kept the dictionary form.
   - 位置 `wèi zhì`: 现代汉语词典 has wèi·zhì, and some learner dictionaries give wèi zhi.
   - 意识 `yì shí`: some dictionaries give yì shi.
2. **Naturalness:**
   - 能用卡吗？ for "can I pay by card?". 能刷卡吗？ is more common, but 刷卡 is not a top-2000 word, so it would fail the gate as one token and be mis-split as two.
   - 酒店就在城市中心。 People usually say 市中心, but SUBTLEX probably segments 市中心 as one word, so 中心 would not be its own token. Is 城市中心 acceptable, or should 中心 be excluded?
   - 我到处找你！ Is it natural without 呢 or 在?
   - 帮我搬一下。 (help me move this): natural?
   - 这些全部给你。 Natural, or is 这些都给你 so much more usual that 全部 sounds forced?
   - 他一根头发都没有。 For a bald man: natural?
   - 我想交个中国朋友。: 交 with 个 and no 一.
   - 他一米九。 Height with no verb: I believe it is the everyday form.
   - 别倒了，满了！ When someone keeps pouring.
   - 照我说的做。 Natural, though it is film-flavoured.
3. **Translations:**
   - 我住在三楼。 is translated «Vivo en el segundo.» (Spain counts from the planta baja) and "I live on the third floor." (the US counts like China). The sentence has a note to explain this. Is a sentence note acceptable here?
   - 打扰一下。 = «Disculpe.» / "Excuse me."
   - 老板，买单！ = «¡Jefe, la cuenta!», which is what a Spaniard says in a bar. en "Boss, can we get the check?"
   - 合作愉快！ = «¡Un placer trabajar juntos!» / "A pleasure doing business!"
4. **Notes stated as fact (please verify):**
   - 卡: borrowed from English "card".
   - 照: 灬 (fire), first sense "to shine on".
   - 笔: simplified form ⺮ + 毛.
   - 秒: first sense "awn of grain" (Shuowen 禾芒也).
   - 影响: literally "shadow and echo".
   - 誓 with 言; 府 and 座 with 广; 脱 with 月 = flesh; 病 and 疗 with 疒; 组 and 织 with 纟; 混, 洗 and 满 with 氵; 恨 with 忄; 热 with 灬.
   - 首 = head; 新闻's 闻 = hear; 未来 = "not yet come"; 存 = keep; 研 = grind.
   - 一楼 is the ground floor in China.
   - 朝阳区 is a district of Beijing.
   - 城 = city wall, 市 = market. The picture of an old town is framed as one.
5. **Notes framed as memory aids:** 忘 (亡 over 心), 组 (纟 as a bundle), 交 ("cross"), 双 (two hands 又), 吓 (口 + 下), 撞 (扌 + 童), 妹 (女 + 未). In 吓, 撞 and 妹 the right-hand part is a sound component.
6. **Deliberate near pairs.** None is identical, but please check that they do not blur:
   - 有意思 «interesante» / "interesting" against e5's 有趣 «interesante, curioso» / "interesting, amusing";
   - 那时 «por aquel entonces» against e4's 当时 «en aquel momento»;
   - 一会儿 "a while, a bit" against e2's 一下 "a moment, a bit";
   - 忘记 «olvidarse de» against e4's 忘 «olvidar»;
   - 记住 against e3's 记得.
7. **Audio.** 假 alone has `say: '甲'`. 吓 (xià/hè), 卡 (kǎ/qiǎ) and 只 in 这只狗 should be voiced correctly by default, but please include them in the device test.

### Verification

- `npx vitest run src/content`: 2727 tests pass, with all seven essentials files as they stood at 14:17.
- `npx tsc --noEmit -p .`: clean.
- **`npm run check`, the build and the smoke test were not run**, as the order says.

### Fixes applied (run G)

Applied after "Language review G". Only `e7-ranks-851-1000.ts` was edited.

- **Findings 1–13: all applied as written.**
  - New examples, with the old sentences removed:
    - 事儿 → 这事儿不怪你。 (`s-zhe-shir-bu-guai-ni`)
    - 日子 → 日子过得真快。 (`s-rizi-guo-de-zhen-kuai`)
    - 楼 → 你住几楼？ (`s-ni-zhu-ji-lou`), with no sentence note
    - 号码 → 我换号码了。 (`s-wo-huan-haoma-le`)
    - 跳舞 → 你会跳舞吗？ (`s-ni-hui-tiaowu-ma`)
    - 电脑 → 我爸不会用电脑。 (`s-wo-ba-bu-hui-yong-diannao`)
    - 比较 → 这个比较贵。 (`s-zhege-bijiao-gui`)
  - New meanings: 干什么, 想想, 支 (also a new note), 答应 and 记住 (also a new note).
  - Other wording: the en of 记住我的话, and the notes of 台 and 严重.
- **Finding 14 (audio of 别倒了，满了！): not applied.** The reviewer's replacement, 酒店都满了。, applies only if a device test voices 倒 as dǎo. No device test has been run, so the sentence stays.
- **Style suggestions applied:**
  - 全部's note.en now says "I ate it all".
  - 收 is now «cobrar, aceptar; recoger» / "to take (payment), accept; to put away".
  - 一会儿's en is now "a little while".
  - 理由's en is now "excuse, reason", in the same order as the es.
  - 照's note now gives the taught sense «según» / "as".
  - 比较's note now says it softens only when nothing is compared.
  - 你最近混得怎么样？ is now «¿Qué tal te va últimamente?».
  - 弟弟's example is now 我弟弟比我高。 (`s-wo-didi-bi-wo-gao`).
- **Style suggestions not applied:** 让我看一眼 and 别担心未来, which the reviewer marked acceptable without proposing a change. The optional 我到处找你呢 was in the answers, not the style list, so I left it.
- **Splits.** I checked the eight new sentences against the full SUBTLEX-CH-WF list. The only listed spans are 比我 and 不会, and neither touches its entry word.
- **Cleanup.** No unused sentences remain. A script check against all of `src/content/` found no duplicate ids, no identical es or en meanings, and no mismatched entry comments. 120 entries, 118 words, 120 sentences.
- `npx vitest run src/content`: 2727 pass. `npx tsc --noEmit -p .`: clean.

## Language review E

_`linguist-reviewer`, separate run. File reviewed: `src/content/essentials/e5-ranks-551-700.ts`. Read-only on content; this section is my only edit._

### Verdict: **changes required**

No wrong hanzi, no traditional or Japanese forms, and no wrong dictionary tone. Every 不/一 tone change and every neutral syllable is written correctly and matches the spelling of the same word elsewhere in `src/content/`. The fixes are small:

- two meanings whose es and en say different things (findings 1 and 2);
- two British spellings in English notes (finding 3);
- one reading that the sentence audio will contradict (finding 4, 血);
- three items worth a second look (findings 5–7).

Once they are applied, I re-check only the changed items.

### Scope checked

- **117 new word items.** For each: hanzi, pinyin, meaning es/en, note es/en, `say`.
- **120 new sentence items.** For each: hanzi, pinyin (bù/bú, yì/yí, neutral tones, capitals), tokens, translation es/en, naturalness, and whether it shows its word in its main use. This includes the three new sentences for the course words 没关系, 早上 and 二.
- **124 entries.** I checked by script that they follow `FREQUENCY_WORDS` 551–699 in strict order, that each example has its word as a token, and that the 26 missing ranks are exactly the 26 exclusions listed. The four seeds (往, 五, 分, 半) are unchanged. 半 still shares 现在三点半 with e1 点, and 往 shares 往左走 with e1 走; there is no better course sentence for either, so this is acceptable.
- **Segmentation.** I scripted every pair, triple and quadruple of adjacent tokens against the top 2000, the course words and every Essentials word. None is a listed word. 一万, 一次, 一句, 二楼, 糟了, 去过, 几个, 两个 and 流血 are not top-2000 words, so the splits are right.
- **Pinyin consistency.** I compared every token's pinyin with the word item for the same hanzi across the course and all seven essentials files. The only differences are the expected tone changes (一 yí/yì, 个 ge).
- **Meanings.** No e5 word item has an es or en meaning identical to any other word item in `src/content/` (course, e1–e7 as they stood at 14:16). Overlaps with other runs are in the style list.
- **The five `say` overrides.** 待→呆 dāi, 倒→到 dào, 教→交 jiāo and 重→众 zhòng are correct: each is a single-reading homophone with the same tone. 血→写: see finding 4.
- **Exclusions.** I agree with all 26 (see the answer to Q2).
- **Gate.** `npx vitest run src/content`: 2727 pass.
- **Sources.** CC-CEDICT (MDBG) for 看上去, 流血 and 血; 说文解字 for the character notes; 人民日报 海外版 "杜老师语文信箱", 2024-11-09, for the xiě/xuè rule; GB/T 16159-2012 for capitals.
- **Not verified: real TTS output.** I could not run the voices from here.

### Findings

1. **`jianzhi` 简直: es and en say different things.** **likely**
   - es «es que…, francamente» / en "simply, just (exaggerating)". «Francamente» means "frankly", which 简直 does not mean, and en has nothing like it.
   - Replace the meaning: es `es que…; prácticamente (exagerando)`, en `simply; practically (exaggerating)`.
   - «es que…» fits the note's example (简直不敢相信 = «es que no me lo puedo creer»). «prácticamente» covers 简直像个孩子. I avoided «sencillamente» because 简单 «sencillo» would sit next to it as a button.
2. **`you-up-to` 由: es and en say different things.** **likely**
   - «a cargo de» means "in charge of". "up to (someone)" means "it is their decision". The example 由你决定 = «tú decides» is the second.
   - Replace meaning.es with `en manos de (alguien)`. en stays `up to (someone)`.
   - The note can stay.
3. **British spelling in two English notes.** The course writes American English (e1/e2 use "favor"). **certain**
   - `bangmang` note.en: `do me a favour` → `do me a favor`.
   - `hei-black` note.en: `It is the colour of soot` → `It is the color of soot`.
4. **`xie-blood` 血 and `s-ni-liu-xie-le` 你流血了: the sentence will be heard as xuè.** **likely**
   - The rule the author followed is real: standalone 血 in speech is xiě, as in 流了一点儿血 (人民日报 海外版, 杜老师语文信箱, 2024-11-09, which follows 现代汉语词典).
   - But 流血 is itself a dictionary word, and dictionaries give it as liú xuè (CC-CEDICT 流血 liu2 xue4). The example puts 流 and 血 side by side, so it is that word.
   - TTS reads the sentence from its hanzi, and `say` cannot reach a sentence. A voice will almost certainly say liú xuè while the screen shows liú xiě. The word card says xiě only because of `say: '写'`.
   - xuè is also the reading in HSK, in CC-CEDICT's headword, and in what every TTS voice says by default. It is never wrong, only more formal.
   - Fix:
     - word pinyin `xuè`; remove `say`
     - note es `Se lee xuè. Al hablar, cuando va sola, también oirás xiě: 流了点儿血 = ha sangrado un poco. 流血 = sangrar; 血型 = grupo sanguíneo.`
     - note en `Read xuè. In casual speech, on its own, you will also hear xiě: 流了点儿血 = bled a little. 流血 = to bleed; 血型 = blood type.`
     - sentence pinyin `nǐ liú xuè le`
     - Both ids can stay, or become `xue-blood` and `s-ni-liu-xue-le`. Nothing has shipped, and no other file refers to them.
   - If you would rather keep xiě, the sentence must show 血 on its own, the way the colloquial rule needs: for example 他流了很多血。 (`['他', '流', '了', '很多', '血']`, `tā liú le hěn duō xiě`; 很多 is #254, 流 #1621, no join is listed). Even then a voice may say xuè, so a device test is required before shipping.
5. **`huidao` 回到: the example does not show the meaning on the button.** **worth a second look**
   - The meaning is «volver a (un sitio)», and the note says «detrás va el destino». The example 我想回到过去 goes back to a time, not a place. The sentence itself is natural, and reading 想 as a wish is fair.
   - The main use of 回到 is 回到家 or 回到中国. Proposed replacement:
     - id `s-wo-gang-huidao-jia`
     - hanzi `我刚回到家。`
     - tokens `['我', '刚', '回到', '家']`
     - pinyin `wǒ gāng huí dào jiā`
     - meaning es `Acabo de llegar a casa.`, en `I just got home.`
   - Gate: 刚 is e3 (#329), 家 is e2, 我 is a course word. None of 我刚, 刚回到, 回到家 or the triples is a top-2000 word. The id is unused.
   - Remove `s-wo-xiang-huidao-guoqu` if it is no longer used.
6. **`sheng-born` 生: the note's example 生鱼 is ambiguous.** **worth a second look**
   - In much of southern China 生鱼 is the snakehead, a kind of fish. Raw fish to eat is usually 生鱼片 (sashimi). 生肉 is unambiguous.
   - Replace in both notes: es `También es «crudo»: 生肉 = carne cruda.`, en `It also means "raw": 生肉 = raw meat.`
7. **`kanshangqu` 看上去: CC-CEDICT gives kàn shang qu, with both 上 and 去 light.** **worth a second look**
   - After a verb, the compound complement 上去 is light as a whole, just as the app writes 起来 qǐ lai. kàn shàng qu is also heard, so this is not an error.
   - For dictionary agreement: word pinyin `kàn shang qu`; sentence `nǐ kàn shang qu hěn lèi`; and in the notes, es `… 上去 va átono: kàn shang qu.` and en `… 上去 is light: kàn shang qu.` in place of the sentence about 去.

### Answers to the author's questions

1. **由: keep it.** 由你决定 and 由我来 are everyday speech, not formal. The meaning needs finding 2.
2. **Borderline exclusions: I agree with all 26.**
   - 进入, 能够, 事实上 and 同 each have a spoken equivalent in the list.
   - 哈, 博士 and 小子 are film artefacts.
   - 法 is a fair call either way. 没法 is not a top-2000 word, so SUBTLEX probably splits it as 没|法, and much of 法's count may come from it. Excluding it as a bound form is acceptable. If it is added later, 我没法去。 passes the gate: none of 我没, 没法 or 法去 is listed.
3. **Neutral tones: agreed.**
   - Light: 眼睛 yǎn jing, 样子 yàng zi, 部分 bù fen, 任务 rèn wu (CC-CEDICT ren4 wu5), 窗户 chuāng hu.
   - Full: 外面 wài miàn, 上面 shàng miàn and 家里 jiā lǐ match 里面 lǐ miàn (e3), 后面 hòu miàn and 下面 xià miàn (e6), and 这里 zhè lǐ.
   - 想法 xiǎng fǎ matches CC-CEDICT xiang3 fa3.
   - 看上去: see finding 7.
4. **血:** see finding 4.
5. **美元 měi yuán in lower case: keep it.** GB/T 16159-2012 writes a common noun that contains a proper-noun part in lower case: chuāncài 川菜, jīngjù 京剧. Language names such as 中文 Zhōng wén and 汉语 Hàn yǔ count as proper nouns, which is why they are capitalised. e7's `s-zher-shou-meiyuan-ma` also writes měi yuán, so the two files agree.
6. **Naturalness: all natural.**
   - 我今天在家待着, 我就说一句, 这个药一次吃两片, 今天的任务完成了, 水变成冰了, 作为朋友，我想帮你, 我住二楼 (as natural as 我住在二楼) and 今天真糟糕: all fine.
   - 我要一间房 is fine at a hotel desk. 我想要一间房 is a touch softer.
   - 你控制一下自己！: natural as an angry outburst.
   - 我想回到过去: the wish reading is fair. See finding 5 for the entry.
7. **Notes stated as fact: all true.**
   - 醒: 说文 醒，醉解也. The sense "to sober up" is old (众人皆醉我独醒). I did not check whether it sits in the 新附, and it does not matter for the claim.
   - 片: 说文 判木也, half of 木.
   - 黑: 说文 火所熏之色也.
   - 男: 说文 从田从力，言男用力于田也.
   - 首: 说文 头也.
   - 药: 说文 治病艸.
   - 读: the 说文 gloss is 籀书也, not 诵书也. The note only says that 讠 points to reading aloud, which is fine.
   - 提: 说文 挈也.
   - 指: 说文 手指也.
   - 脸: 月 = 肉.
   - 紧张: 说文 张，施弓弦也.
   - 间: from 閒, 说文 隙也, "gap".
   - 讨厌！ said playfully: true.
   - 收到！ = "got it": true.
   - 靠窗 = by the window: true.
   - 帮忙我 is wrong in standard Mandarin: true.
   - 派 / 寄 / 发: true.
   - 主席: true. The title is 国家主席, which English renders "President".
   - 一百万 = a million: true.
8. **Memory aids:** all correctly framed. 偷 (从人俞声), 强 and 怪 (从心圣声) have phonetic right-hand parts, which is why the «piensa en» framing is needed.
9. **Near meanings:** all acceptable. My script found no identical strings. See the style list for overlaps with e4, e6 and e7.
10. **Audio.**
    - 转 alone will be zhuǎn on most voices, the default reading. No single-reading zhuǎn homophone exists, so test it on a device.
    - 糟了，我忘了 and 生日快乐 are safe.
    - 你流血了: see finding 4.
    - The `kanshangqu` card may come out with a full qù. That is harmless.

### Style suggestions (not errors)

- **Overlaps with other runs' meanings.** They are not identical, but they would make weak pairs of buttons. Whoever fixes them should coordinate with those runs.
  - 外面 «fuera» / "outside" and e6 外 «fuera (de)» / "outside (of)".
  - 想法 «idea, opinión» and e4 主意 «idea». 想法 could be es `opinión, lo que piensas`, en `view, what you think`.
  - 有趣 «interesante, curioso» and e7 有意思 «interesante».
  - 收到 «recibir» and e7 收 «recibir, aceptar». 收到 could be es `recibir (algo enviado)`, en `to receive (something sent)`.
- **`bu-measure` en "(measure word) films, phones" and note "Counts films":** "movies" matches American English and the example ("This movie is really good").
- **`buxing`:** 不行，太贵了 makes the fifth 太贵了 sentence in the content (course, e1, e2, and e5's own 一万块？太贵了！). An alternative is `这样不行。` (`['这样', '不行']`, `zhè yàng bù xíng`, es `Así no vale.`, en `That won't do.`).
- **`pian-slice`:** the meaning says «rodajas», but the note says «rebanada» (bread). es `(clasificador) rebanadas, pastillas` would match.
- **`jiao-teach` note:** 教授 is any university professor. «catedrático» is only the top rank in Spain; prefer `profesor de universidad`.
- **`shangmian` note:** «Detrás de un sitio» / "After a place": 桌子 is a thing, not a place. Prefer `Detrás de un nombre` / `After a noun`.
- **`kao-lean` note:** 靠！ on its own is a common vulgar exclamation ("damn!"). A learner will hear it in films. A half-line warning could help.
- **`cengjing` note:** «algo que fue y ya no es» over-reads 曾经 a little. 我曾经去过 implies nothing has stopped. Prefer «Para algo que pasó alguna vez en el pasado».
- **`wanxiao` note:** 开个玩笑 is "make a joke". "Just kidding" is closer to 开玩笑的 or 开个玩笑而已. The example sentence is fine.
- **`s-zuowan-ni-qu-nar-le`:** «¿Adónde fuiste anoche?» matches 去哪儿了 and the en more closely than «¿Dónde estuviste…?».
- **`s-wo-yao-yi-jian-fang`:** «Quería una habitación.» matches the politeness of "I'd like a room."
- **`mimi` note:** the example 别告诉别人 does not contain 秘密. 这是秘密 = «es un secreto» would show the word.

### Count

- 117 new words and 120 new sentences, each checked on every field.
- 124 entries, including 4 seeds and 3 course words with new examples.
- 26 exclusions.
- 5 `say` overrides.
- Findings: 7. **certain** 1 (finding 3, two items), **likely** 3 (findings 1, 2, 4), **worth a second look** 3 (findings 5–7).
- Nothing in the file was skipped. Real TTS output was not verified.

## Language review F

_`linguist-reviewer`, separate run. File reviewed: `src/content/essentials/e6-ranks-701-850.ts` (as it stood at 14:16). Read-only on content; this section is my only edit._

### Verdict: **changes required**

No wrong hanzi, no traditional or Japanese forms, and no wrong dictionary tone. Every 不/一 tone change is right (bú qù, bú cuò, bú zài, bú yòng; bù xiǎng, bù shuō, bù zhī dao, bù xǐ huan; yí bù yí bù, yí tào, yí xià, yí ge; yì shēng, yì zhí; yī in the date 五月一日). Every neutral syllable matches the spelling of the same word elsewhere in `src/content/`. The fixes are:

- one note that is false (finding 1);
- five notes, meanings or translations that say something inaccurate, or where es and en differ (findings 2–8);
- five items worth a second look (findings 9–13).

Once they are applied, I re-check only the changed items.

### Scope checked

- **114 new word items.** For each: hanzi, pinyin, meaning es/en, note es/en, and `say` (none set; I agree none is needed).
- **119 new sentence items.** For each: hanzi, pinyin (bù/bú, yì/yí, neutral tones, capitals), tokens, translation es/en, naturalness, and whether it shows its word in its main use. This includes the new sentences for the course words 昨天, 口, 日, 六 and 星期.
- **120 entries.** I checked by script:
  - the entries follow `FREQUENCY_WORDS` 701–849 in strict order;
  - the 30 missing ranks are exactly the 30 exclusions listed;
  - each example has its word as a token.
  - The seed 生日 → 明天是我生日！ is unchanged and fits.
- **Segmentation.** I scripted every pair, triple and quadruple of adjacent tokens against the top 2000. The only listed join is 我|会 (#1964) in `s-wo-hui-yizhi-zai-ni-shenbian`. That is the known artefact, and it does not touch 身边. 一声, 说一声, 门外, 几号, 一步, 一套, 花光, 好疼 and 每天都 are not top-2000 words, so the author's splits are right. Every token is a course word, an Essentials word or a top-2000 word.
- **Meanings, ids and sentences.**
  - No e6 word item has an es or en meaning identical to another word item's (course and e1–e7).
  - No id is duplicated in `src/content/`, and no e6 sentence repeats another file's sentence.
  - I fuzzy-matched every e6 sentence against all others. Two near copies are in the style list.
- **Pinyin consistency.** I compared each e6 token with the same word elsewhere: 头发 tóu fa, 回来 huí lai, 这儿/哪儿 zhè r/nǎ r (so 点儿 diǎn r is consistent), 钥匙 yào shi, 厉害 lì hai, 休息 xiū xi, 里面/上面 against 后面/下面. All agree.
- **Gate.** `npx vitest run src/content`: 2727 pass.
- **Sources.**
  - CC-CEDICT, for 带来 dai4 lai2, 干吗 gan4 ma2, 聪明 cong1 ming5 and 实际上 shi2 ji4 shang4.
  - 现代汉语词典, for light tones: 精神 jīng·shen (活力), 太太, 姑娘, 钥匙, 聪明, 照顾 zhào·gù, 后面 hòu·mian.
  - 说文解字, for 甜, 休, 付, 祝, 船, 线, 聪, 犯, 梦 and 哭.
  - Wiktionary, for 酷, 啥, 疒, 派对 and 照顧.
  - The RAE dictionary, for «en principio» against «en un principio».
- **Not verified: real TTS output.** I could not run the voices from here (finding 13).

### Findings

1. **`xinxi` 信息: the note gives 信 a meaning it does not have in 相信.** **certain**
   - «信 (carta, el de 相信)» / "信 (letter, as in 相信)" says that the 信 of 相信 means "letter". In 相信 it means "to believe, trust".
   - In 信息, 信 is "message, word" (现代汉语词典 信: 信息, 消息, as in 口信).
   - Replace the note:
     - es `发信息 = mandar un mensaje. 信 (carta, aviso) + 息 (noticia): las noticias que te llegan.`
     - en `发信息 = to send a text. 信 (letter, message) + 息 (news): news that reaches you.`
2. **`chufei` 除非: «Suele ir detrás de una negativa» / "It usually follows a negative" is not a rule.** **likely**
   - A 除非 clause is very often *first*: 除非你去，不然我不去. What is true is that the other half of the sentence is usually negative, or carries 不然 / 否则.
   - Replace the note:
     - es `除 (quitar, como en 除了) + 非 (no): la única salida. La otra mitad de la frase suele ser negativa, con 不 o con 不然 («si no»).`
     - en `除 (remove, as in 除了) + 非 (not): the only way out. The other half of the sentence is usually negative, with 不 or with 不然 ("otherwise").`
3. **`ku-cool` 酷: «Antes significaba «cruel» o «extremo»» / "It used to mean…" implies that these senses are gone.** **likely**
   - The loan is right: Wiktionary calls it a phono-semantic matching of English *cool*.
   - The older senses are still alive: 残酷 "cruel", 酷热 "scorching heat".
   - "said 'ku'" will be read "kuh" by many English speakers.
   - Replace the note:
     - es `Préstamo del inglés «cool»: suena «ku». Su sentido de siempre, que sigue vivo, es «cruel» o «extremo», como en 残酷 (cruel).`
     - en `A loan from English "cool", said "koo". Its older sense, still alive, is "cruel" or "extreme", as in 残酷 (cruel).`
4. **`bing-ill` 病: 疒 does not picture just a bed.** **likely**
   - It is a sick person lying on a bed. 说文: 人有疾病，象倚箸之形. Wiktionary 疒: "a person lying in bed".
   - Replace the note:
     - es `Lleva 疒, el radical de las enfermedades: en su origen, un enfermo tumbado en la cama. 生病 = ponerse enfermo; 看病 = ir al médico.`
     - en `It carries 疒, the sickness radical: originally a sick person lying in bed. 生病 = to get sick; 看病 = to see a doctor.`
5. **`duojiu` 多久: «para la hora en punto» means "for the time on the dot".** The note means clock time. The en is right. **likely**
   - Replace note.es with `多 (cuánto) + 久 (mucho tiempo). Pregunta por la duración; para la hora del reloj, 几点.`
6. **`benlai` 本来 and `s-wo-benlai-bu-xiang-lai`: «en principio» is "in principle" in Spain.** **likely**
   - The RAE gives «en principio» as provisional or essential acceptance («en principio voy» = "as things stand, I'm going"). "Originally, at first" is «en un principio» or «al principio».
   - «En principio no quería venir» reads as "in principle I didn't want to come".
   - Replace:
     - meaning.es: `en un principio, al principio`
     - sentence meaning.es: `En un principio no quería venir.`
   - The en stays as it is.
7. **`s-xiexie-guanxin` 谢谢关心！: es and en say different things.** «¡Gracias por preocuparte!» is "thanks for caring"; "Thanks for asking!" is a different thanks. **likely**
   - Replace meaning.en with `Thanks for caring!`
8. **`liwu` 礼物: the es note says «reloj», which in Spanish includes a wristwatch.** **likely**
   - The pun works only for 钟 (a clock). A watch is 表. The en correctly says "clock".
   - Replace note.es with `礼 (cortesía) + 物 (cosa). Nunca regales un reloj de pared o de mesa: 送钟 suena igual que 送终, «acompañar a un moribundo».`
9. **`sheng-voice` 声: the meaning on the button does not match the example.** **worth a second look**
   - The meaning is «voz, ruido» / "voice, noise". In 到了跟我说一声, 声 is a verbal measure word ("say a word, let me know").
   - The note's «literalmente «decir una palabra»» is also loose: 声 is "a sound".
   - My preferred fix is a sentence that shows the meaning on the button. Keep 说一声 in the note.
     - id `s-xiao-dianr-sheng`
     - hanzi `小点儿声！`
     - tokens `['小', '点儿', '声']`
     - pinyin `xiǎo diǎn r shēng`
     - meaning es `¡Baja la voz!`, en `Keep your voice down!`
     - Gate: 小 is #125, 点儿 is e6 and 声 is this entry. None of 小点, 小点儿, 点儿声 or 小点儿声 is a top-2000 word. The id is free.
     - Remove the then-unused `s-dao-le-gen-wo-shuo-yi-sheng`. Change «literalmente «decir una palabra»» in the note to `= avisar`, and "literally 'say a word'" to `= to let someone know`.
   - Alternative: keep the sentence, and make the meaning es `voz, ruido; (clasificador: 说一声)`, en `voice, noise; (measure word: 说一声)`.
10. **`sha-what` 啥: «(coloquial, norte)» / "(casual, northern)" is too narrow.** **worth a second look**
    - 啥 is the everyday "what" of Northeastern, Central Plains, Lanyin and Jin Mandarin. It is also the word in Wu (Shanghai, Suzhou, Hangzhou), and it is common in Taiwan Mandarin (Wiktionary 啥, dialect table).
    - Replace:
      - meaning: es `¿qué? (coloquial)`, en `what? (casual)`
      - note es `El 什么 de la charla relajada; muy del norte, y también de Shanghái: 干啥？ = ¿qué haces?`
      - note en `The 什么 of relaxed talk; very common in the north, and in Shanghai too: 干啥？ = what are you doing?`
11. **`dailai` 带来: too close to e2's 带 as a button.** **worth a second look**
    - 带来 is «traer (consigo)» / "to bring (along)"; 带 is «llevar (encima), traer» / "to bring, take along".
    - The note and the example teach the abstract sense (带来好运), which is what sets 带来 apart.
    - Replace the meaning: es `traer; dar (suerte, problemas)`, en `to bring; bring about`.
12. **Exclusion 屁股 (821): the reason is inaccurate.** **worth a second look**
    - 屁股 is not vulgar in Chinese. It is the everyday word for "bottom", used with children (打屁股) and at the doctor's.
    - Excluding it is defensible, because dubbed insults inflate its frequency.
    - Correct the reason to `Everyday "bottom" (not vulgar in Chinese), but inflated by dubbed insults ("kick your ass"); low priority for a learner`. Or include it, per "when unsure, include".
13. **Audio risk (no `say` possible).** **worth a second look**
    - `ganma` 干吗: a voice may read the card as gān ma or gàn ma, not gàn má. The sentence 你在干吗？ carries the same risk.
    - `jingshen` 精神: most voices will say jīng shén. That is only a neutral-tone difference, so the risk is low.
    - `cang-hide` 藏: voices default to cáng, so the risk is low. There is no single-reading cáng homophone, as the author says.
    - Check these on iOS, Android and Chrome together with the open items from WO-014 (A6, B11, C17).

### Answers to the author's questions

1. **带来 dài lái: keep it.** CC-CEDICT has dai4 lai2. The item teaches the "bring about" sense, where 来 is not a directional complement. See finding 11 for the meaning.
2. **后面 / 下面 with full miàn: keep them.** They match 里面 lǐ miàn (e3) and 上面 shàng miàn (e5), and HSK lists hòumiàn and xiàmiàn. 现代汉语词典's light ·mian is equally right, but only if it were applied to the whole family.
3. **精神 jīng shen with «energía, vitalidad» and 我今天没精神: correct.** 现代汉语词典 separates jīngshén (spirit, mind) from jīng·shen (活力: 没精神, 很精神). The note's contrast is right.
4. **聪明 cōng ming: correct** (CC-CEDICT cong1 ming5; XDHC cōng·míng). **实际上 shí jì shàng: correct.** The same goes for 照顾 zhào gù, which the author kept in full tone: XDHC has zhào·gù and Wiktionary gives zhàogu as a variant, so both are acceptable.
5. **Naturalness.** All eleven are natural:
   - 他命真好 is colloquial and right; «Ha nacido con estrella» fits.
   - 别气了 is the consoling "come on, don't be mad".
   - 系统坏了 is fine; 系统出问题了 is also common.
   - 这家店不错 is fine; see the style list for the es.
   - 你给我带来了好运 is fine.
   - 我本来不想来 is fine; see finding 6 for the es.
   - 他突然不说话了 is fine.
   - 冷静点儿 is fine.
   - 我在门外等你 is fine. 在门口等你 is more frequent, but 门外 shows 外.
   - 你家小孩几岁了 is fine.
   - 我会一直在你身边 is fine.
6. **日 with 今天是五月一日: acceptable.**
   - yī in a date is right.
   - The sentence note (号 in speech, 日 in writing) is true.
   - I agree that every spoken 日 is inside a longer word.
7. **口 with 你家有几口人: acceptable as it is.**
   - The sentence note explains the counting use.
   - The course owner may widen `kou` later to es `boca; (para contar personas)`, en `mouth; (counts family members)`. This is outside run F's file and optional.
8. **点儿 diǎn r: correct.** It matches 哪儿 nǎ r and 这儿 zhè r. The meaning «un poco (más)» is distinct from 一点 «un poco».
9. **Notes stated as fact.**
   - True:
     - 甜 (说文 从甘从舌)
     - 休 (说文 从人依木)
     - 付 (说文 从寸持物对人)
     - 祝 (说文 祭主赞词者): "the one praying" is a fair short form of "the officiant who speaks the prayers".
     - 船 (舟 is a boat pictograph)
     - 脚, 腿 (月 = 肉)
     - 线 (说文 缕也; 纟 silk)
     - 面 / 麵 merged in simplification
     - 礼物 (送钟 / 送终); see finding 8 for the es wording
     - 钥匙 counted with 把
     - 加油 literally "add oil"
     - 咖啡: 口 is often added to mark a transliteration, as in 咖, 啡, 啤 and 吗啡
     - 选手 (XDHC 手: a person skilled at something, as in 歌手, 能手)
     - 姑娘 a little more northern, as a tendency
   - Needs a fix:
     - 酷: finding 3
     - 病: finding 4
     - 啥: finding 10
10. **Memory aids: correctly framed.**
    - Several are in fact true, so they could even be stated as fact:
      - 聪 is 从耳, and its first sense is sharp hearing (耳聪目明).
      - 梦 is 从夕.
      - 哭 is 从吅, two mouths.
      - 怕 is 从心.
      - 飞 is a pictograph of a bird in flight.
    - 犯 (犭), 碰 (石) and 腿 (退, phonetic) are rightly framed as aids.
11. **太太 more formal than 老婆: true.**

### Exclusions

I agree with all 30, and with the borderline inclusions (系统, 选手, 报告, 鬼, 命, 傻, 有关, 集). Two reasons need a fix:

- **屁股:** see finding 12.
- **克:** "gram is rare in speech" is too strong. People do say 克 for tea, gold, medicine and food labels. The exclusion stands on the name-fragment reason alone. Suggested reason: `Mostly a transliteration fragment of names (马克, 克拉克); for food, people say 斤`.

### Style suggestions (not errors)

- **Near copies of other files' sentences.**
  - `s-ni-zai-ganma` 你在干吗？ is almost e7's 你在干什么？.
    - A sentence that also shows the «¿para qué?» sense, which the meaning lists first: `你干吗不早说？`.
    - tokens `['你', '干吗', '不', '早', '说']`, pinyin `nǐ gàn má bù zǎo shuō`
    - es `¿Por qué no lo has dicho antes?`, en `Why didn't you say so earlier?`
    - None of 你干吗, 干吗不, 不早 or 早说 is a top-2000 word.
  - `s-ni-xiangxin-you-gui-ma` 你相信有鬼吗？ asks the same thing as e7's 鬼真的存在吗？. Acceptable, but one of the two could change.
- `zhongyu` meaning.es «¡por fin!»: 终于 is an adverb, not an exclamation, and the en has no "!". Prefer `por fin`.
- `s-zhe-jia-dian-bucuo` «Este sitio está muy bien.» overstates 不错 (e2: «nada mal, bastante bien»). Prefer `Este sitio no está nada mal.`
- `s-zhe-zhang-hua-zhen-piaoliang` «Qué cuadro tan bonito.» needs its marks in Spanish: `¡Qué cuadro tan bonito!` (en `What a beautiful painting!`).
- `guniang` en "young woman, lass": "lass" is British or Scottish, and the course writes American English. Prefer `young woman, gal`.
- `xuanshou` note en "in sport" → `in sports` (American).
- `tao-set` en "set, suite (measure word)": "suite" is odd on a button. Prefer `set (measure word)`.
- `s-ni-jia-xiaohai-ji-sui-le` «tu crío» is a little blunt to a parent. `tu niño` or `tu peque` is warmer.
- `natian` note «Va al principio de la frase» is the same over-general rule as review C, finding 9. 我那天… is just as common. Prefer `Va delante del verbo: 那天我… o 我那天… = aquel día yo…` (en `It goes before the verb: 那天我… or 我那天… = that day I…`).
- `biyao` note «Casi siempre con 没» overstates; 有必要吗？ is common. Prefer `Sobre todo con 没: …` / `Mostly with 没 (and in 有必要吗？): …`.
- `turan` note «¡esto es muy de golpe!» → `¡qué repentino!`.
- `s-ba-ta-reng-le-ba` «Tíralo.» can also mean "throw it (to me)". `Tíralo a la basura.` matches the en.
- `jiayou` en "come on!" can sound impatient. `go for it!` is the cheer.
- `jingli` note: 经验 is know-how in general, not only from work. Prefer `La experiencia como saber, la del currículum, es 经验.` / `Experience as know-how, the kind on a résumé, is 经验.`
- `s-zhege-dianying-wo-kan-le-san-bian`: 这部电影 is the standard measure word for films (部 is rank 607). 这个电影 is fine in speech.
- `yaoshi` 钥匙 is in four sentences across e6/e7 (丢, 下面, 钥匙, e7 忘记). This is not an error.

### Count

- 114 new words and 119 new sentences, each checked on every field.
- 120 entries, including 6 course words and 1 reused course sentence.
- 30 exclusions. 0 `say` overrides.
- Findings: 13. **certain** 1 (finding 1), **likely** 7 (findings 2–8), **worth a second look** 5 (findings 9–13).
- Nothing in the file was skipped. Real TTS output was not verified.

## Language review D

_`linguist-reviewer`, separate run. File reviewed: `src/content/essentials/e4-ranks-401-550.ts`. Read-only on content; this section is my only edit._

### Verdict: **changes required**

No wrong hanzi, no traditional or Japanese forms, and no wrong dictionary tone in the 121 words and 124 sentences. Every 不/一 tone change, neutral syllable and capital is right, and each word is spelled the same way as everywhere else in `src/content/`. The fixes are:

- **Segmentation.** In five examples the entry word sits inside a word that SUBTLEX-CH lists, just beyond the top 2000: 心跳, 好久, 骑马, 打球 and 发给. A sixth, 换钱, is marginal (findings 1–5 and 12). The author's top-2000 check could not see these. I checked against the full SUBTLEX-CH-WF list.
- **Notes.** One literal gloss is invented (绝对), one note says the learner already knows a word they have not met yet (晚安), and one Spanish phrase is ambiguous (findings 6–8).
- **Meanings and translations.** Findings 9 and 10.
- **The 呆/待 pair.** Finding 11.

Once these are applied, I re-check only the changed items.

### Scope checked

- **121 new word items.** For each: hanzi, pinyin, meaning es/en, note es/en and `say`. None has `say`, and I agree: every single-character word in the range has one common reading that TTS defaults to (发 fā, 呆 dāi, 查 chá, 拉 lā, 忘 wàng).
- **124 new sentence items.** For each: hanzi, pinyin, tokens, translation es/en, naturalness, and whether the sentence shows its word in its main use. This includes the new sentences for the course words 水, 四 and 马.
- **128 entries.** By script: they follow `FREQUENCY_WORDS` 401–550 in strict order, each example has its word as a token, and the 22 missing ranks are exactly the 22 listed exclusions. The four seeds (忙, 杯, 懂, 远) are unchanged. 杯 still shares 来两杯啤酒 with e2 两, and 懂 shares 我不懂 with e1 不. Both are acceptable as seeds.
- **Tone changes, by script.** 不: bù before 知, 能, 管 and 行; bú before 错, 信, 太, 认 and 见. 一: yì 瓶, yí 下 (three times), yí ge, wéi yī. All correct.
- **Pinyin consistency, by script.** I compared each token's pinyin in all 124 sentences with the word item for the same hanzi in the course and in e1–e7. The only differences are the expected ones: sandhi, neutral 个 ge, and neutral 上 in 闭上 (like e3's 关上).
- **Segmentation.**
  - Every 2-, 3- and 4-gram of adjacent tokens was checked against the full SUBTLEX-CH word list (99k words), not only the top 2000. The file is `SUBTLEX-CH-WF`, Cai & Brysbaert 2010.
  - Hits that touch the entry word: findings 1–5 and 12.
  - Hits that do not touch the entry word, and are acceptable: 我|会 (#1964, a known artefact), 个|人 (#868), 在|家 (#2609), and negligible artefacts with under 15 occurrences (我|有, 我|都, 帮|我, 不|太, 真|好, 我|在, 我|来, 西班牙|人, 中国|人).
- **Meanings.** No e4 word item has an es or en meaning identical to any other word item in `src/content/` (course and e1–e7 as they stood at 14:25). I also read every near neighbour across the files (刚/刚刚/刚才, 总/总是, 回/回去, 进/进来, 那儿/那里/那边, 口/嘴, 高兴/开心/快乐, 待/呆, 漂亮/美, 主意/想法/办法, 表演/表现, 妻子/太太/老婆, 丈夫/先生 and others). See finding 9 and the style list.
- **Ids.** No e4 id appears anywhere else in `src/content/`, and no e4 sentence repeats another item's hanzi.
- **Gate.** `npx vitest run src/content`: 2727 pass.
- **Sources.**
  - SUBTLEX-CH-WF (full list) for segmentation.
  - CC-CEDICT and 现代汉语词典 for readings and light tones (看来, 好好/好好儿, 主意, 整个, 妻子, 丈夫, 故事, 呆 = 待 dāi).
  - 说文解字 for the character notes.
  - Wiktionary 絕對, and 现代汉语词典 绝对 (跟"相对"相对), for finding 6.
- **Not verified: real TTS output.** I could not run the voices from here.

### Findings

1. **`tiao-jump` 跳: the example hides the word.** **likely**
   - SUBTLEX-CH lists 心跳 as a word (626 occurrences, #3419). In 我心跳得好快 its segmenter gives 我|心跳|得|好|快, so 跳 is not a token there as SUBTLEX splits it.
   - Replace the example with a new sentence:
     - id `s-ta-tiao-de-hen-gao`
     - hanzi `他跳得很高。`
     - tokens `['他', '跳', '得', '很', '高']`
     - pinyin `tā tiào de hěn gāo`
     - meaning es `Salta muy alto.`, en `He can jump really high.`
   - None of 他跳, 跳得, 得很, 很高 or the longer n-grams is a SUBTLEX word. 高 is e4 (454). Remove `s-wo-xin-tiao-de-hao-kuai`.
2. **`jiu-long` 久: the example hides the word.** **likely**
   - SUBTLEX-CH lists 好久 (992 occurrences, #2435) and 不见 (#2001). 好久不见 is segmented 好久|不见, so 久 is never a token there.
   - Replace with:
     - id `s-women-hen-jiu-mei-jian-le`
     - hanzi `我们很久没见了。`
     - tokens `['我们', '很', '久', '没', '见', '了']`
     - pinyin `wǒ men hěn jiǔ méi jiàn le`
     - meaning es `Hace mucho que no nos vemos.`, en `We haven't seen each other in ages.`
   - SUBTLEX has neither 很久 nor 久没, 没见 or 见了: speakers' 很久 is split 很|久. Remove `s-hao-jiu-bu-jian`.
   - To keep the phrase, add it to the note:
     - es `多久？ = ¿cuánto tiempo? 好久不见！ = ¡cuánto tiempo sin verte!`
     - en `多久？ = how long? 好久不见！ = long time no see!`
3. **Course `ma3` 马: the new example hides the word.** **likely**
   - SUBTLEX-CH lists 骑马 (330 occurrences, #5379), so 你会骑马吗 is segmented 骑马.
   - Replace with:
     - id `s-zhe-pi-ma-hao-piaoliang`
     - hanzi `这匹马好漂亮！`
     - tokens `['这', '匹', '马', '好', '漂亮']`
     - pinyin `zhè pǐ mǎ hǎo piào liang`
     - meaning es `¡Qué caballo tan bonito!`, en `What a beautiful horse!`
   - 匹 is top-2000 (#1915) and 漂亮 is e3. No adjacent n-gram is a SUBTLEX word. I avoided 真漂亮, because 马|真 is a 2-hit artefact.
   - Optional sentence note, since 匹 has no item:
     - es `匹 es el clasificador de los caballos.`
     - en `匹 is the measure word for horses.`
   - Remove `s-ni-hui-qi-ma-ma`.
4. **`qiu-ball` 球: the example hides the word.** **likely**
   - SUBTLEX-CH lists 打球 (577 occurrences, #3632), so 我们去打球吧 is segmented 打球.
   - Replace with:
     - id `s-ba-qiu-gei-wo`
     - hanzi `把球给我！`
     - tokens `['把', '球', '给', '我']`
     - pinyin `bǎ qiú gěi wǒ`
     - meaning es `¡Pásame la pelota!`, en `Pass me the ball!`
   - None of 把球, 球给, 给我 or the triples is a SUBTLEX word. Remove `s-women-qu-da-qiu-ba`.
5. **`fa-send` 发: the example hides the word.** **likely**
   - SUBTLEX-CH lists 发给 (412 occurrences, #4630), so 你发给我吧 is segmented 发给|我|吧.
   - I avoided 我给你发…, because e6's `s-wo-gei-ni-fa-xinxi` already uses that frame. Replace with:
     - id `s-ni-fa-ge-dizhi-gei-wo-ba`
     - hanzi `你发个地址给我吧。`
     - tokens `['你', '发', '个', '地址', '给', '我', '吧']`
     - pinyin `nǐ fā ge dì zhǐ gěi wǒ ba`
     - meaning es `Mándame la dirección.`, en `Send me the address.`
   - 地址 is top-2000 (#1423). None of 发个, 个地址, 地址给, 给我 or 我吧 is a SUBTLEX word. Remove `s-ni-fa-gei-wo-ba`.
6. **`juedui` 绝对: the note invents a literal meaning.** **likely**
   - «对 (correcto): «correcto del todo»» / "对 (right): right to the utmost" is not what 对 means in 绝对.
   - 现代汉语词典 defines 绝对 against 相对, "relative": 对 there is "facing, counterpart", not "correct". Wiktionary 絕對 derives it from 绝 "matchless" + 对 "couplet".
   - As a memory aid the picture is fine. Replace the note:
     - es `Piensa en 绝 (extremo) + 对 (correcto): «correcto del todo». 绝对不 = ni de broma.`
     - en `Think of 绝 (utmost) + 对 (right): "right to the utmost". 绝对不 = no way.`
7. **`wan-late` 晚: the note says the learner has already seen 晚安.** **certain**
   - 晚安 is not a course word. It is an e6 entry (rank 700+), so in Essentials order the learner meets it after 晚 (429).
   - Replace the note:
     - es `Ojo: es la «tarde» de llegar tarde; la tarde del día es 下午. Ya lo has visto en 晚上, y lo verás en 晚安.`
     - en `Late, as in not on time. You have seen it in 晚上 (evening), and you will meet it in 晚安 (good night).`
8. **`gaibian` 改变: Spanish note is ambiguous.** **likely**
   - «变 es cambiar uno solo» reads as "变 is changing just one (thing)". The en ("changing by itself") is what is meant.
   - Replace the note's es with: `改 (corregir) + 变 (cambiar). 变 es cambiar por sí solo; 改变 es cambiar algo: un plan, una idea, la vida.`
9. **`biaoxian` 表现: en "to perform, behave" overlaps 表演 "to perform; performance" on the next button.** **likely**
   - Both start with "to perform", and a learner cannot tell them apart in multiple choice.
   - 表现 is about how you do or come across, which is what its note says.
   - Replace meaning.en with `to behave; to do (well or badly)`. es «portarse, rendir» stays.
10. **`s-ta-zhongyu-chuxian-le` 他终于出现了！: tense mismatch.**
    - es «¡Por fin aparece!» is present. 了 and the en "He finally showed up!" are past, and Spain uses the perfect for something just happened.
    - Replace meaning.es with `¡Por fin ha aparecido!`
    - **likely**
11. **`dai-dazed` 呆 next to e5's `dai-stay` 待: the engine can offer one as a wrong answer for the other.** **worth a second look**
    - `clashes()` in `src/engine/exercises.ts` keeps homophones apart only in listening modes.
    - The two meanings differ as strings, so in read mode 待 «quedarse (en un sitio)» can be a *wrong* option for 呆, and in recall mode 呆 can be a wrong option for 待. Both would be right answers.
    - The far pool makes this rare, but when it happens the learner is marked wrong for a correct answer.
    - **Preferred fix (engine order, coordinator):** treat two word items with identical pinyin and overlapping meaning as clashing in every mode. Simplest form: identical pinyin clashes in all modes. This loses only a few 他/她-type pairs in read mode.
    - **Content-only fallback:** make the pair deliberate, like 妈/妈妈. Give 呆 the same en meaning as 待, `to stay (somewhere)`, so that `clashes()` fires. Keep 呆's es «quedarse (= 待); atontado», which still teaches the second sense.
    - See also the answer to Q2.
12. **`huan-swap` 换: 我想换钱 may hide the word.** **worth a second look**
    - SUBTLEX-CH lists 换钱, though only 28 times (#22837). Its segmenter therefore knows it as a word and probably joins it in this exact phrase.
    - The sentence is the most useful one for a traveller, which is why this is a second look rather than a fix. If the rule is applied strictly, replace with:
      - id `s-wo-xiang-huan-ge-fangjian`
      - hanzi `我想换个房间。`
      - tokens `['我', '想', '换', '个', '房间']`
      - pinyin `wǒ xiǎng huàn ge fáng jiān`
      - meaning es `Quiero cambiar de habitación.`, en `I'd like to change rooms.`
    - None of 想换, 换个, 个房间 or 换房间 is a SUBTLEX word.

For findings 1–5 (and 12 if taken): point the entry at the new id, update the entry comment, and delete the old sentence item, because the gate rejects unused items. All six proposed ids and hanzi are unused in `src/content/` as of 14:25. Grep them again before use, since runs E–G are still writing.

### Answers to the author's questions

1. **Pinyin.**
   - **看来 kàn lái: keep.** It is not a directional complement here. CC-CEDICT gives kan4 lai2, and 现代汉语词典's kàn·lái allows the full tone.
   - **好好 hǎo hǎo: keep.** hǎo hāor belongs to the 儿 form 好好儿, which the item does not write. The spec keeps dictionary tones and leaves sandhi to the tip.
   - **主意 zhǔ yi: correct** (现代汉语词典 zhǔ·yi). zhú yi is Beijing speech, not the standard.
   - **整个 zhěng gè: correct** (CC-CEDICT zheng3 ge4; 现代汉语词典 zhěnggè).
   - **闭上 bì shang: correct**, and consistent with e3's 关上 guān shang.
2. **呆 (480) and 待 (551): keep both.**
   - They are separate SUBTLEX words of almost equal frequency (呆 6,983, 待 6,103), and subtitles write "to stay" both ways. A learner reading Chinese will meet both spellings.
   - 现代汉语词典 lists 呆 ③ as 同"待"(dāi). Its own first sense, "dull, dazed", lives on in 发呆 and 书呆子. So «quedarse (= 待); atontado» is a fair meaning, with the commonest corpus use first.
   - The examples are distinct: 你就在这儿呆着 here, 我今天在家待着 in e5. 待's `say: '呆'` is correct.
   - The one real risk is the engine offering one as a wrong option for the other: see finding 11.
   - Excluding 呆 as a variant would also be defensible. It would lose a rank-480 token that learners will see in print, so I recommend keeping it.
3. **Naturalness.**
   - **我心跳得好快:** natural, but the segmentation is wrong (finding 1).
   - **你第几次来中国:** natural. The translations are fair. The en could add "now" (see the style list).
   - **我们四个人:** a natural answer to 几位？ (四个人 and 四位 also work).
   - **你就在这儿呆着:** natural, colloquial.
   - **现在人们都用微信:** acceptable. 大家 would be more natural, but the sentence has to carry 人们.
   - **你参加比赛吗:** acceptable. 你要参加比赛吗？ is a little smoother (style).
   - **我们跳个舞吧？:** natural. The question mark fits a 吧 suggestion.
   - **这个怎么卖:** natural, and «¿A cuánto está esto?» is spot on. The en is stiff (style).
   - **你嘴真甜:** natural. «¡Qué zalamero eres!» keeps the teasing tone.
4. **Notes with claims.** All true except 绝对 (finding 6) and the 晚安 cross-reference (finding 7).
   - The claims the author asked about:
     - 女: an oracle-bone kneeling woman.
     - 高: 说文 象台观高之形.
     - 睡: 说文 从目垂.
     - 闭: 说文 阖门也.
     - 歌: 欠 is a person with an open mouth (说文 欠，张口气悟也; 歌 从欠哥声).
     - 发/髮 merged in simplification.
     - 美国: 美 comes from 亚美利加 / 美利坚.
     - 春晚: "one of the most watched" is suitably conservative.
     - 讲 in the south: true as a tendency.
     - 动物, 电影, 小心 and 酒店 as literal glosses.
   - Also checked and true:
     - 信: 说文 从人从言.
     - 酒: 说文 从水从酉.
     - 跳 and 路: 𧾷, the foot form of 足.
     - 衣 → 衤.
     - 努 and 力 both contain 力.
     - 卖 = 十 over 买, as a shape.
     - 辆: 车.
     - 查 and 茶 are homophones.
     - 推/拉 door signs.
     - The warning about calling a waitress 小姐.
     - Ordinals take 二, not 两.
     - 救护车.
   - The memory aids for 抓, 忘, 笑, 疯, 床, 连, 故事 and 结果 are correctly framed.
     - For 抓, 爪 is also the sound component (说文 从手爪声).
     - 忘 could even be stated as fact (说文 从心从亡).
5. **Exclusions.** I agree with all 22. 或许 and 失去 do occur in speech, but each is the formal member of a pair whose spoken member is listed. 调查 is crime-drama inflated. I also agree with the borderline words kept: 律师, 人们, 感到, 甚至, 通过, 妻子, 母亲, 小姐, 保护, 抓 and 救.

### Style suggestions (not errors)

- `s-zhege-zenme-mai`: en "How much are you selling this for?" is stiff. Prefer `How much for this one?`. The course's 这个多少钱 already has "How much is this?".
- `s-jintian-tebie-leng`: en "It's especially cold today." implies a comparison that the es «un frío tremendo» does not have. Prefer `It's really cold today.`
- `s-shi-nan-de-haishi-nu-de`: 男的/女的 means a man or a woman in general, and the translation narrows it to a baby. That is fine if intended. A more general version is es `¿Era un hombre o una mujer?`, en `Was it a man or a woman?`.
- `s-ni-di-ji-ci-lai-zhongguo`: the Chinese assumes the person is in China now. en `How many times have you been to China now?` keeps that.
- `s-ni-canjia-bisai-ma`: 你要参加比赛吗？ is a little smoother. 要 is e1, and 要参加 is not a SUBTLEX word.
- **Near meanings, which are allowed but will sit side by side as buttons:**
  - 主意 «idea» / "idea" next to e5 想法 «idea, opinión» / "idea, opinion". Prefer `idea (de qué hacer)` / `idea (what to do)`.
  - 看来 "it looks like" next to e3 好像 "it seems, looks like". Prefer en `apparently, so it seems`.
  - 妻子 and 丈夫 next to e6 太太 and e1 先生. Their notes call them «la palabra seria», so the meanings could say so: `esposa (formal)` / `wife (formal)`, `marido (formal)` / `husband (formal)`.
  - 拜托 "please! (a favor)" next to the course's 请 "please". An option is en `I'm asking you! (a favor); come on!`.
- `bi-close` and `zui-mouth` both carry the same «闭嘴！ = ¡cállate! (muy brusco)». 闭's note could drop it and keep the door story.
- `conglai`: on its own, 从来 means "always, all along" (从来都是这样). «nunca (con 不 o 没)» is the right main job. `desde siempre; nunca (con 不/没)` would cover both.
- `s-wo-meiyou-xuanze`: «No me queda otra.» is how a Spaniard would say it. «No tengo elección» is fine too.

### Count

- 121 new words and 124 new sentences, each checked on every field.
- 128 entries: 4 seeds and 3 course words with new examples, and 4 course sentences reused (今天我很忙, 来两杯啤酒, 我不懂, 酒店远吗).
- 22 exclusions and 11 borderline inclusions.
- 0 `say` overrides; I agree with having none.
- Findings: 12. **certain** 1 (finding 7), **likely** 9 (findings 1–6, 8–10), **worth a second look** 2 (findings 11, 12).
- Nothing in the file was skipped. Real TTS output was not verified.

## Language review G

_`linguist-reviewer`, separate run. File reviewed: `src/content/essentials/e7-ranks-851-1000.ts`, as it stood at 14:17. Read-only on content; this section is my only edit._

### Verdict: **changes required**

The 118 words and 120 sentences have no wrong hanzi, no traditional or Japanese forms and no wrong dictionary tone. Every 不/一 tone change and neutral syllable is written correctly. Each word is spelled the same way as elsewhere in `src/content/`. The fixes are:

- **Segmentation.** In two examples the entry word sits inside a word that SUBTLEX-CH lists just beyond the top 2000: 没事儿 and 好日子 (findings 1 and 2). The author's top-2000 check could not see them. I checked against the full SUBTLEX-CH-WF list.
- **Near copies.** Two examples nearly repeat sentences in other files, one of them with identical translations (findings 3 and 4).
- **Meanings.** Three meanings blur on the buttons with another item's (findings 5–7).
- **Wording.** One English translation (finding 8) and two notes (findings 9 and 10).
- **Second look.** Findings 11–14.

Once these are applied, I re-check only the changed items.

### Scope checked

- **118 new word items.** For each: hanzi, pinyin, meaning es/en, note es/en and `say`. Every character or etymology claim was checked.
- **120 new sentence items.** For each I checked:
  - hanzi and pinyin, including bù/bú, yì/yí, neutral tones and capitals;
  - tokens and translation es/en;
  - naturalness, and whether the sentence shows the entry word in its main use.
  - This includes the new sentences for the course words 十 `n10` and 火 `huo`. Both fit the course meanings «diez (10)» and «fuego».
- **120 entries and 30 exclusions.**
  - Checked by script against `FREQUENCY_WORDS` 851–1000: every rank is an entry or a listed exclusion, ranks strictly increase, and each comment's rank and hanzi match.
  - No duplicate id exists anywhere in `src/content/`.
- **Segmentation.**
  - The top-2000 check: no join of adjacent tokens is a listed or course word. This confirms the author's script.
  - I also checked every span of adjacent tokens against the full SUBTLEX-CH-WF list, about 99,000 words, from Ghent University.
    - Entry words that touch a listed span: 没|事儿 and 好|日子 (findings 1 and 2).
    - Negligible ones: 一|眼 (一眼 26 tokens against 眼 3,539), 十|秒 (52) and 一|根 (1).
    - Listed spans that do not touch the entry word: 的|话, 我|家, 发|给, 本|书, 不|是.
- **Pinyin consistency, by script.** I compared each token's pinyin in all 120 sentences with the same hanzi elsewhere in `src/content/`. The only difference is 只 zhī in 这只狗, which is correct (measure word, not e1's zhǐ).
- **Meanings.** My script found no identical es or en meaning. I then read every near neighbour across the course and e1–e7 (findings 5–7, 11 and 12).
- **Sources.**
  - CC-CEDICT, through MDBG.
  - 现代汉语词典 and 说文解字, for the character notes.
  - Wiktionary, for 卡 and 秒.
  - SUBTLEX-CH-WF (Cai & Brysbaert 2010).
- **Gate.** `npx vitest run src/content`: 2727 pass.
- **Not verified: real TTS output.** See finding 14.

### Findings

1. **`s-mei-shir-bie-danxin` 没事儿，别担心: 事儿 is not a SUBTLEX token here.** **likely**
   - The full SUBTLEX-CH list has 没事儿 as one word (1,033 tokens, rank 2356). In this sentence 事儿 is therefore not split the way SUBTLEX splits it.
   - The note may keep 没事儿 as a phrase. Replace the example:
     - id `s-zhe-shir-bu-guai-ni`
     - hanzi `这事儿不怪你。`
     - tokens `['这', '事儿', '不', '怪', '你']`
     - pinyin `zhè shì r bú guài nǐ`
     - meaning es `Esto no es culpa tuya.`, en `This isn't your fault.`
   - Gate: 怪 is e5 (rank 683) and the rest are e1 or course words. None of 这事, 这事儿, 事儿不, 不怪, 怪你 or the longer spans is in the full SUBTLEX list. 不 is bú before guài.
   - It does not repeat e5's 别怪我！. The sense is different: "it's not your fault", not "don't blame me".
2. **`s-jintian-shi-ge-hao-rizi` 今天是个好日子: 日子 is not a SUBTLEX token here.** **likely**
   - SUBTLEX lists 好日子 as one word (314 tokens, rank 5584).
   - Replace the example:
     - id `s-rizi-guo-de-zhen-kuai`
     - hanzi `日子过得真快。`
     - tokens `['日子', '过', '得', '真', '快']`
     - pinyin `rì zi guò de zhēn kuài`
     - meaning es `¡Cómo pasa el tiempo!`, en `Time flies.`
   - Gate: 过, 得, 真 and 快 are e1 words. None of 日子过, 过得, 得真, 真快, 过得真快 or the longer spans is in the full SUBTLEX list.
   - Here 过 is the full verb guò, not e1's particle guo. Build tiles take their pinyin from the sentence (`sentenceTokenPinyin`), so the tile shows guò.
   - The note's 好日子 example can stay.
3. **`s-wo-zhu-zai-san-lou` 我住在三楼: a near copy of e5's `s-wo-zhu-er-lou` 我住二楼, which also needs the floor-numbering explanation.** **likely**
   - The learner would meet two "I live on floor N" cards, each with a conversion. The question form avoids the conversion altogether. Replace the example and drop the sentence note:
     - id `s-ni-zhu-ji-lou`
     - hanzi `你住几楼？`
     - tokens `['你', '住', '几', '楼']`
     - pinyin `nǐ zhù jǐ lóu`
     - meaning es `¿En qué piso vives?`, en `What floor do you live on?`
   - Gate: 几 is a course word and 住 is e2. None of 你住, 住几, 几楼 or the longer spans is in the full SUBTLEX list.
   - The word note on 楼 still teaches 一楼 = planta baja.
4. **`s-ni-de-haoma-shi-duoshao` 你的号码是多少？: identical translations to e2's `s-ni-dianhua-duoshao` 你电话多少？.** Both read «¿Cuál es tu número?» / "What's your number?", so the two cards say the same thing. **likely**
   - Replace:
     - id `s-wo-huan-haoma-le`
     - hanzi `我换号码了。`
     - tokens `['我', '换', '号码', '了']`
     - pinyin `wǒ huàn hào mǎ le`
     - meaning es `He cambiado de número.`, en `I've changed my number.`
   - Gate: 换 is e4 (rank 512). None of 我换, 换号, 换号码, 号码了 is in the full SUBTLEX list.
5. **`ganshenme` 干什么: the meaning matches e6's `ganma` 干吗 in all but word order.** **likely**
   - 干什么 is «¿qué haces?; ¿para qué?» / "doing what?; what for?". 干吗 is «¿para qué?, ¿qué haces?» / "what for?, what are you up to?".
   - The script passes them because the strings differ, but on two buttons they cannot be told apart.
   - Make 干什么 the literal "do what" and leave «¿para qué?» to the note, which already gives it:
     - meaning es `hacer qué`, en `to do what`
   - Review F's style list suggests 你干吗不早说？ for 干吗. If that is applied, the near copy 你在干吗？/你在干什么？ goes too, and 你在干什么？ stays as the best example for 干什么.
6. **`xiangxiang-think` 想想: the meaning almost repeats e4's `kaolu` 考虑.** **likely**
   - 想想 is «pensárselo» / "to think it over". 考虑 is «pensárselo, considerar» / "to think over, consider".
   - Use the sense the note already teaches («pensar un poco»):
     - meaning es `pensar un poco`, en `to think for a bit`
7. **`zhi-stick` 支: "songs" collides with e5's `shou-song` 首 «(clasificador) canciones» / "(measure word) songs".** **likely**
   - 一支歌 exists (现代汉语词典 lists 支 for 歌曲), but 首 is the everyday measure word for songs. In a 首 question, 支 would be a wrong answer that looks right.
   - Replace:
     - meaning es `(clasificador de bolis y equipos)`, en `(measure word for pens, teams)`
     - note es `Para cosas con forma de palo: 一支笔 = un boli. También para equipos: 一支球队. Las canciones se cuentan con 首: 一首歌.`
     - note en `For stick-shaped things: 一支笔 = a pen. Also for teams: 一支球队. Songs take 首: 一首歌.`
8. **`s-jizhu-wo-de-hua` 记住我的话: en "Mark my words." is an idiom that announces a prediction ("mark my words, he'll be back").**
   - The Chinese, like the es «No olvides lo que te digo.», says "remember what I'm telling you".
   - Replace meaning.en with `Remember what I'm telling you.`
   - **likely**
9. **`tai-machine` 台: note.es «Solo significa «plataforma»» reads as "it only means platform".** This contradicts the first sentence, which gives it as a measure word. Review A found the same problem in 被. **certain**
   - Replace the note:
     - es `Para aparatos: 一台电脑, 一台电视. Su sentido propio es «plataforma»: 舞台 = escenario, 电视台 = canal de tele.`
     - en `For machines: 一台电脑, 一台电视. Its own meaning is "platform": 舞台 = stage, 电视台 = TV channel.`
10. **`yanzhong` 严重: the note says «una persona seria es 认真» / "a serious person is 认真".**
    - 认真 means "conscientious, in earnest". A serious person in the sense of stern or unsmiling is 严肃.
    - The useful contrast is "it's serious" against "I mean it". Replace the note:
      - es `严 (severo) + 重 (pesado; aquí zhòng). Para problemas y enfermedades, no para personas. «Lo digo en serio» es 我是认真的.`
      - en `严 (severe) + 重 (heavy; zhòng here). For problems and illnesses, not people. "I'm serious" is 我是认真的.`
    - 我是认真的 is this file's own example for 认真.
    - **likely**
11. **`daying` 答应: «decir que sí, prometer» / "to agree, promise" overlaps two other buttons.**
    - e4 保证 is «prometer, garantizar» / "to promise, guarantee". e5 同意 is «estar de acuerdo» / "to agree".
    - The core sense, which the note already gives, is saying yes to a request:
      - meaning es `decir que sí (a lo que te piden)`, en `to say yes (to a request)`
    - The example translation «Vale, te lo prometo» can stay.
    - **worth a second look**
12. **`jizhu` 记住: «memorizar, no olvidar» / "to memorize, keep in mind" shares "memorize" with e6's `ji-note` 记 «apuntar; memorizar» / "to note down; to memorize".**
    - Replace meaning: es `grabarse (en la memoria)`, en `to commit to memory`.
    - The note's «quedarse con algo para siempre» also overstates. «grabárselo» is enough.
    - **worth a second look**
13. **Near copies of other files' examples.** WO-016 point 6 asks for distinct sentences. Each replacement was checked against the top 2000 and against the full SUBTLEX list: no span of adjacent tokens is a listed word. **worth a second look**
    - **跳舞**: `s-women-qu-tiaowu-ba` 我们去跳舞吧！ is close to e4's `s-women-tiao-ge-wu-ba` 我们跳个舞吧？. Replace with:
      - id `s-ni-hui-tiaowu-ma`
      - hanzi `你会跳舞吗？`
      - tokens `['你', '会', '跳舞', '吗']`
      - pinyin `nǐ huì tiào wǔ ma`
      - meaning es `¿Sabes bailar?`, en `Can you dance?`
    - **电脑**: `s-wo-de-diannao-huai-le` 我的电脑坏了。 repeats e4's 我的手机坏了。, with the same «Se me ha estropeado el…». Replace with:
      - id `s-wo-ba-bu-hui-yong-diannao`
      - hanzi `我爸不会用电脑。`
      - tokens `['我', '爸', '不', '会', '用', '电脑']`
      - pinyin `wǒ bà bú huì yòng diàn nǎo`
      - meaning es `Mi padre no sabe usar el ordenador.`, en `My dad can't use a computer.`
      - 爸 is e3. SUBTLEX lists 不会 (648 tokens), but it does not touch the entry word.
    - **比较**: `s-jintian-bijiao-leng` 今天比较冷。 repeats e4's 今天特别冷。. Replace with the note's own example:
      - id `s-zhege-bijiao-gui`
      - hanzi `这个比较贵。`
      - tokens `['这个', '比较', '贵']`
      - pinyin `zhè ge bǐ jiào guì`
      - meaning es `Este es bastante caro.`, en `This one's rather pricey.`
14. **Audio.** I could not test voices from here. **worth a second look**
    - `s-bie-dao-le-man-le` 别倒了，满了！
      - Out of context, 别倒了 is also "don't fall over" (dǎo), and a polyphone model may choose dǎo. e5's 我给你倒杯水 is unambiguous; this one is not.
      - If the device test says dǎo, replace with:
        - id `s-jiudian-dou-man-le`
        - hanzi `酒店都满了。`
        - tokens `['酒店', '都', '满', '了']`
        - pinyin `jiǔ diàn dōu mǎn le`
        - meaning es `Los hoteles están todos llenos.`, en `The hotels are all full.`
        - No span is a listed word.
    - `say: '甲'` on 假 is correct: 甲 has the single reading jiǎ.
    - For the device test, word cards:
      - 卡: kǎ; qiǎ is possible.
      - 吓: xià; hè is possible.
      - 混: hùn; hún is possible.
      - 区: qū; ōu is a surname.
      - 答应: dā ying; some voices say dá.
      - 研究: yán jiū; Taiwan voices say yán jiù.
    - For the device test, in sentences: 只 in 这只狗 (zhī).

### Answers to the author's questions

1. **Tones.**
   - **记住 jì zhù, 放下 fàng xià, 剩下 shèng xià: keep.** They match the app's own family: e5 留下 liú xià and e6 抓住 zhuā zhù.
     - One correction to the reasoning: CC-CEDICT gives 记住 as ji4 zhu5 (light), not full. MDBG also shows 位置 as wei4 zhi5.
     - 放下 and 剩下 are full in CC-CEDICT.
     - Both spellings are heard. Consistency inside the app decides.
   - **位置 wèi zhì: keep.** 现代汉语词典 gives a full tone with the light tone allowed.
   - **意识 yì shí: keep.** CC-CEDICT has yi4 shi2.
2. **Naturalness.**
   - **能用卡吗？: acceptable.**
     - SUBTLEX (2010) does not contain 刷卡 at all, and 刷 is not a top-2000 word, so 能刷卡吗 cannot pass the gate.
     - 可以用卡吗 would be equally fine.
   - **酒店就在城市中心: acceptable.**
     - The full list confirms your guess: 市中心 is its own SUBTLEX word (358 tokens). A 市|中心 split would be wrong.
     - 城市中心 is not listed, so 城市|中心 is right. It is a little more formal than 市中心, but people say it. Keep 中心.
   - **我到处找你！: natural.** 我到处找你呢！ is a touch more idiomatic (optional).
   - **帮我搬一下: natural** when the thing is in front of you.
   - **这些全部给你: natural.** 这些都给你 is more frequent, but 全部 is not forced, and it is the word being taught.
   - **Fine as written:**
     - 他一根头发都没有: natural, a joke about a bald man.
     - 我想交个中国朋友: 交个朋友 is the set phrase.
     - 他一米九: the everyday form.
     - 照我说的做: parents, bosses and instructors say it; it is not film-only.
     - 别倒了，满了: natural. For the audio, see finding 14.
3. **Translations.**
   - **我住在三楼: see finding 3.** If it is kept, «Vivo en el segundo» and the sentence note are correct.
   - **Correct as written:**
     - 打扰一下 = «Disculpe.» / "Excuse me."
     - 老板，买单！ = «¡Jefe, la cuenta!» (en "Boss, can we get the check?" is fine).
     - 合作愉快！ = «¡Un placer trabajar juntos!» / "A pleasure doing business!"
4. **Notes stated as fact: all true.**
   - **卡:** Wiktionary 卡, etymology 2: "Borrowed from English card".
   - **照:** 说文 照，明也，从火昭声.
   - **笔:** simplified ⺮ + 毛 (traditional 筆 is ⺮ + 聿).
   - **秒:** 说文 秒，禾芒也，从禾少声. Wiktionary lists "awn" among its obsolete senses.
   - **影响:** literally "shadow + sound".
   - **Components:**
     - 誓 (从言折声), 府 (从广付声), 座 (广);
     - 脱 (说文 消肉臞也，从肉兑声);
     - 病 and 疗 (疒), 组 and 织 (纟), 混, 洗 and 满 (氵), 恨 (忄), 热 (灬).
   - **Other glosses:**
     - 首 = head (说文 头也);
     - 闻 = hear (说文 知闻也，从耳);
     - 未来 = not yet come;
     - 存 = keep;
     - 研 = grind (说文 䃺也).
   - **Facts:** 一楼 is the ground floor. 朝阳区 is a district of Beijing. 城 = city wall and 市 = market, and the picture is framed as one.
5. **Memory aids: correctly framed.**
   - 忘: 说文 从心从亡，亡亦声, so 亡 is meaning as well as sound.
   - 交: 说文 交胫也, crossed legs, so "cross" is close to the original.
   - 双: traditional 雙 is a hand holding two birds; the two 又 work as a picture.
   - 组, 吓, 撞, 妹: the right-hand parts are phonetic, and the notes say «piensa en».
6. **Near pairs.**
   - **Fine:**
     - 那时 / 当时;
     - 忘记 / 忘 (a deliberate pair; the note says they are the same);
     - 记住 / 记得.
   - **有意思 / 有趣: acceptable.** They are synonyms, and 有意思 is far more frequent.
   - **一会儿 / 一下:** see the style list.
   - **记住 / 记:** see finding 12.
7. **Audio:** see finding 14.
8. **同性恋: I confirm the exclusion.**
   - It is the standard, neutral term, and the stated reason (frequency inflated by American film and TV, and low need in a first 1000 words) is about need, not register. That is consistent with the policy.
   - Including it would also be defensible. If the coordinator prefers that, give it a neutral meaning (es `homosexual, gay`, en `gay, homosexual`) and a neutral example.

### Exclusions

I agree with all 30. The reasons are accurate. Two are borderline but acceptable:

- **砸:** 砸了 "it flopped" and 搞砸 are everyday; 搞砸 is a different token.
- **法律:** it does occur in everyday talk.

I also agree with the 10 borderline inclusions.

### Style suggestions (not errors)

- `quanbu` note.en: "I ate the lot" is British. The course uses American English. Prefer `I ate it all`.
- `shou-receive` 收: «aceptar, cobrar; recoger» starts with the same word as e4 接受 «aceptar». Consider es `cobrar, aceptar; recoger`, en `to take (payment), accept; to put away`.
  - Review E's style note on 收 quotes an older wording («recibir, aceptar»). The current one already avoids 收到 «recibir».
- `yihuir` 一会儿: en "a while, a bit" shares "a bit" with e2 一下 "a moment, a bit". Prefer `a little while`.
- `liyou` 理由: es «excusa, motivo» and en "reason, excuse" are in opposite orders. Make en `excuse, reason`, or es `motivo, excusa`. Either keeps them apart from e4 原因.
- `zhao-as` 照: the note explains 照片 and 照镜子 but not the taught sense. Consider adding «照我说的 = según lo que digo» / "照我说的 = as I say".
- `bijiao` 比较 note: when choosing between two things, 哪个比较贵？ does mean "which is more expensive?". Consider «Sin comparar con nada, 比较贵 = bastante caro» / "With nothing to compare to, 比较贵 = rather pricey".
- `s-ni-zuijin-hun-de-zenmeyang`: the es drops 最近. Prefer `¿Qué tal te va últimamente?`.
- `s-wo-you-yige-didi` 我有一个弟弟 runs parallel to e6's 我有一个哥哥. An alternative with no span listed in SUBTLEX:
  - hanzi `我弟弟比我高。`
  - tokens `['我', '弟弟', '比', '我', '高']`
  - pinyin `wǒ dì di bǐ wǒ gāo`
  - meaning es `Mi hermano pequeño es más alto que yo.`, en `My little brother is taller than me.`
- `s-rang-wo-kan-yi-yan` 让我看一眼 is close in meaning to e1's 让我看看. It is acceptable, because 眼 needs 看一眼.
- `s-bie-danxin-weilai` 别担心未来 sounds a little like a poster. It is acceptable.

### Count

- 118 new words and 120 new sentences, each checked on every field.
- 120 entries, including the 2 course words 十 and 火, and 30 exclusions: all 150 ranks.
- 1 `say` override (假 → 甲), correct.
- 14 findings: 1 certain, 9 likely, 4 worth a second look.
- Nothing in the file was skipped. Real TTS output was not verified.

## Language re-check

_`linguist-reviewer`, separate run. I re-checked every item changed after reviews D, E, F and G, the engine change for D11, and the segmentation of all 492 examples in e4–e7 against the full SUBTLEX-CH list. I edited no content; this section is my only edit._

### Verdict: **changes required** (three small items in e5: fixes 1–3). Everything else passes.

### Status of each finding

- **Review D.**
  - Findings 1–10 were applied exactly as written. The new sentences for 跳, 久, 马, 球 and 发 are correct: hanzi, pinyin, tokens, es/en, and the optional 匹 sentence note.
  - Finding 12 was applied with the fallback 我想换个房间。, which is correct. 我想换钱 is gone.
  - Finding 11 was resolved in the engine (see below).
  - All 13 style items were applied correctly.
- **Review E.**
  - Findings 1–7 were applied exactly as written. 血 is now `xue-blood` xuè, with no `say`, and `s-ni-liu-xue-le` is nǐ liú xuè le. The old ids are gone, and nothing refers to them. 看上去 is kàn shang qu in the word, the sentence and both notes.
  - All 12 style items taken up are correct, including 这样不行。 (`zhè yàng bù xíng`).
  - `kao-lean` was **applied with a problem**: see fix 3.
- **Review F.**
  - Findings 1–12 were applied exactly. That includes 小点儿声！ (`xiǎo diǎn r shēng`) and the rewritten 屁股 and 克 exclusion reasons.
  - Finding 13 (TTS for 干吗, 精神 and 藏) is still open for the device test, which is acceptable.
  - All 15 style items taken up are correct, including 你干吗不早说？ (`nǐ gàn má bù zǎo shuō`) and 你怕鬼吗？.
  - Skipping 这部电影 is acceptable.
  - The coordinator's `wai-outside` «fuera de; extranjero» / "outside of; foreign" is correct and separates it from 外面 «fuera».
- **Review G.**
  - Findings 1–13 were applied exactly as written. The seven new sentences are correct.
    - 日子过得真快 writes 过 as guò, the full verb, which is right. 我爸不会用电脑 writes bú huì.
  - Finding 14 (别倒了，满了！) is conditional on a device test and still open, which is acceptable.
  - All 8 style items taken up are correct.
- **Old sentences.** All 21 replaced sentence ids are gone from `src/content/`. No sentence is left unused.

### Engine change (review D, finding 11)

**Resolved.**
- `clashes()` in `src/engine/exercises.ts` now rejects any candidate whose pinyin equals the target's, in every mode. Every randomly drawn multiple-choice option goes through `pickOptions`: lessons, Essentials, review and unit tests. Dialogue options are written by hand and are not affected.
- 呆 `dai-dazed` and 待 `dai-stay` are both `dāi`, so neither can be a wrong option for the other.
- The spec now states the rule ("Homophones and variant spellings").
- `npx vitest run src/content src/engine`: 2971 pass. `npx tsc --noEmit -p .`: clean.
- One residual gap, outside D11 and not blocking: `buildTiles()` does not filter decoys by pinyin.
  - A build exercise for 你就在这儿呆着 can get a 待 tile, and 我今天在家待着 can get a 呆 tile.
  - The grading compares the built string exactly, so a learner who picks the variant spelling is marked wrong.
  - The odds are low, because three decoys are drawn from a large vocabulary. An engine order could drop decoys whose pinyin equals a sentence token's.

### Remaining fixes

These come from the full-list segmentation scan. Review E checked only against the top 2000, and run E's fixes did not re-scan.

1. **e5 entry `fen` 分 → `s-ba-dian-shi-fen` 八点十分 (seed): 十|分 joins into 十分 "very".** **likely**
   - 十分 is SUBTLEX #1466: inside the top 2000, and named in the spec as a lexicalised join. In 八点十分 the segmenter will take 十分 as one word, so 分 is not a token.
   - No new Chinese is needed. Point the entry at the course's other clock sentence:
     - `{ word: 'fen', example: 's-cha-wu-fen-ba-dian' }, // 605 分 · 差五分八点。`
   - 差五分八点 (`chà wǔ fēn bā diǎn`, «Las ocho menos cinco.» / "Five to eight.") has two joins: 五|分 (88 tokens) and 八|点 (321). Both are transparent, like 三点. No other entry uses this sentence.
   - The u6 lesson still uses `s-ba-dian-shi-fen`, so nothing is deleted.
2. **e5 `ti-mention` 提 → `s-bie-ti-le` 别提了！: 别|提 is a SUBTLEX word (595 tokens, #3541).** **worth a second look**
   - 别提(了) is a set phrase, "don't even go there" or "it was awful". The translations («¡Ni me hables!» / "Don't even get me started!") use that idiomatic sense, not «mencionar» on the button.
   - Replace with:
     - id `s-ni-bie-zai-ti-le`
     - hanzi `你别再提了。`
     - tokens `['你', '别', '再', '提', '了']`
     - pinyin `nǐ bié zài tí le`
     - meaning es `No vuelvas a sacar el tema.`, en `Don't bring it up again.`
   - None of 你别, 别再, 再提, 提了 or any longer span is in the full SUBTLEX list. The id and hanzi are unused.
   - Point the entry at the new id, update its comment, and delete `s-bie-ti-le`.
3. **e5 `kao-lean` 靠 note.es: «Ojo: 靠！ solo es una palabrota.» reads as "靠! is only a swear word".** **likely**
   - This is the same ambiguity as review D's finding 8. It contradicts the meaning on the button, and the en ("on its own") is what is meant.
   - Replace note.es with:
     - `También es «junto a»: 靠窗 = junto a la ventana, muy útil en el avión o en el tren. Ojo: 靠！ a secas es una palabrota.`

Every other join that the full-list scan found on an entry word is a transparent combination, and acceptable under the spec:
- e5: 一|万, 关|门, 星期|五 (seed), 这|部, 吃|药 and 流|血 ("flow blood").
- e6: 坐|船, 一|日, 门|外 and 六|点.
- e7: 一|眼, 一|根 and 十|秒.

### Meanings and ids (all of `src/content/`, 1,794 items)

- **Ids:** no duplicates.
- **Sentences:** no two have the same hanzi.
- **Meanings:** no e4–e7 word item has an es or en meaning identical to any other word item.
  - Eight pairs elsewhere do share one. All eight were already in HEAD and are deliberate synonyms whose notes say so: 妈/妈妈, 星期/周, 这儿/这里, 那儿/那里 (en only), 里/里面 (es only), 但是/可是, 出/出去 (es only), 些/一些 (en only).
  - `clashes()` keeps each pair apart, because the meanings are identical. They are outside WO-016's files.

### Style suggestions (not errors)

- `s-wo-zai-men-wai-deng-ni`: es «Te espero en la puerta.» loses the 外 that the en keeps. Prefer `Te espero fuera, en la puerta.`
- `ji-note` 记 note: «记住 = quedarse con algo» / "记住 = to memorize" no longer matches 记住's new meaning. Prefer `记住 = grabárselo` / `记住 = to commit to memory`.
- Result E's own tables still describe the old 血 (xiě, `say: '写'`, five overrides) and 看上去 kàn shàng qu. The "Fixes applied (run E)" subsection records the change, so this is documentation only.

### Count

- 102 changed items re-checked:
  - review D: 25 (12 from findings, 13 from style);
  - review E: 25 (11 from findings, 14 from style);
  - review F: 29 (13 from findings, 15 from style, 1 coordinator change), plus 2 exclusion reasons;
  - review G: 23 (15 from findings, 8 from style).
- For each: hanzi, pinyin and tone changes, tokens, es/en, notes and naturalness. Token pinyin was compared by script with the same word elsewhere. The only differences are 个 ge, 不 bú and the verb 过 guò.
- 21 removed sentence ids confirmed gone.
- 492 examples (e4–e7) scanned against the full SUBTLEX-CH-WF list, joins of 2 to 5 tokens.
- 1 engine change verified, with tests and typecheck.
- Not verified: real TTS output. D11 is closed. F13 and G14 stay open for the device test, together with WO-014's A6, B11 and C17.

## Close-out (coordinator)

- **Re-check fixes applied to e5:**
  - 分 now points at the course sentence 差五分八点. It no longer uses 八点十分, which contains 十分, "very".
  - 提 uses the new 你别再提了。 (`s-ni-bie-zai-ti-le`); `s-bie-ti-le` is removed.
  - The 靠 note now says «a secas».
- **Engine changes:**
  - `clashes()` in `src/engine/exercises.ts` now keeps items with identical pinyin apart in every mode, not only by ear. This closes review D finding 11 (呆 / 待).
  - Build exercises no longer offer a spare tile that reads the same as a token in the sentence. This closes the gap the re-check found.
- **Tiers:** a top-500 tier now sits before "all".
- **Loading:** e4–e7 load with e1–e3, in the background after start-up. The start-up chunk is unchanged at about 155 kB gzipped.
- **File change:** e3 is renamed `e3-ranks-251-400.ts`, and its six seeds beyond rank 400 moved to e4 and e5.
- **Totals for the whole list:**
  - 869 entries from the top 1000, covering 78.6% of SUBTLEX-CH tokens;
  - 779 words defined in the essentials files and 815 sentences;
  - this order added 470 words and 483 sentences.
- **Still open:** the text-to-speech checks on a real device. These are reviews F 13 and G 14 (干吗, 精神, 藏, 转, 别倒了), and the WO-014 particle list.
- `npm run check`: see the commit.
