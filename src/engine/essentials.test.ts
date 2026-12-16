import { describe, expect, it } from 'vitest';
import { essentialItems, essentials, essentialsReady, items, loadEssentials, type Item } from '../content';
import { FREQUENCY_PER_MILLION, FREQUENCY_WORDS } from '../content/frequency';
import {
  coverage,
  currentTier,
  essentialEntries,
  formatPercent,
  frequencyPer,
  knownWords,
  solidWords,
  LEARN_BATCH,
  makeFrequencyTable,
  nextToLearn,
  practiceCards,
  TIER_SIZES,
  tiers,
  type EssentialEntry,
} from './essentials';
import { DAY, newCard, review, type Card } from './srs';

await loadEssentials();

const real = makeFrequencyTable(FREQUENCY_WORDS, FREQUENCY_PER_MILLION);
const toy = makeFrequencyTable('甲 乙 丙', [500_000, 300_000, 100_000]);
const word = (hanzi: string): Item => ({ id: `w-${hanzi}`, hanzi, pinyin: 'a', meaning: { es: hanzi, en: hanzi }, kind: 'word' });
const cardsFor = (ids: string[], due = 0): Record<string, Card> => Object.fromEntries(ids.map((id) => [id, newCard(id, due)]));
const firstWord = items.find((i) => i.kind === 'word')!;
const firstSentence = items.find((i) => i.kind === 'sentence')!;

describe('essentials content', () => {
  it('loads once and resolves through the item index', async () => {
    expect(essentialsReady()).toBe(true);
    const counts = [essentials.length, essentialItems.length];
    await loadEssentials();
    expect([essentials.length, essentialItems.length]).toEqual(counts);
    expect(essentialEntries()).toHaveLength(essentials.length);
  });
});

describe('frequency table', () => {
  it('ranks words from 1 and keeps their frequency', () => {
    expect(toy.rank.get('甲')).toBe(1);
    expect(toy.rank.get('丙')).toBe(3);
    expect(toy.perMillion.get('乙')).toBe(300_000);
    expect(real.rank.size).toBe(FREQUENCY_PER_MILLION.length);
  });
});

describe('known words', () => {
  it('are the hanzi of word cards, not of sentences or unknown ids', () => {
    const known = knownWords(cardsFor([firstWord.id, firstSentence.id, 'no-such-item']));
    expect([...known]).toEqual([firstWord.hanzi]);
  });

  it('count a word known through any item with the same hanzi', () => {
    const all = [...items, ...essentialItems].filter((i) => i.kind === 'word');
    const known = knownWords(cardsFor([firstWord.id]));
    for (const item of all.filter((i) => i.hanzi === firstWord.hanzi)) expect(known.has(item.hanzi)).toBe(true);
  });
});

describe('words known well', () => {
  it('need a right answer in a review on a later day, and drop again after a wrong one', () => {
    const now = Date.now();
    const learned = newCard(firstWord.id, now);
    expect(solidWords({ [learned.id]: learned }).size).toBe(0);
    const reviewed = review(learned, true, now + DAY);
    expect([...solidWords({ [reviewed.id]: reviewed })]).toEqual([firstWord.hanzi]);
    const missed = review(reviewed, false, now + 4 * DAY);
    expect(solidWords({ [missed.id]: missed }).size).toBe(0);
    expect(knownWords({ [missed.id]: missed }).has(firstWord.hanzi)).toBe(true);
  });
});

describe('coverage', () => {
  it('is 0 for a new learner', () => {
    expect(coverage(knownWords({}), real)).toBe(0);
    expect(formatPercent(0, 'es')).toBe('0 %');
  });

  it('adds up each known word once, ignoring words outside the list', () => {
    expect(coverage(new Set(['甲', '丙', '丁']), toy)).toBeCloseTo(0.6);
  });

  it('counts course words too, and grows with every word learned', () => {
    const course = items.filter((i) => i.kind === 'word');
    const some = coverage(knownWords(cardsFor(course.slice(0, 10).map((i) => i.id))), real);
    const more = coverage(knownWords(cardsFor(course.map((i) => i.id))), real);
    expect(some).toBeGreaterThan(0);
    expect(more).toBeGreaterThan(some);
    // The 2000 words in the table are 87.3 % of the corpus: nothing can go past that.
    expect(more).toBeLessThan(0.874);
  });

  it('is shown whole, with one decimal below 10 %', () => {
    expect(formatPercent(0.41, 'en')).toBe('41%');
    expect(formatPercent(0.414, 'es')).toBe('41 %');
    expect(formatPercent(0.0345, 'en')).toBe('3.5%');
    expect(formatPercent(0.0345, 'es')).toBe('3,5 %');
    expect(formatPercent(0.0999, 'en')).toBe('10%');
  });

  it('turns a frequency into "n in every 1000" and larger bases for rarer words', () => {
    expect(frequencyPer(8550)).toEqual({ n: 9, per: 1000 });
    expect(frequencyPer(380)).toEqual({ n: 4, per: 10_000 });
    expect(frequencyPer(37.9)).toEqual({ n: 4, per: 100_000 });
  });
});

describe('tiers', () => {
  const list: EssentialEntry[] = ['甲', '乙', '丙'].map((h) => ({ word: word(h), example: firstSentence }));

  it('are the top 25, 50, 100, 200 and 500, then the whole list', () => {
    const entries = essentialEntries();
    const result = tiers(entries, new Set(), real);
    expect(result.map((t) => t.size)).toEqual([...TIER_SIZES.filter((n) => n < entries.length), entries.length]);
    expect(result.at(-1)!.all).toBe(true);
    expect(result.slice(0, -1).every((t) => !t.all)).toBe(true);
    for (let i = 1; i < result.length; i++) expect(result[i].share).toBeGreaterThanOrEqual(result[i - 1].share);
  });

  it('count known words and the share of speech of the whole tier', () => {
    const [all] = tiers(list, new Set(['乙']), toy);
    expect(all).toMatchObject({ size: 3, all: true, known: 1 });
    expect(all.share).toBeCloseTo(0.9);
  });

  it('make the first incomplete tier the current one', () => {
    const t = (size: number, known: number) => ({ size, known, all: false, share: 0 });
    expect(currentTier([t(25, 25), t(50, 30), t(80, 30)])).toBe(1);
    expect(currentTier([t(25, 3), t(50, 3)])).toBe(0);
    expect(currentTier([t(25, 25), t(30, 30)])).toBe(1);
  });

  it('follow the real list as it grows', () => {
    const entries = essentialEntries();
    expect(entries.length).toBe(essentials.length);
    const topHanzi = new Set(entries.slice(0, Math.min(25, entries.length)).map((e) => e.word.hanzi));
    const result = tiers(entries, topHanzi, real);
    expect(result[0].known).toBe(result[0].size);
    expect(currentTier(result)).toBe(result.length > 1 ? 1 : 0);
  });
});

describe('what to learn and practise', () => {
  const entries = essentialEntries();

  it('offers the next unknown words in list order', () => {
    const fresh = nextToLearn(entries, new Set());
    expect(fresh.map((w) => w.id)).toEqual(entries.slice(0, LEARN_BATCH).map((e) => e.word.id));
    const skip = new Set([entries[0].word.hanzi, entries[2]?.word.hanzi]);
    const next = nextToLearn(entries, skip);
    expect(next.some((w) => skip.has(w.hanzi))).toBe(false);
    expect(next[0]).toBe(entries[1].word);
    expect(nextToLearn(entries, new Set(entries.map((e) => e.word.hanzi)))).toEqual([]);
  });

  it('practises known Essentials words and their sentences, due first', () => {
    const [a, b] = entries;
    const cards = { ...cardsFor([a.word.id, a.example.id], 500), ...cardsFor([b.word.id], 100) };
    const result = practiceCards(entries, cards);
    expect(result.map((c) => c.id)).toEqual([b.word.id, a.word.id, a.example.id]);
    expect(practiceCards(entries, {})).toEqual([]);
  });
});
