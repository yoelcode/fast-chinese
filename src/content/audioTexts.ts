/**
 * Every Chinese text the app can say, with the reading it must have. Used by
 * scripts/make-audio to record the clips and by the tests to check that none is
 * missing. The app itself never imports this file.
 */
import { spokenText } from '../engine/essentials';
import { charSyllables, withoutErhua } from '../engine/pinyin';
import { lineText, resolveLine, sentenceTokenPinyin } from '../engine/reading';
import { essentialItems, essentials, getItem, history, items, lessons, pinyinFor, readings, spokenForm } from './index';

export interface AudioText {
  /** Exactly what `speak` receives: characters plus their punctuation. */
  text: string;
  /** One syllable per Chinese character of `text`; '' for a merged erhua 儿. */
  syllables: string[];
  /** Where it comes from, for reports. */
  from: string;
}

/** Call after `loadEssentials()`. */
export function audioTexts(): AudioText[] {
  const out = new Map<string, AudioText>();
  const add = (hanzi: string, pinyin: string, from: string) => {
    const text = spokenForm(spokenText(hanzi));
    if (out.has(text)) return;
    // A bare particle is said through its example sentence, which is listed as an item.
    if (text !== hanzi && spokenForm(hanzi) === hanzi) return;
    out.set(text, { text, syllables: charSyllables(text, pinyin), from });
  };

  for (const item of [...items, ...essentialItems]) add(item.hanzi, item.pinyin, item.id);

  // Sentence-building tiles are said when tapped. Words are in already; the rest
  // take their reading from the sentence (银行 is háng there, not the course's xíng).
  const examples = essentials.map((e) => getItem(e.example));
  for (const item of [...items, ...examples]) {
    for (const token of item.tokens ?? []) add(token, sentenceTokenPinyin(item).get(token) ?? '', `${item.id} tile`);
  }

  for (const reading of readings) {
    for (const line of reading.lines) {
      const pinyin = resolveLine(line)
        .map((t) => t.pinyin)
        .filter(Boolean)
        .join(' ');
      add(lineText(line), pinyin, reading.id);
    }
  }

  for (const lesson of lessons) {
    for (const tip of lesson.tips) for (const ex of tip.examples ?? []) add(ex.hanzi, ex.pinyin, `${lesson.id} tip`);
    for (const ch of lesson.write ?? []) add(ch, withoutErhua(pinyinFor(ch)), `${lesson.id} writing`);
  }
  for (const card of history) add(card.keyword.hanzi, card.keyword.pinyin, `history ${card.id}`);

  return [...out.values()];
}
