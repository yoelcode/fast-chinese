import { itemForToken, isPunctuation, type Item, type ReadingLine } from '../content';
import { charSyllables, syllables, toneOf } from './pinyin';

export interface ReadingToken {
  text: string;
  /** The taught item behind a word token; null for punctuation. */
  item: Item | null;
  /** Pinyin as spoken here (tone changes applied); null for punctuation. */
  pinyin: string | null;
}

/**
 * Resolves a reading line into displayable tokens. Pinyin comes from the taught
 * items, with the one tone change that is always written: 不 bù becomes bú
 * before a fourth tone (不是 bú shì).
 */
export function resolveLine(line: ReadingLine): ReadingToken[] {
  const out: ReadingToken[] = line.tokens.map((text) => {
    if (isPunctuation(text)) return { text, item: null, pinyin: null };
    const item = itemForToken(text) ?? null;
    return { text, item, pinyin: item ? item.pinyin : null };
  });
  for (let i = 0; i < out.length - 1; i++) {
    const next = out[i + 1].pinyin;
    if (out[i].text === '不' && next && toneOf(syllables(next)[0]) === 4) out[i] = { ...out[i], pinyin: 'bú' };
  }
  return out;
}

/**
 * Each token of a sentence with its pinyin as spoken in that sentence, sliced
 * from the sentence's own pinyin, so tone changes written there (来一碗 yì,
 * 不是 bú) carry over to the token.
 */
export function sentenceTokenPinyin(item: Item): Map<string, string> {
  const out = new Map<string, string>();
  const tokens = item.tokens ?? [];
  const syls = charSyllables(tokens.join(''), item.pinyin);
  let at = 0;
  for (const token of tokens) {
    const n = [...token].length;
    if (!out.has(token)) out.set(token, syls.slice(at, at + n).filter(Boolean).join(' '));
    at += n;
  }
  return out;
}

/** The line as plain Chinese text, for speech. */
export function lineText(line: ReadingLine): string {
  return line.tokens.join('');
}
