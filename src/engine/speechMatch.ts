/**
 * Decides whether what the speech recogniser heard matches the expected text.
 * Recognisers return characters, and Chinese is full of homophones (他 / 她),
 * so we compare by sound: characters → toneless pinyin, using our own content
 * as the dictionary.
 */
import { essentialItems, essentialsReady, hanziChars, items, type Item } from '../content';
import { charSyllables, stripTones, withoutErhua } from './pinyin';

const readings = new Map<string, Set<string>>();
function learn(item: Item): void {
  const chars = hanziChars(item.hanzi);
  const syls = charSyllables(item.hanzi, item.pinyin);
  chars.forEach((ch, i) => {
    if (!syls[i]) return;
    if (!readings.has(ch)) readings.set(ch, new Set());
    readings.get(ch)!.add(stripTones(syls[i]));
    readings.get(ch)!.add(stripTones(withoutErhua(syls[i])));
  });
}

items.forEach(learn);

/** The Essentials arrive after start-up; their characters join the dictionary then. */
let essentialsLearned = false;
function dictionary(): Map<string, Set<string>> {
  if (!essentialsLearned && essentialsReady()) {
    essentialsLearned = true;
    essentialItems.forEach(learn);
  }
  return readings;
}

const DIGITS = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];

/** 0–99 → Chinese numerals. Recognisers often answer "35" instead of 三十五. */
export function numberToHanzi(n: number): string {
  if (n < 10) return DIGITS[n];
  const tens = Math.floor(n / 10);
  const ones = n % 10;
  return (tens > 1 ? DIGITS[tens] : '') + '十' + (ones ? DIGITS[ones] : '');
}

function normalise(text: string): string {
  const withNumbers = text.replace(/\d+/g, (d) => {
    const n = Number(d);
    return n >= 0 && n < 100 ? numberToHanzi(n) : d;
  });
  return hanziChars(withNumbers).join('');
}

function soundsLike(expected: string, heard: string): boolean {
  const a = Array.from(expected);
  const b = Array.from(heard);
  if (a.length !== b.length) return false;
  const known = dictionary();
  return a.every((ch, i) => {
    if (ch === b[i]) return true;
    const want = known.get(ch);
    const got = known.get(b[i]);
    if (!want || !got) return false;
    return [...want].some((r) => got.has(r));
  });
}

const TIME_WORDS = new Set(['今天', '明天', '昨天', '现在', '晚上', '早上', '下午', '中午', '上午']);
const SUBJECTS = new Set(['我', '你', '您', '他', '她', '我们', '你们', '他们', '她们']);

/**
 * The other ways of saying a sentence that are just as right. A time word goes
 * before or after the subject: 明天我们去吃饭 and 我们明天去吃饭.
 */
export function equivalents(item: Item): string[] {
  const tokens = item.tokens ?? [];
  const out = [item.hanzi];
  const [a, b] = tokens;
  if ((TIME_WORDS.has(a) && SUBJECTS.has(b)) || (SUBJECTS.has(a) && TIME_WORDS.has(b))) out.push([b, a, ...tokens.slice(2)].join(''));
  return out;
}

export function matchesSpeech(expectedHanzi: string, alternatives: string[]): boolean {
  const expected = normalise(expectedHanzi);
  return alternatives.some((alt) => {
    const heard = normalise(alt);
    return heard === expected || soundsLike(expected, heard);
  });
}
