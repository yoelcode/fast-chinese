/**
 * The Essentials mode: the most frequent words of spoken Mandarin, taught in
 * frequency order (the Pareto principle applied to vocabulary).
 *
 * The frequency table is ~10 kB gzipped, so it lives in a lazy chunk:
 * `loadFrequency` fetches it, and every function that needs it takes the
 * table as an argument. Nothing here imports src/content/frequency.ts statically.
 */
import { essentialItems, essentials, essentialsReady, findItem, items, type Item, type Lang } from '../content';
import { isNeutralSyllable } from './pinyin';
import { strength, type Card } from './srs';

export interface FrequencyTable {
  /** 1-based rank of each word in the frequency list. */
  rank: Map<string, number>;
  /** Occurrences per million words of speech. */
  perMillion: Map<string, number>;
}

export function makeFrequencyTable(words: string, perMillion: readonly number[]): FrequencyTable {
  const list = words.split(' ');
  return {
    rank: new Map(list.map((w, i) => [w, i + 1])),
    perMillion: new Map(list.map((w, i) => [w, perMillion[i] ?? 0])),
  };
}

let table: FrequencyTable | null = null;
let pending: Promise<FrequencyTable> | null = null;

/** Fetches the frequency chunk once; later calls share the same promise. */
export function loadFrequency(): Promise<FrequencyTable> {
  pending ??= import('../content/frequency').then(
    (m) => (table = makeFrequencyTable(m.FREQUENCY_WORDS, m.FREQUENCY_PER_MILLION)),
    (err: unknown) => {
      pending = null; // offline before it was cached: try again next time
      throw err;
    },
  );
  return pending;
}

/** The table if it has already arrived, for code that cannot wait. */
export function frequencyIfLoaded(): FrequencyTable | null {
  return table;
}

// ── The list ────────────────────────────────────────────────

export interface EssentialEntry {
  word: Item;
  example: Item;
}

let entries: EssentialEntry[] | null = null;

/** The Essentials list with its items resolved, in frequency order. Empty until the content has loaded. */
export function essentialEntries(): EssentialEntry[] {
  if (entries) return entries;
  const resolved = essentials.flatMap((e) => {
    const word = findItem(e.word);
    const example = findItem(e.example);
    return word && example ? [{ word, example }] : [];
  });
  if (essentialsReady()) entries = resolved;
  return resolved;
}

/** Item id of the example sentence for an Essentials word. */
export function exampleFor(wordId: string): string | undefined {
  return essentials.find((e) => e.word === wordId)?.example;
}

/** A word that is one neutral-tone syllable (吗, 了, 的): never spoken alone, never a listening target. */
export function isBareParticle(item: Item): boolean {
  return item.kind === 'word' && isNeutralSyllable(item.pinyin);
}

let particleSentences: Map<string, string> | null = null;

/**
 * What to say for a text: a bare particle is said through its Essentials
 * example sentence (了 → 到了！), anything else as it is. Words with an
 * author's `say` override keep it.
 */
export function spokenText(text: string): string {
  let map = particleSentences;
  if (!map) {
    map = new Map();
    for (const { word, example } of essentialEntries()) {
      if (isBareParticle(word) && !word.say && !map.has(word.hanzi)) map.set(word.hanzi, example.hanzi);
    }
    if (essentialsReady()) particleSentences = map;
  }
  return map.get(text) ?? text;
}

// ── Known words and coverage ────────────────────────────────

/**
 * Hanzi of every word the learner has seen. A card for any word item counts,
 * course or Essentials: 饺子 learned in a lesson is as seen as 的.
 */
export function knownWords(cards: Record<string, Card>): Set<string> {
  return wordsWith(cards, () => true);
}

/**
 * Memory strength from which a word counts as consolidated: its card's
 * interval has reached 3 days, which takes a right answer in a review on a
 * later day than the one it was learned. A wrong answer drops it again.
 */
export const SOLID_STRENGTH = 2;

/** Hanzi of every word the learner knows well: seen, and consolidated in review. */
export function solidWords(cards: Record<string, Card>): Set<string> {
  return wordsWith(cards, (card) => strength(card) >= SOLID_STRENGTH);
}

function wordsWith(cards: Record<string, Card>, keep: (card: Card) => boolean): Set<string> {
  const out = new Set<string>();
  for (const card of Object.values(cards)) {
    if (!keep(card)) continue;
    const item = findItem(card.id);
    if (item?.kind === 'word') out.add(item.hanzi);
  }
  return out;
}

/** Share of spoken words (0–1) made up of the known words: each distinct word counted once. */
export function coverage(known: Set<string>, freq: FrequencyTable): number {
  let perMillion = 0;
  for (const hanzi of known) perMillion += freq.perMillion.get(hanzi) ?? 0;
  return perMillion / 1_000_000;
}

/** A share as a percent: whole numbers, one decimal below 10 %. Spanish puts a (non-breaking) space before %. */
export function formatPercent(share: number, lang: Lang): string {
  const pct = share * 100;
  const tenths = Math.round(pct * 10) / 10;
  const value = tenths < 10 ? tenths : Math.round(pct);
  const text = lang === 'es' ? String(value).replace('.', ',') : String(value);
  return lang === 'es' ? `${text} %` : `${text}%`;
}

/** How often a word is said, as "n in every `per` words" with n at least 1. */
export function frequencyPer(perMillion: number): { n: number; per: number } {
  for (const per of [1000, 10_000, 100_000]) {
    const n = Math.round((perMillion * per) / 1_000_000);
    if (n >= 1) return { n, per };
  }
  return { n: 1, per: 1_000_000 };
}

// ── Tiers ───────────────────────────────────────────────────

export const TIER_SIZES = [25, 50, 100, 200, 500];

export interface Tier {
  /** How many entries from the top of the list the tier holds. */
  size: number;
  /** The last tier: the whole list. */
  all: boolean;
  known: number;
  /** Share of speech (0–1) the tier's words make up together. */
  share: number;
}

/** The first 25, 50, 100, 200 and 500 entries, then the whole list. */
export function tiers(list: readonly EssentialEntry[], known: Set<string>, freq: FrequencyTable): Tier[] {
  const sizes = [...TIER_SIZES.filter((n) => n < list.length), list.length];
  return sizes.map((size, i) => {
    const slice = list.slice(0, size);
    return {
      size,
      all: i === sizes.length - 1,
      known: slice.filter((e) => known.has(e.word.hanzi)).length,
      share: slice.reduce((sum, e) => sum + (freq.perMillion.get(e.word.hanzi) ?? 0), 0) / 1_000_000,
    };
  });
}

/** Index of the first tier that is not complete (the last one when all are). */
export function currentTier(list: readonly Tier[]): number {
  const i = list.findIndex((t) => t.known < t.size);
  return i === -1 ? list.length - 1 : i;
}

// ── Sessions ────────────────────────────────────────────────

export const LEARN_BATCH = 5;
/** "Practise the essentials" appears once there is something to mix. */
export const PRACTICE_MIN = 4;

/** The next unknown words in list order. */
export function nextToLearn(list: readonly EssentialEntry[], known: Set<string>, count = LEARN_BATCH): Item[] {
  return list.filter((e) => !known.has(e.word.hanzi)).slice(0, count).map((e) => e.word);
}

let byHanzi: Map<string, string[]> | null = null;

/** Ids of every word item (course and Essentials) with the given hanzi. */
function wordIdsByHanzi(hanzi: string): string[] {
  let map = byHanzi;
  if (!map) {
    map = new Map();
    for (const item of [...items, ...essentialItems]) {
      if (item.kind === 'word') map.set(item.hanzi, [...(map.get(item.hanzi) ?? []), item.id]);
    }
    if (essentialsReady()) byHanzi = map;
  }
  return map.get(hanzi) ?? [];
}

/**
 * Cards for "Practise the essentials": every known Essentials word (its own
 * card, or the card of a course word with the same hanzi) and its example
 * sentence when that has a card. Due ones first, then the soonest due.
 */
export function practiceCards(list: readonly EssentialEntry[], cards: Record<string, Card>): Card[] {
  const out = new Map<string, Card>();
  for (const { word, example } of list) {
    const ids = [word.id, ...wordIdsByHanzi(word.hanzi)];
    const card = ids.map((id) => cards[id]).find(Boolean);
    if (!card) continue;
    out.set(card.id, card);
    if (cards[example.id]) out.set(example.id, cards[example.id]);
  }
  return [...out.values()].sort((a, b) => a.due - b.due);
}
