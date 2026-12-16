import type { Essential, HistoryCard, Item, Lesson, Reading, Unit } from './types';
import * as u1 from './units/u1-sounds';
import * as u2 from './units/u2-first-words';
import * as u3 from './units/u3-numbers-characters';
import * as u4 from './units/u4-survival';
import * as u5 from './units/u5-food';
import * as u6 from './units/u6-time';
import * as u7 from './units/u7-around';
import { history } from './history';
import { readings as firstReadings } from './readings';
import { charSyllables, withoutErhua } from '../engine/pinyin';

export type {
  HistoryCard,
  Item,
  Lang,
  L10n,
  Lesson,
  Tip,
  Unit,
  PictoKey,
  TipArt,
  HistoryArt,
  Reading,
  ReadingLine,
  ReadingQuestion,
  Essential,
} from './types';

/** Register a new unit here. Order is the order learners see. */
const modules = [u1, u2, u3, u4, u5, u6, u7];

export const units: Unit[] = [...modules.map((m) => m.unit), ...u4.upcoming];
export const lessons: Lesson[] = modules.flatMap((m) => m.lessons);
export const items: Item[] = modules.flatMap((m) => m.items);
export const readings: Reading[] = [...firstReadings, ...modules.flatMap((m) => m.readings)];
export { history };

const itemIndex = new Map(items.map((i) => [i.id, i]));
const lessonIndex = new Map(lessons.map((l) => [l.id, l]));
const historyIndex = new Map(history.map((h) => [h.id, h]));
const readingIndex = new Map(readings.map((r) => [r.id, r]));

export function getItem(id: string): Item {
  const item = itemIndex.get(id);
  if (!item) throw new Error(`Unknown item: ${id}`);
  return item;
}

export function findItem(id: string): Item | undefined {
  return itemIndex.get(id);
}

export function getUnit(id: string): Unit {
  const unit = units.find((u) => u.id === id);
  if (!unit) throw new Error(`Unknown unit: ${id}`);
  return unit;
}

export function getLesson(id: string): Lesson {
  const lesson = lessonIndex.get(id);
  if (!lesson) throw new Error(`Unknown lesson: ${id}`);
  return lesson;
}

export function getHistory(id: string): HistoryCard | undefined {
  return historyIndex.get(id);
}

export function lessonItems(lesson: Lesson): Item[] {
  return lesson.items.map(getItem);
}

/** Lessons in course order. */
export const lessonOrder: string[] = units.flatMap((u) => u.lessons);

/** Every item taught up to and including the given lesson. */
export function itemsUpTo(lessonId: string): Item[] {
  const idx = lessonOrder.indexOf(lessonId);
  return lessonOrder.slice(0, idx + 1).flatMap((id) => lessonItems(getLesson(id)));
}

/** Simplified characters used by an item, without punctuation. */
export function hanziChars(text: string): string[] {
  return Array.from(text).filter((ch) => /\p{Script=Han}/u.test(ch));
}

const charReadings = new Map<string, string>();
for (const item of items) {
  const syls = charSyllables(item.hanzi, item.pinyin);
  hanziChars(item.hanzi).forEach((ch, i) => {
    // The 哪 of 哪儿 nǎr reads nǎ on its own; an erhua 儿 has no syllable.
    if (syls[i] && !charReadings.has(ch)) charReadings.set(ch, withoutErhua(syls[i]));
  });
}

const wordReadings = new Map<string, string>();
for (const item of items) {
  if (item.kind === 'word' && !wordReadings.has(item.hanzi)) wordReadings.set(item.hanzi, item.pinyin);
}

/** Pinyin for a word taught in the course, or built from characters that appear in it. */
export function pinyinFor(hanzi: string): string {
  const known = wordReadings.get(hanzi);
  if (known) return known;
  return hanziChars(hanzi)
    .map((ch) => charReadings.get(ch) ?? '')
    .join(' ')
    .trim();
}

// ── Readings ────────────────────────────────────────────────

export function getReading(id: string): Reading {
  const reading = readingIndex.get(id);
  if (!reading) throw new Error(`Unknown reading: ${id}`);
  return reading;
}

/** Readings that unlock when the given lesson is completed, in course order. */
export function readingsAfter(lessonId: string): Reading[] {
  return readings.filter((r) => r.after === lessonId);
}

/** Chinese punctuation allowed as a reading token. */
export function isPunctuation(token: string): boolean {
  return /^[。，！？、：；…—]+$/u.test(token);
}

const tokenIndex = new Map<string, Item>();
for (const item of items.filter((i) => i.kind === 'word')) {
  if (!tokenIndex.has(item.hanzi)) tokenIndex.set(item.hanzi, item);
}
for (const item of items.filter((i) => i.kind === 'sentence')) {
  const bare = hanziChars(item.hanzi).join('');
  if (!tokenIndex.has(bare)) tokenIndex.set(bare, item);
}

const sayIndex = new Map(items.filter((i) => i.say).map((i) => [i.hanzi, i.say!]));

/** The text to hand to the speech engine: a word's `say` override, or the text itself. */
export function spokenForm(text: string): string {
  return sayIndex.get(text) ?? text;
}

/** The taught item a reading token stands for: a word, or a number like 三十五. */
export function itemForToken(token: string): Item | undefined {
  return tokenIndex.get(token);
}

// ── Essentials ──────────────────────────────────────────────
// The Essentials are several hundred items, too heavy for the start-up chunk.
// They load on their own right after start; until then `getItem` and
// `findItem` do not know their ids, so code that meets a learner's card for
// one either waits (`essentialsReady`) or skips ids that do not resolve.

/** The Essentials list: the most frequent words of spoken Mandarin, in frequency order. Empty until loaded. */
export const essentials: Essential[] = [];
/** Words and example sentences defined for the Essentials and taught by no lesson. Empty until loaded. */
export const essentialItems: Item[] = [];

interface EssentialsModule {
  essentials: Essential[];
  items: Item[];
}

let essentialsState: 'idle' | 'loading' | 'ready' | 'failed' = 'idle';
let essentialsLoad: Promise<void> | null = null;
const essentialsListeners = new Set<() => void>();

function registerEssentials(modules: EssentialsModule[]): void {
  if (essentialsState === 'ready') return;
  for (const m of modules) {
    essentials.push(...m.essentials);
    essentialItems.push(...m.items);
  }
  for (const item of essentialItems) {
    itemIndex.set(item.id, item);
    if (item.kind === 'word' && !wordReadings.has(item.hanzi)) wordReadings.set(item.hanzi, item.pinyin);
    if (item.say && !sayIndex.has(item.hanzi)) sayIndex.set(item.hanzi, item.say);
  }
  essentialsState = 'ready';
}

function setEssentialsState(next: typeof essentialsState): void {
  essentialsState = next;
  essentialsListeners.forEach((l) => l());
}

/** Fetches the Essentials files (in frequency order) and registers their items. Safe to call any number of times. */
export function loadEssentials(): Promise<void> {
  if (essentialsState === 'ready') return Promise.resolve();
  essentialsLoad ??= (() => {
    setEssentialsState('loading');
    return Promise.all([
      import('./essentials/e1-ranks-1-100'),
      import('./essentials/e2-ranks-101-250'),
      import('./essentials/e3-ranks-251-400'),
      import('./essentials/e4-ranks-401-550'),
      import('./essentials/e5-ranks-551-700'),
      import('./essentials/e6-ranks-701-850'),
      import('./essentials/e7-ranks-851-1000'),
    ]).then(
      (modules) => {
        registerEssentials(modules);
        setEssentialsState('ready');
      },
      (err: unknown) => {
        essentialsLoad = null; // offline before the files were cached: a later call retries
        setEssentialsState('failed');
        throw err;
      },
    );
  })();
  return essentialsLoad;
}

/** True once the Essentials items resolve through `getItem`. */
export function essentialsReady(): boolean {
  return essentialsState === 'ready';
}

/** 'loading' until the Essentials have arrived; 'failed' if they could not be fetched. */
export function essentialsStatus(): 'idle' | 'loading' | 'ready' | 'failed' {
  return essentialsState;
}

/** Calls back whenever the loading state changes. Returns the unsubscribe function. */
export function onEssentialsChange(cb: () => void): () => void {
  essentialsListeners.add(cb);
  return () => essentialsListeners.delete(cb);
}
