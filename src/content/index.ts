import type { HistoryCard, Item, Lesson, Unit } from './types';
import * as u1 from './units/u1-sounds';
import * as u2 from './units/u2-first-words';
import * as u3 from './units/u3-numbers-characters';
import * as u4 from './units/u4-survival';
import { history } from './history';

export type { HistoryCard, Item, Lang, L10n, Lesson, Tip, Unit, PictoKey, TipArt, HistoryArt } from './types';

/** Register a new unit here. Order is the order learners see. */
const modules = [u1, u2, u3, u4];

export const units: Unit[] = [...modules.map((m) => m.unit), ...u4.upcoming];
export const lessons: Lesson[] = modules.flatMap((m) => m.lessons);
export const items: Item[] = modules.flatMap((m) => m.items);
export { history };

const itemIndex = new Map(items.map((i) => [i.id, i]));
const lessonIndex = new Map(lessons.map((l) => [l.id, l]));
const historyIndex = new Map(history.map((h) => [h.id, h]));

export function getItem(id: string): Item {
  const item = itemIndex.get(id);
  if (!item) throw new Error(`Unknown item: ${id}`);
  return item;
}

export function findItem(id: string): Item | undefined {
  return itemIndex.get(id);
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
  const syls = item.pinyin.trim().split(/\s+/);
  hanziChars(item.hanzi).forEach((ch, i) => {
    if (syls[i] && !charReadings.has(ch)) charReadings.set(ch, syls[i]);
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
