/**
 * The content quality gate. Every rule in factory/specs/content-spec.md that a
 * machine can check is checked here; `npm test` must pass before content ships.
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  essentialItems,
  essentials,
  findItem,
  hanziChars,
  history,
  isPunctuation,
  itemForToken,
  items,
  itemsUpTo,
  lessonOrder,
  lessons,
  loadEssentials,
  readings,
  units,
} from './index';
import { FREQUENCY_WORDS } from './frequency';
import type { L10n } from './types';
import { pinyinFits, syllables, toneOf } from '../engine/pinyin';

// The Essentials load lazily in the app; the gate checks them like any other content.
await loadEssentials();

const filled = (text: L10n) => text.es.trim().length > 0 && text.en.trim().length > 0;
/** Letters with tone marks, plus syllabic n with its marks (嗯 ǹg). */
const PINYIN_SYLLABLE = /^[a-zA-Zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüńňǹ]+$/;

describe('items', () => {
  it('have unique ids', () => {
    const ids = [...items, ...essentialItems].map((i) => i.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each([...items, ...essentialItems].map((i) => [i.id, i] as const))('%s is well formed', (_id, item) => {
    expect(filled(item.meaning)).toBe(true);
    if (item.note) expect(filled(item.note)).toBe(true);

    const chars = hanziChars(item.hanzi);
    const syls = syllables(item.pinyin);
    expect(chars.length).toBeGreaterThan(0);
    // One pinyin syllable per character; an erhua 儿 merges into the syllable before it (哪儿 nǎr).
    expect(pinyinFits(item.hanzi, item.pinyin), `${item.pinyin} fits ${item.hanzi}`).toBe(true);
    expect(syls.some((s) => /^r$/i.test(s)), 'erhua is written nǎr, not nǎ r').toBe(false);
    for (const s of syls) expect(s).toMatch(PINYIN_SYLLABLE);

    if (item.kind === 'sentence') {
      expect(item.tokens?.length ?? 0).toBeGreaterThan(1);
      expect(item.tokens!.join('')).toBe(chars.join(''));
    } else {
      expect(item.tokens).toBeUndefined();
      // Words carry no punctuation.
      expect(chars.join('')).toBe(item.hanzi);
    }
    if (item.say !== undefined) {
      // A speech override is for single words, with one character per syllable.
      expect(item.kind).toBe('word');
      expect(hanziChars(item.say)).toHaveLength(chars.length);
      expect(item.say).not.toBe(item.hanzi);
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
        expect(pinyinFits(ex.hanzi, ex.pinyin), `${ex.pinyin} fits ${ex.hanzi}`).toBe(true);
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

describe('lesson dialogues', () => {
  const withDialogues = lessons.filter((l) => (l.dialogues ?? []).length > 0);
  const cases = withDialogues.flatMap((l) => l.dialogues!.map((d, i) => [`${l.id} #${i + 1}`, l, d] as const));

  it.runIf(cases.length > 0).each(cases)('%s is a fair exchange of known lines', (_name, lesson, dialogue) => {
    const known = new Map(itemsUpTo(lesson.id).map((i) => [i.id, i]));
    const { lines } = dialogue;
    // Two or three turns between two people.
    expect(lines.length).toBeGreaterThanOrEqual(2);
    expect(lines.length).toBeLessThanOrEqual(3);
    expect(new Set(lines.map((l) => l.speaker)).size).toBe(2);

    // Every line is a sentence or expression the learner has already been taught.
    for (const line of lines) {
      expect(known.has(line.item), `${line.item} is not taught by ${lesson.id} or earlier`).toBe(true);
    }

    // Exactly one gap, after at least one line of context, on something this lesson teaches.
    const gaps = lines.filter((l) => l.gap);
    expect(gaps.length, 'gaps').toBe(1);
    const gapAt = lines.indexOf(gaps[0]);
    expect(gapAt, 'the gap needs a line before it').toBeGreaterThan(0);
    const answer = known.get(gaps[0].item)!;
    expect(lesson.items, `the gap ${answer.id} is not taught in this lesson`).toContain(answer.id);

    // Two wrong replies, already taught, not said elsewhere in the dialogue, never look-alikes.
    const wrong = gaps[0].gap!.wrong;
    expect(wrong.length).toBe(2);
    for (const id of wrong) {
      expect(known.has(id), `wrong reply ${id} is not taught by ${lesson.id} or earlier`).toBe(true);
      expect(lines.some((l) => l.item === id), `wrong reply ${id} is also a line`).toBe(false);
    }
    const options = [answer, ...wrong.map((id) => known.get(id)!)];
    expect(new Set(options.map((o) => o.id)).size).toBe(3);
    expect(new Set(options.map((o) => hanziChars(o.hanzi).join(''))).size).toBe(3);
    expect(new Set(options.map((o) => o.meaning.es)).size).toBe(3);
    expect(new Set(options.map((o) => o.meaning.en)).size).toBe(3);
  });
});

describe('role-plays', () => {
  const cases = lessons.flatMap((l) => (l.rolePlay ? [[l.id, l, l.rolePlay] as const] : []));

  it.runIf(cases.length > 0).each(cases)('%s is a conversation of known lines', (_name, lesson, play) => {
    const known = new Map(itemsUpTo(lesson.id).map((i) => [i.id, i]));
    expect(filled(play.scene)).toBe(true);
    expect(play.lines.length).toBeGreaterThanOrEqual(4);
    expect(play.lines.length).toBeLessThanOrEqual(6);
    for (const line of play.lines) {
      expect(known.has(line.item), `${line.item} is not taught by ${lesson.id} or earlier`).toBe(true);
    }
    // The learner speaks at least twice, and the other person at least twice.
    const yours = play.lines.filter((l) => l.speaker === play.you);
    expect(yours.length).toBeGreaterThanOrEqual(2);
    expect(play.lines.length - yours.length).toBeGreaterThanOrEqual(2);
    // Nothing is said twice by the learner: each line is a new thing to recall.
    expect(new Set(yours.map((l) => l.item)).size).toBe(yours.length);
    // At least one of the learner's lines belongs to this unit.
    const unit = units.find((u) => u.lessons.includes(lesson.id))!;
    const own = new Set(unit.lessons.flatMap((id) => lessons.find((l) => l.id === id)!.items));
    expect(yours.some((l) => own.has(l.item)), 'no learner line is from this unit').toBe(true);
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
      expect(pinyinFits(card.keyword.hanzi, card.keyword.pinyin)).toBe(true);
      expect(lessons.filter((l) => l.unlocks === card.id).length).toBe(1);
    }
  });
});

describe('readings', () => {
  it('have unique ids and unlock after an existing lesson', () => {
    const ids = readings.map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const r of readings) expect(lessonOrder).toContain(r.after);
  });

  it.each(readings.map((r) => [r.id, r] as const))('%s only uses words already taught', (_id, reading) => {
    expect(filled(reading.title)).toBe(true);
    expect(filled(reading.intro)).toBe(true);
    expect(reading.lines.length).toBeGreaterThanOrEqual(3);
    const known = new Set(itemsUpTo(reading.after).map((i) => i.id));
    for (const line of reading.lines) {
      expect(filled(line.translation)).toBe(true);
      if (line.speaker) expect(filled(line.speaker)).toBe(true);
      const words = line.tokens.filter((t) => !isPunctuation(t));
      expect(words.length, line.tokens.join('')).toBeGreaterThan(0);
      for (const token of line.tokens) {
        // Anything that is not punctuation must be Chinese characters.
        expect(isPunctuation(token) || hanziChars(token).join('') === token, `token "${token}"`).toBe(true);
      }
      for (const word of words) {
        const item = itemForToken(word);
        expect(item, `${reading.id}: "${word}" is not a taught word`).toBeDefined();
        expect(known.has(item!.id), `${reading.id}: "${word}" is taught after ${reading.after}`).toBe(true);
      }
    }
  });

  it.each(readings.map((r) => [r.id, r] as const))('%s has fair comprehension questions', (_id, reading) => {
    expect(reading.questions.length).toBeGreaterThanOrEqual(2);
    expect(reading.questions.length).toBeLessThanOrEqual(3);
    for (const q of reading.questions) {
      expect(filled(q.question)).toBe(true);
      expect(q.options.length).toBe(3);
      for (const o of q.options) expect(filled(o)).toBe(true);
      expect(new Set(q.options.map((o) => o.es)).size).toBe(3);
      expect(new Set(q.options.map((o) => o.en)).size).toBe(3);
      expect(q.answer).toBeGreaterThanOrEqual(0);
      expect(q.answer).toBeLessThan(q.options.length);
    }
  });
});

describe('essentials', () => {
  const ranks = new Map(FREQUENCY_WORDS.split(' ').map((w, i) => [w, i + 1]));
  const courseWords = new Set(items.filter((i) => i.kind === 'word').map((i) => i.hanzi));
  const essentialWords = new Set(essentials.map((e) => findItem(e.word)?.hanzi));

  it('are frequent words, in frequency order, each listed once', () => {
    let last = 0;
    const seen = new Set<string>();
    for (const e of essentials) {
      const word = findItem(e.word);
      expect(word, `${e.word} exists`).toBeDefined();
      expect(word!.kind, `${e.word} is a word`).toBe('word');
      const rank = ranks.get(word!.hanzi);
      expect(rank, `${word!.hanzi} is in the frequency list`).toBeDefined();
      expect(rank!, `${word!.hanzi} comes after the previous entry`).toBeGreaterThan(last);
      last = rank!;
      expect(seen.has(word!.hanzi), `${word!.hanzi} listed once`).toBe(false);
      seen.add(word!.hanzi);
    }
  });

  it.runIf(essentials.length > 0).each(essentials.map((e) => [e.word, e] as const))(
    '%s has an example sentence that uses it',
    (_id, e) => {
      const word = findItem(e.word)!;
      const example = findItem(e.example);
      expect(example, `${e.example} exists`).toBeDefined();
      expect(example!.kind).toBe('sentence');
      expect(example!.tokens).toContain(word.hanzi);
      // Examples stay within everyday words: the course, the Essentials or the frequency list.
      for (const token of example!.tokens!) {
        const known = courseWords.has(token) || essentialWords.has(token) || ranks.has(token);
        expect(known, `${e.example} uses ${token}`).toBe(true);
      }
    },
  );

  it('define only items they use, none of them taught by a lesson', () => {
    const used = new Set(essentials.flatMap((e) => [e.word, e.example]));
    const taught = new Set(lessons.flatMap((l) => l.items));
    for (const item of essentialItems) {
      expect(used.has(item.id), `${item.id} is used by an entry`).toBe(true);
      expect(taught.has(item.id), `${item.id} is not a lesson item`).toBe(false);
    }
  });
});
