/**
 * Decides whether what the speech recogniser heard matches the expected text.
 * Recognisers return characters, and Chinese is full of homophones (他 / 她),
 * so we compare by sound: characters → toneless pinyin, using our own content
 * as the dictionary.
 */
import { hanziChars, items } from '../content';
import { charSyllables, stripTones, withoutErhua } from './pinyin';

const readings = new Map<string, Set<string>>();
for (const item of items) {
  const chars = hanziChars(item.hanzi);
  const syls = charSyllables(item.hanzi, item.pinyin);
  chars.forEach((ch, i) => {
    if (!syls[i]) return;
    if (!readings.has(ch)) readings.set(ch, new Set());
    readings.get(ch)!.add(stripTones(syls[i]));
    readings.get(ch)!.add(stripTones(withoutErhua(syls[i])));
  });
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
  return a.every((ch, i) => {
    if (ch === b[i]) return true;
    const want = readings.get(ch);
    const got = readings.get(b[i]);
    if (!want || !got) return false;
    return [...want].some((r) => got.has(r));
  });
}

export function matchesSpeech(expectedHanzi: string, alternatives: string[]): boolean {
  const expected = normalise(expectedHanzi);
  return alternatives.some((alt) => {
    const heard = normalise(alt);
    return heard === expected || soundsLike(expected, heard);
  });
}
