# WO-012 · History cards for unit 7

| | |
| --- | --- |
| **Status** | done |
| **Owner** | `history-writer` |
| **May edit** | `src/content/history.ts`, this file |
| **Gates** | G1, G3 |

## Goal

Three cards for the lessons of unit 7, "Getting around" (WO-011). Each card connects to the lesson's theme and gives the learner one Chinese keyword to take away.

## Cards

| Id | Unlocked by | Subject | Suggested keyword | Art key |
| --- | --- | --- | --- | --- |
| `h-marco-polo` | `l-where` | Marco Polo and the Yuan: a European in Khanbaliq (Beijing), what his book described, and the doubts historians still discuss | 元 (Yuán) or 北京 | `caravan` |
| `h-compass` | `l-directions` | The compass: the Han "south-pointer" spoon for divination, the Song navigation compass; why Chinese says 指南 "point south" | 指南针 | `compass` |
| `h-grand-canal` | `l-transport` | The Grand Canal: begun under the Sui about 1,400 years ago, linking north and south; still in use; UNESCO 2014 | 运河 | `canal` |

## Rules

- Follow `factory/specs/history-spec.md` (or the history section of `content-spec.md`) and the style of the latest cards in `src/content/history.ts`: Spanish first, American English, paragraphs ≤ 320 characters, era label, a keyword with pinyin and a meaning in both languages.
- **Every date and claim checked against two independent sources**, listed under Result. Stay conservative where historians disagree (Marco Polo: say what is debated, do not take sides).
- Keep cards in chronological order in the file.
- The illustrator adds the three art keys to `HistoryArt` and draws them in WO-013, in parallel. Use the keys in the table; if they are not in `types.ts` yet when you finish, say so under Result.
- Check with `npx vitest run src/content` (the gate may fail on lessons that do not exist yet; everything about your cards must pass).

## Result

`history-writer`, 2026-12-14.

- Three cards added to `src/content/history.ts` in chronological position: `h-compass` (Han to Song, 1st–12th c.) and `h-grand-canal` (Sui, from 605), both after `h-silk` and before `h-tang`; `h-marco-polo` (Yuan, c. 1275–1291) after `h-moon-festival` and before `h-ming`.
- Art keys `caravan`, `compass` and `canal` are already in the `HistoryArt` union in `types.ts` (added by `illustrator`, WO-013). No type changes by me.
- Each card is unlocked by exactly one lesson in `src/content/units/u7-around.ts`: l-where → h-marco-polo, l-directions → h-compass, l-transport → h-grand-canal.
- Paragraph lengths (es/en, limit 320): h-compass 270/271, 252/236, 164/138; h-grand-canal 202/199, 206/200, 223/223; h-marco-polo 279/289, 215/224, 257/250.
- `npx tsc --noEmit`: passes. `npx vitest run src/content`: 261/261 pass. `npm test`: 320/320 pass. `npm run check` not run (it builds into `dist/` and runs the smoke test, and other agents share the checkout); the release step should run it once WO-011 and WO-013 are in.

**Links to the lessons.** h-marco-polo (l-where): 北京 "capital del norte", the city where it all happens. h-compass (l-directions): 指南针 "point south" and Beijing's 往北走, which reuses the lesson's 往 + direction + 走 pattern. h-grand-canal (l-transport): 运河 "transport river", read like the lesson's 火车 "fire vehicle".

**For `linguist-reviewer`**, Chinese that is new in this order:

- Keywords: 北京 Běi jīng (capitalised as a proper noun, like `Hàn yǔ` and `Cháng chéng`), 指南针 zhǐ nán zhēn, 运河 yùn hé.
- In the text: 北京; 指南针; 往北走 (北 has not been taught; only shown, not spoken); 运河, 运, 河; 火车 (taught in l-transport).
- Glosses to check: 指南针 «aguja que señala el sur» / "south-pointing needle"; 运河 «río para transportar» / "transport river"; 北京 «capital del norte» / "northern capital".
- Spanish exonym: «Janbalic» for Khanbaliq (the form used by Spanish Wikipedia; please confirm it reads naturally, or suggest «Kanbalik»).

**For the reviewer, on Marco Polo.** As the order asks, the card does not take sides. For the record: most specialists who answered Wood (Rossabi, de Rachewiltz, Jackson, Vogel) think he did reach China and probably exaggerated his role. "El debate sigue / The debate goes on" is accurate, since the question is still argued in print, but it should not be strengthened into "nobody knows".

### Sources

Britannica, UNESCO's own site and several museum pages refuse automated access, so the sources below are the ones that could actually be read on 2026-12-14. "Read" means the page itself was opened; "(search)" means the claim was confirmed only from the search result text.

#### h-marco-polo · Marco Polo and the Yuan (`l-where`)

| Claim | Sources |
| --- | --- |
| According to his book, reached Kublai's court around 1275 (1274 or early 1275) | National Geographic, "Marco Polo in China" (archival), https://www.nationalgeographic.com/history/article/marco-polo-in-china-archival (read: "in the year 1274 or early 1275") · World History Encyclopedia, "Marco Polo", https://www.worldhistory.org/Marco_Polo/ (search: "in 1275 CE … reached the court of the Khan at his summer capital of Shangdu") |
| About 17 years in China by his own account; left in 1291 (some sources say late 1290) | National Geographic (above: "17 years in China", "departure for Venice in 1291") · Wikipedia, "Marco Polo", https://en.wikipedia.org/wiki/Marco_Polo (search: left late 1290 or early 1291, back in Venice 1295). The era label says "c. 1275–1291". |
| Served the Yuan (the Mongol dynasty) as a court functionary | Museo Galileo, "Marco Polo", https://mostre.museogalileo.it/framauro/en/cosmography-and-sources/merchants-and-travelers/marco-polo.html (read: "visit many cities of the empire as a court functionary") · Columbia Asia for Educators, M. Rossabi, "Did Marco Polo Really Go To China?", https://afe.easia.columbia.edu/mongols/pop/polo/mp_essay.htm (read: he worked for the Mongol Yuan rulers) |
| The capital (Khanbaliq / Dadu) stood where Beijing is today | National Geographic (above: "Daidu, today part of Beijing") · Museo Galileo (above: "reached modern-day Beijing, the recently founded capital") · Wikipedia, "Dadu (Beijing)", https://en.wikipedia.org/wiki/Dadu_(Beijing) (search: "at the center of modern Beijing") |
| 北京 = "northern capital"; the name came later, under the Ming (1403, Yongle) | Wikipedia, "Names of Beijing", https://en.wikipedia.org/wiki/Names_of_Beijing (search: name first used in 1403 under Yongle) · 新京报 (Beijing News), https://m.bjnews.com.cn/detail/163271124914976.html (search: 永乐元年 (1403) 北平府升格为"北京"). The card gives no year, only "after, under the Ming". |
| Prisoner in Genoa around 1298; dictated the book to a fellow prisoner, Rustichello (da Pisa) | Museo Galileo (above: written with Rustichello "probably during his imprisonment in Genoa in 1298") · Wikipedia, "The Travels of Marco Polo", https://en.wikipedia.org/wiki/The_Travels_of_Marco_Polo (search: dictated in prison in Genoa, 1298–1299) |
| The book describes paper money made from mulberry bark | National Geographic (above: "correctly wrote that it was made from mulberry bark") · Medievalists.net on H. U. Vogel's study (May 2012), https://www.medievalists.net/2012/05/marco-polo-really-did-go-to-china-new-study-finds/ (read: "how paper for money was made from the bark of the mulberry tree") |
| "Black stones" that burn like logs: coal | National Geographic (above: "black stones … which burn like logs") · Facts and Details, "Marco Polo's descriptions of China", https://factsanddetails.com/china/cat2/4sub8/entry-5456.html (search: "black stone" burnt for warmth, i.e. coal) |
| Doubts: no Great Wall, no tea; his name not found in Chinese records | Columbia / Rossabi (above: Great Wall, tea, absence from Chinese sources discussed) · Medievalists.net (above: Great Wall; "appear in no Chinese document") · P. Jackson, "Marco Polo and his 'Travels'", BSOAS 1998, https://www.amherst.edu/system/files/Jackson%20Marco%20Polo.pdf (search: name "has so far not come to light in any Chinese source"). Frances Wood, *Did Marco Polo Go to China?* (1995), via Wikipedia, https://en.wikipedia.org/wiki/Did_Marco_Polo_Go_to_China%3F (search) |
| Counter-argument: accurate details of Yuan salt production and paper money | Medievalists.net on Vogel (above: salt centres Changlu, Lianghuai, Liangzhe, Yunnan check out against Yuan documents) · University of Tübingen press release, 16 Apr 2012, https://uni-tuebingen.de/uploads/media/12-04-16MarcoPoloengl.pdf (search) · Vogel, *Marco Polo Was in China: New Evidence from Currencies, Salts and Revenues* (Brill, 2013), https://publikationen.uni-tuebingen.de/xmlui/handle/10900/123363 (search) |

Left out on purpose: the claim that he was governor of Yangzhou and the Xiangyang siege engines (both doubted even by his defenders); chopsticks and foot-binding (often listed, but not in the two sources I could read); "Khanbaliq means city of the khan" (only one source found).

#### h-compass · The south-pointer and the compass (`l-directions`)

| Claim | Sources |
| --- | --- |
| A Han-dynasty book of the 1st century (Wang Chong's *Lunheng*) speaks of a south-pointing ladle/spoon (司南之杓) | Wikipedia, "History of the compass", https://en.wikipedia.org/wiki/History_of_the_compass (read: *Lunheng* c. 70–80 CE, "comes to rest pointing at the south") · Hakai Magazine, "The South Pointing Spoon", https://hakaimagazine.com/?p=29817 (read: *Lun Heng*, Han dynasty, around 60 CE). Sources differ on the decade, so the card says only "siglo I / 1st century". |
| The familiar lodestone spoon on a board is a 20th-century reconstruction; no original has been found | Jiang Xiaoyuan (江晓原, historian of science), "关于四大发明的争议和思考", *Jiefang Daily* 11 Sep 2011, republished https://www.aisixiang.com/data/117879.html (read: image "王振铎在20世纪40年代假想出来的"; "迄今并未发现任何古代的司南实物") · Needham Research Institute archive, Cambridge, "漢代司南模型 model of a 'south pointing spoon' with base, c.1950s–1970s", https://archivesearch.lib.cam.ac.uk/repositories/21/archival_objects/503173 (search: modern model made under the Museum of Chinese History) |
| How it worked (even whether it was magnetic) is still debated | Wikipedia, "History of the compass" (above: the passage "does not explicitly mention magnetism") · C. Cullen, note in *Early China*, https://resolve.cambridge.org/core/journals/early-china/article/some-further-points-on-the-shih/51924983EEEA581F317FF2833A9FFC4A (search: Harper's "doubts about the reality of this device are none the less well justified") · Jiang Xiaoyuan (above) |
| Around 1088 Shen Kuo (*Dream Pool Essays*) described a needle rubbed with lodestone that points south | Wikipedia, "Shen Kuo", https://en.wikipedia.org/wiki/Shen_Kuo (read: completed 1088, needles magnetised by rubbing with lodestone) · AAAS, "Shen Kuo: first Renaissance man", https://www.aaas.org/shen-kuo-first-renaissance-man (read: "written around 1088 A.D.", first mention of the magnetic compass) |
| …but slightly east of due south (declination) | Wikipedia, "Shen Kuo" (read: "always displaced slightly east rather than pointing due south") · AAAS (above: magnetic north not true north; worked out the declination) · Douban entry quoting the text "然常偏东，不全南也", https://book.douban.com/subject/1033960/ (search; some editions read 常微偏东) |
| A book of the early 12th century (Zhu Yu, *Pingzhou Ketan*, 1111–1117) says sailors looked at the needle in dark weather | Wikipedia, "History of the compass" (read: 1111–1117, "in dark weather they look at the south-pointing needle", earliest explicit record at sea) · Hakai Magazine (above: Zhu Yu, early 12th century, sailors "look at the south pointing needle" in dark weather) |
| In Beijing, with its grid of streets, many people give directions by compass points rather than left/right; 往北走 | Central News Agency (中央社), "北京人腦袋內建羅盤", 19 Jun 2019, https://www.cna.com.tw/news/acn/201906190205.aspx (read: others say 前後左右, Beijing people say 東西南北; checkerboard streets, "每一個十字路口都是一個指南針") · GoEast Mandarin, "Directions in Chinese", https://goeastmandarin.com/learn-the-terms-for-directions-in-mandarin-to-use-in-china/ (read: "some speakers in northern cities readily use compass points"). Worded as "mucha gente / many people", not "everyone". |
| 指南针 = "south-pointing needle" | MDBG / Wiktionary entries for 指南针, 指南, 针 (dictionary; for `linguist-reviewer`) |

Left out on purpose: "the first compass in the world" and any claim that the Han spoon was magnetic or used for navigation. The "south-pointing fish" of the *Wujing Zongyao* (1040–1044) was left out for length.

#### h-grand-canal · The Grand Canal (`l-transport`)

| Claim | Sources |
| --- | --- |
| China's major rivers run west to east | Columbia Asia for Educators, "Arteries of the Empire", https://afe.easia.columbia.edu/china/geog/arteries.htm (read: "The major rivers in China run west-to-east") · Wikipedia, "Grand Canal (China)", https://en.wikipedia.org/wiki/Grand_Canal_(China) (read: the canal links the Hai, Yellow, Huai, Yangtze and Qiantang rivers north–south) |
| Purpose: carry rice/grain from the Yangtze valley to the court and armies in the north | Columbia (above: "shipment of grain from the productive lower Yangtze valley to the Sui capital near Loyang") · National Geographic, "Grand Canal" (2013), https://www.nationalgeographic.com/magazine/article/grand-canal (read: move rice from the Yangtze region north to feed his court and armies) |
| Older canals existed; the oldest from about 486 BCE (Hangou, King Fuchai of Wu) | Wikipedia (above: 486 BC, Hangou) · 文物说史「运河千里开通途」, Gansu provincial commission, 31 Dec 2021, via Sina, https://news.sina.cn/gn/2021-12-31/detail-ikyamrmz2295094.d.html (read: 公元前486年 夫差 开挖邗沟) |
| From 605 the Sui joined them into one network | Columbia (above: main course completed in 605 by connecting existing sections) · National Geographic (above: built by Emperor Yang; official completion 605, about six years of work) · Wikipedia (above: 604–609). Card says "a partir de 605 / from 605" to cover the spread. |
| The Yuan extended it to their capital (today's Beijing) | Columbia (above: a new canal to ship Yangtze grain directly to the Yuan capital at Peking) · Wikipedia (above: summit section dug in the 1280s, direct Hangzhou–Beijing waterway) |
| Cargo barges still use the southern part | Wikipedia (above: south of the Yellow River it "remains in heavy use by barges carrying bulk cargo") · National Geographic (above: southern section active, "still in use today") · Columbia (above: "continued in uninterrupted use to the present day") |
| UNESCO World Heritage Site since 2014 (22 June 2014, Doha) | UNESCO World Heritage Committee decision 38 COM 8B.23, https://whc.unesco.org/en/decisions/6109 (search) · China Daily, World Heritage 2014, https://www.chinadaily.com.cn/culture/worldheritage2014.html (search) · Wikipedia (above, read) |
| 运 "to transport", 河 "river"; 火车 "fire vehicle" | MDBG / Wiktionary (dictionary; for `linguist-reviewer`); 火车 matches the note in WO-011 |

Left out on purpose: "the longest canal in the world" (only Chinese state media and Wikipedia say it, and lengths vary between 1,776 and 1,794 km); labour figures (sources give "over a million" for different sections); the claim that the canal caused the fall of the Sui (contested); the 2022 full re-watering (true, but space).

## Language review

`linguist-reviewer`, 2026-12-14. Scope: the three new cards in `src/content/history.ts` (`h-compass`, `h-grand-canal`, `h-marco-polo`). I checked every keyword, every piece of Chinese in the body text, the era labels, the titles and all nine paragraphs in both languages. I did not re-verify the historical sources; I only flagged claims that read as overstated or that the text does not support.

### Chinese checked

| Where | Chinese | Verdict |
| --- | --- | --- |
| h-compass keyword + ¶1 | 指南针 zhǐ nán zhēn, «brújula (literalmente, «aguja que señala el sur»)» / "compass (literally "south-pointing needle")" | Correct: simplified forms, tones, glosses. 指 + 南 + 针 = point + south + needle. No polyphones, so the keyword audio is safe. |
| h-compass ¶3 | 往北走 «ve hacia el norte» / "head north" | Natural. This is exactly how people give directions in Beijing (往北走两百米…), and it uses the lesson's 往 + direction + 走 pattern. 往 is wǎng in the current standard. Body text is not spoken (`History.tsx` renders it as plain text), so there is no audio risk. 北 is new here but has already been seen in the 北京 keyword of `h-marco-polo` (l-where comes before l-directions). |
| h-grand-canal keyword + ¶3 | 运河 yùn hé; 运 «transportar» / "to transport"; 河 «río» / "river"; gloss «río para transportar» / "transport river" | Correct. See finding 2 on how the text uses 运河. |
| h-grand-canal ¶3 | 火车 «vehículo de fuego» / "fire vehicle" | Correct, and it matches the note in u7-around.ts. |
| h-marco-polo keyword + ¶1 | 北京 Běi jīng, «Pekín (literalmente, «capital del norte»)» / "Beijing (literally "northern capital")" | Correct. Capitalisation and spacing follow the existing `Hàn yǔ` and `Cháng chéng`. «Pekín» is the recommended Spanish form. The keyword audio is safe. |

### Should fix

1. **h-grand-canal ¶3: 运河 is "canal", not the name of the Grand Canal.** "En chino se llama 运河" / "In Chinese it is 运河" says the Grand Canal is called 运河. It is 大运河 (or 京杭大运河); 运河 is the ordinary word for any canal. The keyword gloss ("canal") is already right; only the sentence is wrong. *Confidence: certain.*
   - es: `Hoy, por el tramo sur del Gran Canal siguen pasando barcazas de carga, y desde 2014 es Patrimonio de la Humanidad. En chino, un canal es 运河: 运, «transportar», y 河, «río». Como 火车, «vehículo de fuego», el nombre se explica solo.` (227 chars)
   - en: `Today cargo barges still use the southern part of the Grand Canal, and since 2014 it has been a World Heritage Site. In Chinese, a canal is 运河: 运, "to transport", and 河, "river". Like 火车, "fire vehicle", the name explains itself.` (229 chars)

2. **h-marco-polo ¶3: false balance, and es/en mismatch.** "Algunos… Otros… El debate sigue" reads as an even split. The Result note above says most specialists who answered Wood think he did reach China. The brief allows the card to go as far as that and no further, and saying it is more accurate than an even split. Separately, the Spanish «la sal» does not match the English "salt-making"; Vogel's argument is about salt production. *Confidence: likely (framing); certain (mismatch).*
   - es: `Algunos historiadores dudan de que llegara a China: no menciona la Gran Muralla ni el té, y su nombre no aparece en ningún documento chino conocido. Pero la mayoría de los especialistas cree que sí llegó, porque describe con exactitud cosas como la producción de sal y el papel moneda de los Yuan. El debate sigue.` (314 chars)
   - en: `Some historians doubt he ever reached China: he does not mention the Great Wall or tea, and his name has not been found in any Chinese record. But most specialists think he did, because he describes things like Yuan salt-making and paper money accurately. The debate goes on.` (275 chars)
   - This goes no further than "most specialists think he reached China". It does not say he was proven to, and it keeps "the debate goes on".

3. **h-marco-polo ¶1: «Janbalic».** It is attested: it is the title of the Spanish Wikipedia article, which also gives *Cambuluc* and *Cambalú*. But it uses the *jan* spelling, which the RAE's *Diccionario panhispánico de dudas* calls very rare («kan» is the only form in current use). The card's own title uses «Kan», so the same card spells "khan" two ways. «Kanbalik» is not an established Spanish form, so I do not recommend it. The best fit for this card is «Cambaluc», the name Marco Polo himself uses and the one in Spanish editions of his book (e.g. the chapter «De la ciudad de Cambaluc»). English keeps "Khanbaliq". *Confidence: likely.*
   - es: `Según su libro, el veneciano Marco Polo llegó a la corte de Kublai Kan hacia 1275 y pasó unos 17 años al servicio de los Yuan, la dinastía mongola. Su capital, Cambaluc, estaba donde hoy está Pekín: en chino, 北京, «la capital del norte», un nombre que llegó después, con los Ming.` (279 chars)
   - en: unchanged.

4. **h-compass ¶1: es/en say different things.** In «aún se discute cómo era», Spanish says "what it was like"; English says "how it worked is still debated". The sources (Jiang Xiaoyuan; whether it was magnetic at all) support "how it worked". *Confidence: certain.*
   - es: `En chino, la brújula es 指南针: «aguja que señala el sur». Ya en el siglo I, un libro Han hablaba de un «cucharón que señala el sur». La famosa cuchara de imán sobre un tablero es una reconstrucción del siglo XX: no se ha hallado ninguna original y aún se discute cómo funcionaba.` (277 chars)
   - en: unchanged.

5. **h-grand-canal ¶2: "the earliest from about 486 BCE" can be read as "China's first canals".** As written, «los primeros de hacia el 486 a. C.» / "the earliest from about 486 BCE" can mean the earliest canals in China. That is contestable: other Wu-era canals, such as the 胥河 traditionally dated 506 BCE, are claimed as older. The sources support only the narrower claim that the Hangou (486 BCE) is the oldest section of what became the Grand Canal. *Confidence: likely.*
   - es: `Ya había canales más antiguos (el primer tramo, de hacia el 486 a. C.), pero a partir del año 605 la dinastía Sui los unió en una gran red. Siglos después, los Yuan la llevaron hasta su capital, la actual Pekín.` (211 chars)
   - en: `Older canals already existed (the first stretch dates from about 486 BCE), but from 605 the Sui dynasty joined them into one great network. Centuries later, the Yuan extended it to their capital, today's Beijing.` (212 chars)

### Style suggestions (not errors)

- h-marco-polo ¶2: «un dinero de papel hecho con corteza de morera» is a little awkward. «papel moneda hecho con corteza de morera» is more natural, and it matches ¶3, which already says «papel moneda».
- h-compass ¶2: the English "though slightly to the east" is clearer as "though slightly east of due south". The Spanish «algo desviada hacia el este» is fine.
- h-compass ¶2: «Lo seguro llega con los Song» is fine. «Las pruebas firmes llegan con los Song» would track the English "The firm evidence" more closely.
- h-grand-canal: the card does not name the Grand Canal until ¶3 (the title is «Un río hecho a mano»). Optionally name it in ¶1 or ¶2.
- h-compass ¶3: «ve hacia el norte» is correct. «sigue hacia el norte» is slightly more idiomatic for spoken directions in Spain. Either is fine.

### Count

3 cards checked in full: 3 keywords (hanzi, pinyin, es and en meanings), 8 pieces of Chinese in the body text (指南针, 往北走, 运河, 运, 河, 火车, 北京, plus the repeated 指南针), 3 era labels, 3 titles, 9 paragraphs × 2 languages = 18 paragraphs. Each replacement above was measured and is ≤ 320 characters. I found no tone, character or pinyin errors in these three cards.

Not verified by me: the historical sources themselves (the brief does not require it). The «Cambaluc» recommendation rests on Spanish Wikipedia and Spanish editions of the *Libro de las maravillas*; the «kan»/«jan» point rests on the DPD entry «kan».

### Verdict

**Changes required.** Items 1 and 4 are certain. Items 2, 3 and 5 are recommended so the card stays conservative and consistent. When the author has applied the fixes, I will re-check only the changed paragraphs.
