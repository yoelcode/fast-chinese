# Roadmap

Owned by `curriculum-architect` (curriculum) and the product owner (product). Update it when a work order closes.

## Where we are: v0.5

Seven units, 20 lessons, 136 words and expressions, 67 sentences, 151 characters, 20 history cards, 15 graded readings. Essentials mode: the 869 most frequent useful words of spoken Mandarin, from the top 1000 (79% of speech in SUBTLEX-CH), each with an example sentence, outside the lesson path, with a coverage meter. Eleven exercise types (the newest: role-plays), spaced-repetition review, a skip-ahead test per unit, a tone trainer with microphone pitch tracking, recorded audio for every text (native speakers for words, an AI voice for sentences), speaking from memory, five role-plays, a searchable phrasebook with a full-screen card to show a waiter, streak, daily goal, Spanish and English interface, installable PWA.

## Curriculum

The goal of the first course is survival conversation: roughly the 300 most useful everyday words, which overlap heavily with HSK levels 1 and 2. Order is by usefulness for a traveller or beginner in conversation, not by textbook chapter.

| Unit | Theme | Lessons (planned) | Key words and structures | Status |
| --- | --- | --- | --- | --- |
| 1 | The sounds | Tones · Pinyin | 4 tones, tricky initials, 好 很 吃 喝 去 茶 | shipped |
| 2 | First words | Hello · People · Countries | 你好 谢谢 我 你 他 是 不 也 吗 中国 西班牙 | shipped |
| 3 | Numbers and characters | 1–5 · to 99 · Pictographs | 一…十, 口 日 月 山 木 火 水 明 | shipped |
| 4 | Survival | Shopping · **Asking for help** · **Yes, no, maybe** | 要 这个 那个 多少钱 有 没有 · 请 帮 懂 会 说 · 对 可以 行 | shipped |
| 5 | Eating and drinking | Food · Ordering · Paying | 饭 面条 菜 肉 好吃 · 来 一个 两 杯 碗 · 块 一共 买单 太…了 微信 | shipped |
| 6 | Time | Today and tomorrow · Clock · Days and dates | 今天 明天 昨天 现在 · 点 分 半 几 差 · 星期 号 年 生日 (了 for completed actions moves to a later unit) | shipped |
| 7 | Getting around | Where · Directions · Transport | 在 哪儿 这儿 那儿 · 左 右 前 后 往 走 · 车 坐 地铁 出租车 机场 · 怎么 | shipped |
| 8 | Family and people | Family · Describing · Age | 家 儿子 女儿 朋友 · 大 小 高 · 几岁 · 的 (possession) | planned |
| 9 | Daily life | Verbs of the day · Likes · Can and want | 看 听 说 买 做 工作 学习 · 喜欢 · 想 会 能 | planned |
| 10 | Talking | Questions · Opinions · On the phone | 什么 谁 为什么 怎么样 · 觉得 因为 所以 · 喂 | planned |

Each planned lesson becomes a work order with a brief from the architect: the word list (with frequency rank and reason), the single grammar point, target sentences, and the history card it unlocks.

History cards still to write (one per new lesson), in rough order: the Great Canal, the invention of paper in detail, Chinese New Year, the zodiac, the abacus, Marco Polo and the Yuan, porcelain, the four great inventions, the imperial exams, the first Spanish contacts via Manila, pinyin's creation in the 1950s, simplified versus traditional characters.

## Product

| Item | Why | Owner |
| --- | --- | --- |
| Independent language review of units 1–4 | The v0.1 Chinese was written and checked by one agent. Gate G2 demands a second | `linguist-reviewer` (WO-002) |
| Installable from a link, with one-tap updates (WO-020) | The owner tests each version on an iPhone before the store release | `release-engineer` |
| Capacitor shell for iOS and Android | The owner wants store releases | `release-engineer` (WO-003) |
| Native speech adapter | Web Speech is missing in iOS and Android webviews | `frontend-engineer` (WO-004) |
| Recorded audio for every text (shipped, WO-017) | Text-to-speech quality varied by device, and some had no Chinese voice. New Chinese needs its clip: `scripts/make-audio.py` | `frontend-engineer` |
| Speaking that listens (shipped, WO-018) | Tones of single syllables are checked; sentences are said from memory and checked by their words. Judging tones in longer words needs a better method or data from learners | `frontend-engineer` |
| Role-plays (shipped: one in each of units 2, 4, 5, 6 and 7, WO-019) | The learner says one side of a conversation. One per new unit | `lesson-author` + `linguist-reviewer` |
| Essentials mode (shipped, WO-014, WO-015, WO-016) | The Pareto principle for vocabulary. In SUBTLEX-CH (spoken Mandarin from subtitles), the top 100 words make up 56% of speech, the top 300 make up 70% and the top 1000 make up 81.5%. A separate mode teaches them in frequency order, with one example sentence each and a coverage meter. Extended to rank 1000 in v0.5 (WO-016). Later: use the gaps to choose words for units 8–10 | `lesson-author` + `linguist-reviewer` + `frontend-engineer` |
| Phrasebook and "show it" (shipped) | Search the whole course; show a phrase full screen to a local | `frontend-engineer` |
| Dialogue exercise (shipped: every lesson with a natural exchange) | Short two-person exchanges, pick the missing reply. Add one to every lesson that has a natural exchange | `lesson-author` + `linguist-reviewer` |
| Graded readings (shipped: one per lesson) | Stories and dialogues with only known words, tap for meaning, audio per line, comprehension questions. One per new lesson from now on | `lesson-author` + `linguist-reviewer` |
| Tone trainer with your voice (shipped: single syllables) | Draws the learner's pitch over the model. Made fair to other voices, deep ones and quiet phones in WO-021. Two-syllable tone pairs were tried and are not reliable yet (WO-018) | `frontend-engineer` |
| FSRS scheduler | More efficient than the SM-2 variant; fewer reviews for the same retention | `frontend-engineer` |
| Typing pinyin answers (shipped) | Production without multiple choice; in lessons and for mature review cards | `frontend-engineer` |
| Unit tests (shipped) | Non-beginners pass a unit's test (80% first try) and skip it. Next: a single placement test at onboarding | `curriculum-architect` + engineer |
| Cloud sync and accounts | Same progress on phone and computer | `frontend-engineer` |
| Reminders | A daily nudge protects the streak (native builds) | `release-engineer` |
| More interface languages | The content model is already per-language | `lesson-author` |
