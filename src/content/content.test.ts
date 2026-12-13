/**
 * The content quality gate. Every rule in factory/specs/content-spec.md that a
 * machine can check is checked here; `npm test` must pass before content ships.
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { hanziChars, history, items, lessonOrder, lessons, units } from './index';
import type { L10n } from './types';
import { syllables, toneOf } from '../engine/pinyin';

const filled = (text: L10n) => text.es.trim().length > 0 && text.en.trim().length > 0;
const PINYIN_SYLLABLE = /^[a-zA-Zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]+$/;

describe('items', () => {
  it('have unique ids', () => {
    const ids = items.map((i) => i.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(items.map((i) => [i.id, i] as const))('%s is well formed', (_id, item) => {
    expect(filled(item.meaning)).toBe(true);
    if (item.note) expect(filled(item.note)).toBe(true);

    const chars = hanziChars(item.hanzi);
    const syls = syllables(item.pinyin);
    expect(chars.length).toBeGreaterThan(0);
    // One pinyin syllable per character.
    expect(syls.length).toBe(chars.length);
    for (const s of syls) expect(s).toMatch(PINYIN_SYLLABLE);

    if (item.kind === 'sentence') {
      expect(item.tokens?.length ?? 0).toBeGreaterThan(1);
      expect(item.tokens!.join('')).toBe(chars.join(''));
    } else {
      expect(item.tokens).toBeUndefined();
      // Words carry no punctuation.
      expect(chars.join('')).toBe(item.hanzi);
    }
  });

  it('are each taught by exactly one lesson', () => {
    const taught = lessons.flatMap((l) => l.items);
    expect(new Set(taught).size).toBe(taught.length);
    expect([...taught].sort()).toEqual(items.map((i) => i.id).sort());
  });
});

describe('lessons', () => {
  const itemIds = new Set(items.map((i) => i.id));
  const historyIds = new Set(history.map((h) => h.id));

  it('have unique ids and all belong to a unit', () => {
    const ids = lessons.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect([...lessonOrder].sort()).toEqual([...ids].sort());
  });

  it.each(lessons.map((l) => [l.id, l] as const))('%s is well formed', (_id, lesson) => {
    expect(filled(lesson.title)).toBe(true);
    expect(filled(lesson.subtitle)).toBe(true);
    expect(lesson.glyph.length).toBeGreaterThan(0);
    expect(hanziChars(lesson.glyph).length).toBeLessThanOrEqual(2);
    expect(lesson.tips.length).toBeGreaterThan(0);
    for (const tip of lesson.tips) {
      expect(filled(tip.title)).toBe(true);
      expect(filled(tip.body)).toBe(true);
      for (const ex of tip.examples ?? []) {
        expect(filled(ex.meaning)).toBe(true);
        expect(syllables(ex.pinyin).length).toBe(hanziChars(ex.hanzi).length);
      }
    }

    for (const id of lesson.items) expect(itemIds.has(id)).toBe(true);
    const own = items.filter((i) => lesson.items.includes(i.id));
    const words = own.filter((i) => i.kind === 'word');
    // Short enough to finish in about five minutes, long enough for fair multiple choice.
    expect(words.length).toBeGreaterThanOrEqual(4);
    expect(own.length).toBeLessThanOrEqual(12);

    expect(historyIds.has(lesson.unlocks)).toBe(true);

    if (lesson.toneDrills) {
      const drillable = words.filter((w) => syllables(w.pinyin).length === 1 && toneOf(w.pinyin) !== 5);
      expect(drillable.length).toBeGreaterThan(0);
    }
  });

  it('only ask learners to write characters they have met, with stroke data available', () => {
    const seen = new Set<string>();
    for (const id of lessonOrder) {
      const lesson = lessons.find((l) => l.id === id)!;
      for (const item of items.filter((i) => lesson.items.includes(i.id))) {
        for (const ch of hanziChars(item.hanzi)) seen.add(ch);
      }
      for (const ch of lesson.write ?? []) {
        expect(seen.has(ch), `${lesson.id} writes ${ch}`).toBe(true);
        const file = join(process.cwd(), 'node_modules', 'hanzi-writer-data', `${ch}.json`);
        expect(existsSync(file), `stroke data for ${ch}`).toBe(true);
      }
    }
  });

  it('only build sentences from words already taught', () => {
    const known = new Set<string>();
    for (const id of lessonOrder) {
      const lesson = lessons.find((l) => l.id === id)!;
      const own = items.filter((i) => lesson.items.includes(i.id));
      for (const w of own.filter((i) => i.kind === 'word')) {
        known.add(w.hanzi);
        for (const ch of hanziChars(w.hanzi)) known.add(ch);
      }
      for (const s of own.filter((i) => i.kind === 'sentence')) {
        for (const token of s.tokens!) expect(known.has(token), `${s.id} uses ${token}`).toBe(true);
      }
    }
  });
});

describe('units', () => {
  it('reference existing lessons and are bilingual', () => {
    const ids = new Set(lessons.map((l) => l.id));
    for (const unit of units) {
      expect(filled(unit.title)).toBe(true);
      expect(filled(unit.subtitle)).toBe(true);
      for (const id of unit.lessons) expect(ids.has(id)).toBe(true);
      if (!unit.comingSoon) expect(unit.lessons.length).toBeGreaterThan(0);
    }
  });
});

describe('history', () => {
  it('cards are bilingual, short and unlocked by exactly one lesson', () => {
    const ids = history.map((h) => h.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const card of history) {
      expect(filled(card.era)).toBe(true);
      expect(filled(card.title)).toBe(true);
      expect(card.body.length).toBeGreaterThanOrEqual(2);
      expect(card.body.length).toBeLessThanOrEqual(3);
      for (const p of card.body) {
        expect(filled(p)).toBe(true);
        expect(p.es.length).toBeLessThanOrEqual(320);
        expect(p.en.length).toBeLessThanOrEqual(320);
      }
      expect(filled(card.keyword.meaning)).toBe(true);
      expect(syllables(card.keyword.pinyin).length).toBe(hanziChars(card.keyword.hanzi).length);
      expect(lessons.filter((l) => l.unlocks === card.id).length).toBe(1);
    }
  });
});
