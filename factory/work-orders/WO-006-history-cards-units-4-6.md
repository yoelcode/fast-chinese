# WO-006 · History cards for units 4–6, and the owed source check

| | |
| --- | --- |
| **Status** | review |
| **Owner** | `history-writer` |
| **May edit** | `src/content/history.ts`, this file |
| **Gates** | G1, G3 |

## Goal

Eight new cards, one per new lesson, and the two-source check still owed (WO-002) for the existing Qin, Han, Tang, Song and Ming cards.

| Card id | `art` key | Unlocked by | Topic |
| --- | --- | --- | --- |
| `h-pinyin` | `pinyin` | `l-help` | How pinyin was created in the 1950s and why children learn it first |
| `h-wall` | `wall` | `l-yes-no` | The Great Wall: many walls over many dynasties; what is myth (seen from space) |
| `h-chopsticks` | `chopsticks` | `l-food` | Chopsticks: origins, etiquette that matters at a table today |
| `h-noodles` | `noodles` | `l-ordering` | The Lajia noodles (about 4,000 years old) and the north/south rice–wheat divide |
| `h-paper-money` | `money` | `l-paying` | Song-dynasty paper money (jiaozi) and today's phone payments |
| `h-zodiac` | `zodiac` | `l-today` | The 12-animal zodiac and the lunar new year |
| `h-su-song` | `clock` | `l-clock` | Su Song's astronomical clock tower (Northern Song, 11th century) |
| `h-moon-festival` | `mooncake` | `l-dates` | The Mid-Autumn Festival and the lunar calendar |

The art keys already exist (placeholders); `illustrator` is drawing them in parallel (WO-007). The lessons are being written in parallel, so until they exist the gate fails on "card unlocked by exactly one lesson" for these eight ids. That is expected; everything else must pass.

Keep the format of the existing cards: era, title, 2–3 paragraphs of at most 320 characters in each language, Spanish written first, a keyword with hanzi + pinyin + meaning. Place the cards in the array where they fit chronologically, if that is how the file is ordered.

## Sources

List two independent sources per card below (title + URL), and the same for Qin, Han, Tang, Song and Ming. Correct those five cards if a source contradicts them.

Britannica and several museum sites refuse automated access, so the sources below are the ones that could actually be read on 2026-12-14. "Read" means the page itself was opened; "(search)" means the claim was confirmed from the search result text only, without opening the page.

### h-noodles · Lajia noodles (`l-ordering`)

| Claim | Sources |
| --- | --- |
| 2005 announcement; Lajia, NW China; upside-down sealed bowl under ~3 m of sediment; ~4,000 years old | Lu Houyuan et al., "Millet noodles in Late Neolithic China", *Nature* 437, 967–968 (2005), https://www.nature.com/articles/437967a (search) · National Geographic, "4,000-Year-Old Noodles Found in China" (2005), https://www.nationalgeographic.com/history/article/4-000-year-old-noodles-found-in-china (read) |
| Made of millet, not wheat; method still debated | Same two · *Science China Earth Sciences* follow-up (2014), https://link.springer.com/10.1007/s11434-014-0663-1 (search: "remains controversial") |
| Broad divide: north eats more wheat (noodles, dumplings, buns), south more rice | Wikipedia, "Qinling–Huaihe Line", https://en.wikipedia.org/wiki/Qinling%E2%80%93Huaihe_Line (search) · National Geographic on Talhelm et al., *Science* 2014, https://www.nationalgeographic.com/history/article/140508-rice-wheat-psychology-china-food-thinking-world (search) |

Not claimed on purpose: an earthquake or flood sealing the bowl (one geologist's hypothesis); the exact dividing line (sources say Qinling–Huai or the Yangtze).

### h-chopsticks · Chopsticks (`l-food`)

| Claim | Sources |
| --- | --- |
| Oldest known chopsticks are bronze, ~3,000 years old, from Shang tombs at Yin near Anyang | History.com, "A Brief History of Chopsticks" (S. Butler), https://www.history.com/news/a-brief-history-of-chopsticks (search) · University of Illinois Extension, "Chopsticks and Rests" information sheet, https://web.extension.illinois.edu/artifact/shared/pdf/china/Chopsticks%20and%20Rests%20Information%20Sheet.pdf (search) · Times Higher Education review of Q. Edward Wang, *Chopsticks: A Cultural and Culinary History* (Cambridge UP, 2015), https://www.timeshighereducation.com/content/book-review-chopsticks-a-cultural-and-culinary-history-by-q-edward-wang (search: "found in tombs over 3,000 years old") |
| "Thought to" have been used mostly for cooking at first | History.com (above) · Wang 2015 via the reviews above. Kept as "se cree / thought to". |
| 箸 zhù ~ 住 "stop"; boatmen's taboo word 快; reported by a 15th-century writer (Lu Rong, 菽园杂记); bamboo radical added later: 筷 | Wiktionary, 筷子 (etymology cites Lu Rong), https://en.wiktionary.org/wiki/筷子 (read) · Victor Mair, Language Log, "A grammar of quickstick errors", https://languagelog.ldc.upenn.edu/nll/?p=55125 (read; translates Lu Rong's passage) |
| Don't stand chopsticks upright in rice: looks like incense for the dead; rest them across the bowl or on the table | The Cultural Atlas (SBS), Chinese Culture: Etiquette, https://theculturalatlas.org/chinese-culture/chinese-culture-etiquette (read) · China Daily, "Culture Insider: Chopsticks do's and don'ts" (2018), https://www.chinadaily.com.cn/a/201811/22/WS5bf622b0a310eff30328a681_2.html (search) |

Note: a Ming writer (李豫亨) gives a variant (avoiding 滞 rather than 住); the card says "según un autor del siglo XV / according to a 15th-century writer" so it does not present Lu Rong's version as settled.

### h-wall · Great Wall (`l-yes-no`)

| Claim | Sources |
| --- | --- |
| Many walls by different states and dynasties over more than 2,000 years | UNESCO World Heritage, "The Great Wall", https://whc.unesco.org/en/list/438/ (search) · National Geographic, "Did the Great Wall of China work?", https://www.nationalgeographic.com/history/history-magazine/article/the-great-wall-of-china (search) · World History Encyclopedia, https://www.worldhistory.org/article/1147/fortifications-in-ancient-chinese-warfare/ (search). Start dates vary (8th, 7th or 5th c. BCE), so the card gives none. |
| 2012 official survey: 21,196 km ("about 21,000") | Global Times, "China's Great Wall is 21,196 km long: survey", https://www.globaltimes.cn/content/713139.shtml (search) · Bloomberg, 5 June 2012, https://www.bloomberg.com/news/2012-06-05/china-s-great-wall-found-to-measure-more-than-20-000-kilometers.html (search) · CBC, https://www.cbc.ca/news/world/great-wall-of-china-even-longer-than-previously-thought-1.1263111 (search) |
| Generally not visible to the naked eye from orbit; certainly not from the Moon; narrow | NASA, "China's Wall Less Great in View from Space", https://www.nasa.gov/wp-content/uploads/static/history/PDFs/great_wall_less_great_from_space.pdf (search) · Scientific American, "Is China's Great Wall visible from space?", https://www.scientificamerican.com/article/is-chinas-great-wall-visible-from-space/ (search) |
| Yang Liwei (2003, first Chinese astronaut) said he did not see it | Al Jazeera, "China's spaceman shatters a myth" (17 Oct 2003), https://www.aljazeera.com/news/2003/10/17/chinas-spaceman-shatters-a-myth (search) · NBC News, "Great-Wall-in-space myth comes crumbling down", https://www.nbcnews.com/id/wbna4515544 (search) |
| 万里长城 = "ten-thousand-li long wall"; li a traditional unit of distance | MDBG / Wiktionary entries for 万里长城 and 里 (dictionary; for `linguist-reviewer`) |

Wording kept conservative: "según la NASA, en general no / according to NASA, generally not", because some astronauts (e.g. Cernan) said it can be seen in ideal conditions.

### h-paper-money · Jiaozi (`l-paying`)

| Claim | Sources |
| --- | --- |
| Around 1000, Sichuan used heavy iron coins; merchants issued paper notes exchangeable for coin (jiaozi) | He Ping (Renmin University), *Guangming Daily*, 11 Sep 2023, republished by the National Office for Philosophy and Social Sciences, https://www.nopss.gov.cn/BIG5/n1/2023/0911/c219544-40075019.html (read; quotes Li Tao, 续资治通鉴长编: "蜀民以铁钱重，私为券，谓之交子") · Guinness World Records, "First paper money", https://www.guinnessworldrecords.com/world-records/first-paper-money/ (read: merchants in Sichuan, reign of Zhenzong 997–1022) |
| 1024: government issue begins (office set up late 1023, first official notes 1024) | He Ping, *Guangming Daily* (above) · The Paper (澎湃新闻), "初见纸币——写在官营交子发行1000年之际" (2024), https://www.thepaper.cn/newsDetail_forward_26862585 (search) · Wikipedia, "Jiaozi (currency)" (search) |
| "Generally considered the oldest paper money in the world" | Guinness (above: "first paper money") · He Ping (above: "世界上最早的紙幣形態") |
| 2024: government told shops not to refuse cash, citing older people and foreign visitors; cashless payment widespread | gov.cn (State Council), 8 Mar 2024, https://english.www.gov.cn/policies/policywatch/202403/08/content_WS65eafc0fc6d0868f4e8e4d91.html (read) · People's Daily Online, 6 Mar 2024, https://en.people.cn/n3/2024/0306/c90000-20141441.html (read). Both report the same 1 March 2024 policy briefing, so they are independent publications about one event. |

### h-zodiac · The 12 animals (`l-today`)

| Claim | Sources |
| --- | --- |
| 12 animals in a 12-year cycle, rat → pig | National Geographic, "What is the Chinese zodiac?", https://www.nationalgeographic.com/history/article/what-is-the-chinese-zodiac (read) · timeanddate, "The Chinese Calendar", https://www.timeanddate.com/calendar/about-chinese.html (read) |
| In use over 2,000 years ago; oldest lists (Qin bamboo daybooks, Shuihudi, c. 217 BCE) differ in some animals | National Geographic (above: "thought to have been in use by the Warring States period") · SCMP Year of the Horse infographic, https://multimedia.scmp.com/infographics/news/china/article/3339061/year_of_the_horse/ (search: earliest standardised forms in the Shuihudi daybook) · 5000yan.com, https://en.5000yan.com/chinese-zodiac/tracing-the-origins/earliest-zodiac-animals.html (search; popular site, supporting only) |
| Animal year starts at the lunar new year, between late January and February | timeanddate (above: always between 21 January and 21 February) · Christian Science Monitor, "Why doesn't Chinese New Year fall on New Year's Day?" (2014), https://www.csmonitor.com/Science/2014/0131/Why-doesn-t-Chinese-New-Year-fall-on-New-Year-s-Day (search) |
| 你属什么？ is a polite, indirect way to work out someone's age; answer 我属… | LibreTexts, CHN 101 Beginning Mandarin, "Inquiring About Age", https://human.libretexts.org/Bookshelves/Languages/Chinese/Beginning_Chinese_(Lin_Hong)_-_under_construction/04%3A_Family/4.02%3A_Inquiring_About_Age__(%E6%A8%A1%E5%9D%97%E4%BA%8C-_%E9%97%AE%E5%B9%B4%E9%BE%84) (search) · DigMandarin, "9 real ways to ask and answer questions about age in Chinese", https://www.digmandarin.com/9-real-ways-to-ask-and-answer-questions-about-age-in-chinese.html (search) |

The race legend was left out: it is folklore with several competing versions.

### h-su-song · Su Song's clock tower (`l-clock`)

| Claim | Sources |
| --- | --- |
| c. 1088, Kaifeng (Northern Song capital), Su Song led the building | Science Museum Group, "Model of a Chinese Astronomical Clock-Tower, 1965", https://collection.sciencemuseumgroup.org.uk/objects/co893/model-of-a-chinese-astronomical-clock-tower-1965 (read: "built on the initiative of Su Song in 1088") · *People's Daily* overseas edition, 13 Nov 2025, https://paper.people.com.cn/rmrbhwb/pad/content/202511/13/content_30114617.html (read: Yuanyou era, Kaifeng, Su Song and Han Gonglian) |
| About 12 m tall, water-driven, astronomical instruments, time-telling section | *People's Daily* (above: 高约12米, 水力驱动, 浑仪/浑象/报时装置) · Science Museum Group, scale model of the escapement, https://collection.sciencemuseumgroup.org.uk/objects/co894/scale-model-of-su-songs-water-balance-escapement (read: water-powered, waterwheel escapement) |
| Figures announced the hours | INCOIS "The water clock of 1088", https://incois.gov.in/Tutor/science+society/lectures/illustrations/lecture15/clock.html (read: "human figurines that struck the hours") · Wikipedia, "Su Song" (search: clock jacks "to indicate and sound the hours") |
| Ran ~40 years; Kaifeng taken 1127; dismantled, never worked again | INCOIS (above: ran 39 years, Jin dismantled it, could not reassemble) · Wikipedia, "Su Song" (search) · *People's Daily* (above: 原器毁于战火) |
| Su Song's illustrated book survives; working replicas built from it | *People's Daily* (above: 新仪象法要; 1:1 water-driven replica at Kaifeng Museum) · INCOIS (above: full-size working replica in Taichung) |
| 钟 = bell and clock; 三点 / 三点钟 | MDBG and Wiktionary entries for 钟 and 点钟 (dictionary; for `linguist-reviewer`) |

Dates are given as "hacia 1088 / around 1088": the pilot model dates to 1088 and the finished bronze tower to about 1092–1094.

### h-moon-festival · Mid-Autumn Festival (`l-dates`)

| Claim | Sources |
| --- | --- |
| Traditional calendar follows the moon; months begin at new moon, so the moon is full around the 15th | timeanddate, "The Chinese Calendar" (above: lunisolar, follows the moon) · Wikipedia, "Chinese calendar" (search). 月 = moon and month: MDBG / Wiktionary (dictionary). |
| Festival on the 15th day of the 8th month; families gather to look at the moon | Embassy of China in the US, Xinhua report, Sep 2008, https://us.china-embassy.gov.cn/eng/ywzn/lsyw/oca/200809/t20080916_4904537.htm (read) · The World of Chinese, "Mid-Autumn Festival celebrations through the ages" (2023), https://www.theworldofchinese.com/2023/09/mid-autumn-festival-celebrations-through-the-ages/ (read) |
| Already a major festival under the Song; mooncakes joined it later | The World of Chinese (above: "city-wide event in the Song dynasty"; mooncakes became a festival treat later) · SCMP, "Why Chinese celebrate Mid-Autumn Festival", https://www.scmp.com/magazines/post-magazine/short-reads/article/3103687/why-chinese-celebrate-mid-autumn-festival-brief (search: Ming texts first clearly name mooncakes as festive food) |
| Falls between September and early October | timeanddate, Mid-Autumn Festival, https://www.timeanddate.com/holidays/china/mid-autumn-festival (search) · Wikipedia, "Mid-Autumn Festival" (search) |

Some sources date the festival to the Tang; the card says only that it was already a big festival under the Song, which all sources accept.

### h-pinyin · Pinyin (`l-help`)

| Claim | Sources |
| --- | --- |
| Officially adopted in 1958 (approved 11 Feb 1958) | *Irish Times* obituary of Zhou Youguang (Jan 2017), https://www.irishtimes.com/life-and-style/people/obituary-zhou-youguang-the-father-of-pinyin-1.2938707 (read) · NPR, "Zhou Youguang, architect of a bridge between languages, dies at 111", https://www.npr.org/sections/thetwo-way/2017/01/14/509820277/ (search) |
| Zhou Youguang: an economist, one of the main creators (co-chaired the committee from 1955), called "father of pinyin" | Hong Kong Free Press, 16 Jan 2017, https://hongkongfp.com/2017/01/16/chinas-zhou-youguang-linguist-turned-dissident-dies-111/ (read) · *Irish Times* (above) |
| Children learn it in the first year of primary school alongside their first characters (characters-first since the 2016 textbooks) | Shanghai Daily, "No point in learning pinyin before school", https://archive.shine.cn/metro/education/No-point-in-learning-pinyin-before-school/shdaily.shtml (search) · NewsChina, "Textbook Reform: A Battle for Hearts and Minds" (Nov 2017), https://www.pressreader.com/china/newschina/20171124/281556586148067 (search) |
| Used to type on phones and computers | *Irish Times* (above: "rapid entry of Chinese on computer keyboards and mobile phones") · Hong Kong Free Press (above: "key to the easy creation of Chinese characters on computers") |
| Peking → Beijing in English-language press | Christian Science Monitor, "Why Peking Becomes Beijing" (1989), https://www.csmonitor.com/1989/0123/oswitch.html (search) · UCSD (D. K. Jordan), https://pages.ucsd.edu/~dkjordan/cgi-bin/moreabout.pl?tyimuh=peking (search) |
| RAE prefers "Pekín" in Spanish | RAE, *Diccionario panhispánico de dudas*, "Pekín", https://www.rae.es/dpd/Pekín (search) · RAE, "Los topónimos", https://www.rae.es/buen-uso-español/los-topónimos (search) |
| Died 2017, aged 111 | *Irish Times* (above) · Hong Kong Free Press (above) |

### Owed check: older cards

| Card | Claims checked | Sources | Result |
| --- | --- | --- | --- |
| `h-qin` | 221 BCE; title "First Emperor"; standardised coins, weights and measures, script; "China" thought to come from Qin; terracotta army found by farmers in 1974 | National Geographic, "Qin Shi Huangdi", https://www.nationalgeographic.com/culture/article/qin-shi-huangdi (search) · Columbia Asia for Educators, Qin viewing guide, https://video.afe.easia.columbia.edu/teaching-guides/the-qin-dynasty-and-the-first-chinese-emperor-viewing-guide/ (search) · Met Museum, Qin inscribed measure, https://www.metmuseum.org/art/collection/search/696194 (search) · The China Project, "This Week in China's History: March 29, 1974", https://thechinaproject.com/2022/03/30/terracotta-warriors-an-archaeological-find-for-the-ages/ (search) · Wikipedia, "Names of China" (search: Qin etymology traditional but debated) | Confirmed. **Softened** "Gracias a eso / Thanks to that" to "Es una de las razones / It is one reason why": the sources support the standardisation, not a single cause for modern cross-dialect reading. "Se cree / is thought to" kept for the etymology. |
| `h-han` | 206 BCE – 220 CE; >4 centuries; contemporary with Rome; "Han people"; paper perfected | Met Museum, "China, 1–500 A.D.", https://www.metmuseum.org/toah/ht/05/eac.html (search) · World History Encyclopedia, "Han Dynasty", https://www.worldhistory.org/Han_Dynasty/ (search) · Asia Society, "Chinese Calligraphy", https://asiasociety.org/education/chinese-calligraphy (search: Cai Lun 105 by tradition, paper known earlier) | Confirmed. **Precision added**: "con una breve interrupción / with one short break" (the Xin dynasty, 9–23 CE). "Perfeccionó / perfected" already fits the evidence that paper predates Cai Lun. |
| `h-tang` | 618–907; Chang'an among the largest cities, Silk Road merchants; tens of thousands of poems survive; many poems are 20 characters | World History Encyclopedia, "Chang'an", https://www.worldhistory.org/Chang'an/ (search) · UNESCO Silk Roads, "The Cosmopolitan city of Chang'an", https://fr.unesco.org/silkroad/node/11130 (search) · Wikipedia, "Quan Tangshi" (search: ~48,900 poems by 2,200+ poets) · China Culture, https://en.chinaculture.org/library/2008-01/09/content_41799.htm (search) | Confirmed, no change. (20 characters = five-character quatrain, 4 × 5.) |
| `h-song` | 960–1279; Bi Sheng's clay movable type c. 1040 (Qingli era 1041–48, per Shen Kuo); ~4 centuries before Gutenberg; compass navigation; gunpowder formulas; paper money | Wikipedia, "Bi Sheng" (search) · HistoryofInformation, "The Invention of Movable Type in China", https://historyofinformation.com/detail.php?entryid=25 (search) · EBSCO Research Starters, "Science and technology of the Song dynasty", https://www.ebsco.com/research-starters/history/science-and-technology-song-dynasty (search: Wujing Zongyao 1044) · Journal of Navigation / Wikipedia "Zhu Yu" (search: Pingzhou Ketan, c. 1119, first account of the compass at sea) · jiaozi sources above | **Corrected**: "las primeras fórmulas de la pólvora / the first gunpowder formulas" → "las fórmulas de pólvora más antiguas que se conocen / the oldest known gunpowder formulas" (1044 is the oldest surviving record, not necessarily the first written). The rest is confirmed. |
| `h-ming` | 1368–1644; today's brick-and-stone wall mostly Ming; Forbidden City completed 1420; Zheng He's seven voyages 1405–1433 reached East Africa | History.com, "Great Wall of China", https://www.history.com/articles/great-wall-of-china (search) · World History Encyclopedia (above) · Beijing government, "Forbidden City's 600 Years", https://english.beijing.gov.cn/travellinginbeijing/entertainment/exhibitions/202009/t20200911_2058343.html (search) · China Daily, https://govt.chinadaily.com.cn/s/202206/07/WS629eadfd498e6a12c122e37f/the-forbidden-city-imperial-palace-from-the-15th-to-the-20th-century.html (search) · World History Encyclopedia, "The Seven Voyages of Zheng He", https://www.worldhistory.org/article/1334/the-seven-voyages-of-zheng-he (search) · National Geographic, Zheng He, https://www.nationalgeographic.com/history/world-history-magazine/article/china-zheng-he-naval-explorer-sailed-treasure-fleet-east-africa (search) | Confirmed, no change. |

## Result

`history-writer`, 2026-12-14.

- Eight cards added to `src/content/history.ts` in chronological position: `h-noodles` (first), `h-chopsticks` (after oracle), `h-wall` (after Confucius), `h-zodiac` (after Qin), `h-paper-money`, `h-su-song`, `h-moon-festival` (after Song), `h-pinyin` (last). They use the existing art keys; no type changes.
- Each lesson unlocks the right card: l-help → h-pinyin, l-yes-no → h-wall, l-food → h-chopsticks, l-ordering → h-noodles, l-paying → h-paper-money, l-today → h-zodiac, l-clock → h-su-song, l-dates → h-moon-festival.
- Older cards: three small corrections (Qin, Han, Song), described above. Tang and Ming confirmed with no change.
- `npx tsc --noEmit`: passes. `npx vitest run src/content`: 212/212 pass (the lessons already reference the eight ids). `npm run check` not run, as instructed.

**For `linguist-reviewer`**, Chinese that is new in this order:

- Keywords: 面 miàn, 筷子 kuài zi, 万 wàn, 属 shǔ, 纸币 zhǐ bì, 钟 zhōng, 月饼 yuè bǐng, 拼音 pīn yīn.
- In the text: 一碗面条; 箸 (zhù), 住, 快, 筷; 不对 (bú duì, tone change written); 万里长城; 你属什么？ and 我属马; 交子 (jiāozǐ: please confirm the final tone; some sources write jiāozi); 现金; 三点 / 三点钟; 中秋节; Zhōngwén.
- Gloss to check: 面 as "fideos; harina de trigo / noodles; wheat flour" (simplified 面 also means "face"); 属 as "ser del año de / to be born in the year of".

## Language review

`linguist-reviewer`, 2026-12-14. Read-only review of `src/content/history.ts`: the eight new cards in full (era, title, every body paragraph in es and en, keyword), and the three changed paragraphs in `h-qin`, `h-han` and `h-song` (checked with `git diff`).

**Scope covered.** 11 cards. 24 Chinese items checked one by one for character, pinyin, tone, naturalness and audio:

- 8 keywords: 面 miàn, 筷子 kuài zi, 万 wàn, 属 shǔ, 纸币 zhǐ bì, 钟 zhōng, 月饼 yuè bǐng, 拼音 pīn yīn.
- 16 Chinese items in the body text: 一碗面条, 箸 (zhù), 住, 快, 筷, 不对 (bú duì), 万里长城, 你属什么？, 我属马, 交子 (jiāozǐ), 现金, 三点, 三点钟, 中秋节, 月, Zhōngwén.

All hanzi are correct simplified forms, with no traditional or Japanese variants. All keyword pinyin is correct, including the neutral tone in 筷子 kuài zi. 不对 is correctly written bú duì. 一碗面条 has no pinyin in the card, which is fine: body text is not spoken (`History.tsx` speaks only the keyword), and the matching lesson sentence in `u5-food.ts` correctly has yì wǎn.

**Audio.** Only the keywords are spoken. Of those, only 属 has a second reading (literary zhǔ, as in 属意). Engines say shǔ for the single character, so the risk is low; worth listening once on iOS and Android.

### Findings

1. **h-paper-money** · should-fix · likely. 交子 should be **jiāozi**, with a neutral tone, not jiāozǐ. The Taiwan MOE *Revised Mandarin Chinese Dictionary* (moedict.tw/交子) gives jiāo zi (ㄐㄧㄠ ˙ㄗ), and ChineseNotes gives jiāozi. Only Wikipedia's infobox gives jiāozǐ. Here 子 is the noun suffix (as in 票子), which is normally neutral. I could not open the *Xiandai Hanyu Cidian* entry. Paragraph 1, both languages: replace `(jiāozǐ)` with `(jiāozi)`. This also matches the toneless "jiaozi" in paragraph 2.
2. **h-su-song** · should-fix · certain. Paragraph 2 has a pronoun that points to the wrong thing. In «tomó la ciudad y la desmontó», the «la» grammatically refers to *la ciudad*, so it reads as if the army dismantled the city. The English "took the city and took it apart" has the same problem and repeats "took". Replace with:
   - es: `Funcionó unos cuarenta años, hasta que en 1127 un ejército invasor tomó la ciudad y desmontó la torre. Nunca volvió a funcionar. Pero Su Song había dejado un libro con dibujos detallados, y gracias a él hoy existen réplicas que funcionan.`
   - en: `It ran for about forty years, until in 1127 an invading army took the city and dismantled the tower. It never worked again. But Su Song had left a book with detailed drawings, and thanks to it working replicas exist today.`
3. **h-pinyin** · should-fix · likely. In Spanish paragraph 3, «muchos medios pasaron de escribir Peking a Beijing» reads as if Spanish-language media once wrote *Peking*. They wrote *Pekín*. The sources only support the switch in English-language press. Replace es with: `Por el pinyin, la prensa en inglés pasó de escribir Peking a Beijing; en español, la RAE sigue prefiriendo Pekín. Zhou Youguang murió en 2017, con 111 años.`
4. **h-zodiac** · should-fix · certain. Paragraph 3 contradicts itself: "sin preguntarla / without asking" is followed by a question. The Chinese line also reads oddly as «dicen 你属什么？, «…»», with a full-width ？ followed by a comma. The Chinese itself (你属什么？ nǐ shǔ shénme, 我属马 wǒ shǔ mǎ) is natural and correct. Replace with:
   - es: `Para calcular la edad de alguien sin preguntarla directamente, muchos chinos preguntan 你属什么？ («¿de qué animal eres?»). Y se contesta, por ejemplo, 我属马: «soy caballo».`
   - en: `To work out someone's age without asking outright, many Chinese people ask 你属什么？ ("which animal are you?"). The answer might be 我属马: "I'm a horse".`
5. **h-noodles, h-wall, h-su-song** · should-fix · certain. The English uses British spelling, but the course uses American spelling (content spec). Change `three metres` → `three meters` (h-noodles, paragraph 1), `about 21,000 kilometres` → `about 21,000 kilometers` (h-wall, paragraph 1), and `about 12 metres tall` → `about 12 meters tall` (h-su-song, paragraph 1).
6. **h-zodiac** · should-fix · certain. The English in paragraph 2 uses a British date order, while the course writes "Monday, May 5" (`u6-time.ts`). Change `does not start on 1 January` → `does not start on January 1`.
7. **h-pinyin** · should-fix · certain. The keyword's literal glosses do not match: es «juntar sonidos» vs en "spell out sounds". 拼 pīn means "to piece together", so the Spanish is the better one. Change the en meaning to `pinyin (literally "joining sounds")`.
8. **h-paper-money** · should-fix · likely. In paragraph 3 the two languages differ in strength and audience: es «pidió… los turistas» vs en "told… visitors". The sources (gov.cn, People's Daily) say the government urged shops to accept cash, with foreign visitors in mind. Replace with:
   - es: `Mil años después, en China se paga tanto con el móvil, escaneando un código, que en 2024 el gobierno pidió a las tiendas que no rechazaran el 现金 (efectivo), pensando en los mayores y en los turistas extranjeros.`
   - en: `A thousand years later, so much is paid by phone in China, by scanning a code, that in 2024 the government urged shops not to refuse 现金 (cash), with older people and foreign visitors in mind.`

All replacement paragraphs were counted and stay under 320 characters. The longest is 238.

### Style suggestions (not errors)

- **h-su-song**, paragraph 3: 三点 is simply «las tres». «En punto» corresponds more closely to 三点整. Suggest «Y "las tres" puede decirse 三点 o también 三点钟.»
- **h-chopsticks**, paragraph 2: 箸 and 住 are both exactly zhù, fourth tone. «se pronuncia igual que» / "is pronounced exactly like" makes the taboo story clearer than «suena como». «se le añadió el bambú encima» could be «se le añadió encima el radical del bambú (⺮)» / "the bamboo radical (⺮) was added on top". Also «la misma zona que los huesos oraculares» reads better than «de».
- **h-noodles**: "a strange find" is a weak match for «insólito»; use "an unusual find". The keyword 面 is correct as «fideos; harina de trigo». Learners will later meet 面 as "face/side" (见面, 后面), because simplified 面 merged the traditional 麵 and 面. Consider «fideos; harina (también "cara")» / "noodles; flour (also "face")" if the meaning field has room.
- **h-moon-festival**, paragraph 2: «La noche más famosa» does not say famous for what. Suggest «La luna llena más famosa es la del 15 del octavo mes» / "The most famous full moon is on the 15th of the eighth month".
- **h-pinyin**, paragraph 2: "in their first year of school" → "in first grade" (American, and matches «primero de primaria»).
- **h-han** (changed paragraph): «que, con una breve interrupción, gobernó más de cuatro siglos» flows better than «que gobernó, con una breve interrupción, más de cuatro siglos». h-qin and h-song changes: correct and natural in both languages, no change.
- Out of scope (h-silk, not edited in this order): "travelled" is British; American is "traveled".

### Facts

No specific reason to doubt any sourced claim. The Lu Rong (陆容, 15th c., 菽园杂记) taboo account and 箸/住/快/筷 match the classical text («舟行讳住…以箸为快儿»). 万里长城 = "ten-thousand-li long wall" and 钟 = "bell; clock" are correct.

### Count and verdict

11 cards checked: 8 new cards in full, plus the changed paragraphs in 3 older ones. That is 24 Chinese items, 8 keyword glosses, and every es/en paragraph pair compared for meaning. No wrong character or tone. 8 should-fix findings, 7 style suggestions.

**Verdict: pass with fixes.** Apply findings 1–8. On re-review I will re-check only the changed strings.
