import { charSyllables, syllables, toneOf } from '../engine/pinyin';

const isHan = (ch: string) => /\p{Script=Han}/u.test(ch);

interface WordProps {
  hanzi: string;
  pinyin?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Hide the pinyin row (characters only). */
  bare?: boolean;
}

/** Chinese text with tone-coloured pinyin above each character. */
export function Word({ hanzi, pinyin, size = 'md', bare = false }: WordProps) {
  // One syllable per character; the 儿 of an erhua word (哪儿 nǎr) shows none.
  const syls = pinyin ? charSyllables(hanzi, pinyin) : [];
  let s = 0;
  return (
    <span className={`word word-${size}`} lang="zh-Hans">
      {Array.from(hanzi).map((ch, i) => {
        const syl = isHan(ch) ? syls[s++] : undefined;
        return (
          <span className="word-cell" key={i}>
            {!bare && pinyin && (
              <span className={`word-py tone-${syl ? toneOf(syl) : 5}`} lang="zh-Latn">
                {syl || ' '}
              </span>
            )}
            <span className="word-zh">{ch}</span>
          </span>
        );
      })}
    </span>
  );
}

/** Pinyin alone, tone-coloured. */
export function Pinyin({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={`pinyin ${className}`} lang="zh-Latn">
      {syllables(text).map((syl, i) => (
        <span key={i} className={`tone-${toneOf(syl)}`}>
          {syl}
          {' '}
        </span>
      ))}
    </span>
  );
}

/** Bare characters in the Chinese font. */
export function Zh({ children, className = '' }: { children: string; className?: string }) {
  return (
    <span className={`zh ${className}`} lang="zh-Hans">
      {children}
    </span>
  );
}
