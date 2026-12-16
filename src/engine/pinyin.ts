/** Pinyin helpers: tone detection, tone stripping and syllable splitting. */

export type Tone = 1 | 2 | 3 | 4 | 5;

const TONE_MARKS: Record<string, [base: string, tone: Tone]> = {
  ā: ['a', 1], á: ['a', 2], ǎ: ['a', 3], à: ['a', 4],
  ē: ['e', 1], é: ['e', 2], ě: ['e', 3], è: ['e', 4],
  ī: ['i', 1], í: ['i', 2], ǐ: ['i', 3], ì: ['i', 4],
  ō: ['o', 1], ó: ['o', 2], ǒ: ['o', 3], ò: ['o', 4],
  ū: ['u', 1], ú: ['u', 2], ǔ: ['u', 3], ù: ['u', 4],
  ǖ: ['ü', 1], ǘ: ['ü', 2], ǚ: ['ü', 3], ǜ: ['ü', 4],
  // Syllabic n, as in 嗯 ǹg. There is no precomposed n with a macron.
  ń: ['n', 2], ň: ['n', 3], ǹ: ['n', 4],
};

/** Tone of a single syllable (5 = neutral). */
export function toneOf(syllable: string): Tone {
  for (const ch of syllable.toLowerCase()) {
    const hit = TONE_MARKS[ch];
    if (hit) return hit[1];
  }
  return 5;
}

/** "Zhōng" → "zhong". Lower-cases and removes tone marks. */
export function stripTones(pinyin: string): string {
  let out = '';
  for (const ch of pinyin.toLowerCase()) {
    out += TONE_MARKS[ch]?.[0] ?? ch;
  }
  return out;
}

/** "nǐ hǎo" → ["nǐ", "hǎo"]. */
export function syllables(pinyin: string): string[] {
  return pinyin.trim().split(/\s+/).filter(Boolean);
}

const isHan = (ch: string) => /\p{Script=Han}/u.test(ch);

/** An erhua syllable: nǎr, zhèr, diǎnr (but not 儿 er itself). */
export function isErhua(syllable: string): boolean {
  return syllable.toLowerCase().endsWith('r') && stripTones(syllable) !== 'er';
}

/**
 * The syllable of each Chinese character in `hanzi`, punctuation skipped.
 * Pinyin has one syllable per character, except erhua: the 儿 of 哪儿 merges
 * into the syllable before it (nǎr), so that 儿 gets an empty string.
 */
export function charSyllables(hanzi: string, pinyin: string): string[] {
  const syls = syllables(pinyin);
  const out: string[] = [];
  let s = 0;
  for (const ch of Array.from(hanzi).filter(isHan)) {
    const prev = out[out.length - 1];
    if (ch === '儿' && prev && isErhua(prev)) out.push('');
    else out.push(syls[s++] ?? '');
  }
  return out;
}

/** True when the pinyin has exactly one syllable per character, counting erhua as one. */
export function pinyinFits(hanzi: string, pinyin: string): boolean {
  const per = charSyllables(hanzi, pinyin);
  const used = per.filter(Boolean).length;
  return used === syllables(pinyin).length && per.every((syl, i) => syl !== '' || (i > 0 && isErhua(per[i - 1])));
}

/** A syllable without its erhua r: nǎr → nǎ. Other syllables are returned unchanged. */
export function withoutErhua(syllable: string): string {
  return isErhua(syllable) ? syllable.slice(0, -1) : syllable;
}

/**
 * One neutral-tone syllable: 吗 ma, 了 le, 的 de. Speech voices read such a
 * character alone in a citation tone (地 as dì, 着 as zháo), so it is never
 * spoken or listened for on its own.
 */
export function isNeutralSyllable(pinyin: string): boolean {
  const s = syllables(pinyin);
  return s.length === 1 && toneOf(s[0]) === 5;
}

const VOWEL_ORDER = ['a', 'o', 'e'];
const MARKED: Record<string, string[]> = {
  a: ['ā', 'á', 'ǎ', 'à'],
  e: ['ē', 'é', 'ě', 'è'],
  i: ['ī', 'í', 'ǐ', 'ì'],
  o: ['ō', 'ó', 'ǒ', 'ò'],
  u: ['ū', 'ú', 'ǔ', 'ù'],
  ü: ['ǖ', 'ǘ', 'ǚ', 'ǜ'],
};

/** Put a tone mark on a bare syllable: ("ma", 3) → "mǎ". Used by tone drills. */
export function withTone(bare: string, tone: Tone): string {
  const s = stripTones(bare);
  if (tone === 5) return s;
  // Standard placement: a, o, e take the mark; in "iu"/"ui" the last vowel does.
  let target = -1;
  for (const v of VOWEL_ORDER) {
    const i = s.indexOf(v);
    if (i !== -1) {
      target = i;
      break;
    }
  }
  if (target === -1) {
    for (let i = s.length - 1; i >= 0; i--) {
      if ('iuü'.includes(s[i])) {
        target = i;
        break;
      }
    }
  }
  if (target === -1) {
    // Syllabic n (ǹg): the n carries the mark.
    const n = ['', 'ń', 'ň', 'ǹ'][tone - 1];
    return s.startsWith('n') && n ? n + s.slice(1) : s;
  }
  return s.slice(0, target) + MARKED[s[target]][tone - 1] + s.slice(target + 1);
}

/** Display form of a multi-syllable pinyin string: joins syllables of one word. */
export function joinPinyin(pinyin: string): string {
  return syllables(pinyin).join('');
}

export type PinyinCheck = 'exact' | 'toneless' | 'tones-wrong' | 'wrong';

const foldLetters = (text: string) =>
  stripTones(text)
    .replace(/u:|ü/g, 'v')
    .replace(/[^a-z]/g, '');

/** Tones the learner typed, as marks (nǐ) or numbers (ni3); empty when none. */
function typedTones(answer: string): Tone[] {
  const out: Tone[] = [];
  for (const ch of answer.toLowerCase()) {
    if (TONE_MARKS[ch]) out.push(TONE_MARKS[ch][1]);
    else if (ch >= '1' && ch <= '5') out.push(Number(ch) as Tone);
  }
  return out;
}

/**
 * Checks a typed pinyin answer. Spaces, capitals and "v"/"u:" for ü are
 * forgiven. Tones are optional; if the learner types them (marks or numbers)
 * they must be right. Neutral tones may be left out.
 */
export function checkPinyin(answer: string, target: string): PinyinCheck {
  if (!answer.trim() || foldLetters(answer) !== foldLetters(target)) return 'wrong';
  const given = typedTones(answer);
  if (given.length === 0) return 'toneless';
  const expected = syllables(target).map(toneOf);
  const same = (a: Tone[], b: Tone[]) => a.length === b.length && a.every((t, i) => t === b[i]);
  return same(given, expected) || same(given, expected.filter((t) => t !== 5)) ? 'exact' : 'tones-wrong';
}
