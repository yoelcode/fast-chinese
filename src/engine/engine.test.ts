import { describe, expect, it } from 'vitest';
import { essentialItems, getItem, getLesson, getUnit, items, itemsUpTo, lessons, loadEssentials, units } from '../content';
import { strings } from '../i18n/ui';
import { essentialEntries, isBareParticle, LEARN_BATCH, spokenText } from './essentials';
import { buildEssentials, buildLesson, buildReview, buildUnitTest, isGraded, pickOptions, silenced, UNIT_TEST_WORDS, type Step } from './exercises';
import { lineText, resolveLine, sentenceTokenPinyin } from './reading';
import { charSyllables, checkPinyin, isNeutralSyllable, pinyinFits, stripTones, syllables, toneOf, withTone, withoutErhua } from './pinyin';
import { equivalents, matchesSpeech, numberToHanzi } from './speechMatch';
import { DAY, dueCards, newCard, review, strength } from './srs';

await loadEssentials();

/** Deterministic random numbers so failures are reproducible. */
function seeded(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

describe('pinyin', () => {
  it('reads tones', () => {
    expect(['mā', 'má', 'mǎ', 'mà', 'ma'].map(toneOf)).toEqual([1, 2, 3, 4, 5]);
    expect(toneOf('Zhōng')).toBe(1);
    expect(toneOf('qù')).toBe(4);
  });

  it('strips and restores tone marks', () => {
    expect(stripTones('Xī bān yá')).toBe('xi ban ya');
    expect(syllables(' nǐ  hǎo ')).toEqual(['nǐ', 'hǎo']);
    for (const item of [...items, ...essentialItems]) {
      for (const syl of syllables(item.pinyin)) {
        const tone = toneOf(syl);
        expect(withTone(stripTones(syl), tone)).toBe(syl.toLowerCase());
      }
    }
  });

  it('reads syllabic n (嗯 ǹg) with its tone', () => {
    expect(['ńg', 'ňg', 'ǹg', 'ng'].map(toneOf)).toEqual([2, 3, 4, 5]);
    expect(stripTones('ǹg')).toBe('ng');
    expect(withTone('ng', 4)).toBe('ǹg');
    expect(checkPinyin('ng4', 'ǹg')).toBe('exact');
    expect(checkPinyin('ng', 'ǹg')).toBe('toneless');
    expect(checkPinyin('ng2', 'ǹg')).toBe('tones-wrong');
  });

  it('knows a lone neutral-tone syllable', () => {
    expect(['ma', 'le', 'de'].every(isNeutralSyllable)).toBe(true);
    expect(['mǎ', 'ǹg', 'nǐ hǎo', 'xiè xie'].some(isNeutralSyllable)).toBe(false);
  });
});

describe('bare particles', () => {
  const all = [...items, ...essentialItems];
  const listening = (steps: Step[]) =>
    steps.filter((s) => s.kind === 'choose' && (s.mode === 'listen' || s.mode === 'listen-hanzi')).map((s) => ('item' in s ? s.item : null)!);

  it('are spoken through their Essentials example sentence, never alone', () => {
    const entries = essentialEntries();
    const particles = entries.filter((e) => isBareParticle(e.word));
    expect(particles.length).toBeGreaterThan(0);
    for (const { word, example } of particles) {
      expect(spokenText(word.hanzi), word.id).toBe(word.say ? word.hanzi : example.hanzi);
    }
    for (const { word, example } of entries.filter((e) => !isBareParticle(e.word))) {
      expect(spokenText(word.hanzi), word.id).toBe(word.hanzi);
      expect(spokenText(example.hanzi)).toBe(example.hanzi);
    }
  });

  it('are never a listening target in lessons, reviews, unit tests or the Essentials', () => {
    const opts = (seed: number) => ({ speaking: true, writing: true, rng: seeded(seed) });
    const heard: Step[] = [];
    for (const seed of [1, 7, 42]) {
      for (const lesson of lessons) heard.push(...buildLesson(lesson, opts(seed)));
      const cards = all.map((i) => ({ ...newCard(i.id, 0), reps: seed % 3 }));
      for (let i = 0; i < cards.length; i += 12) heard.push(...buildReview(cards.slice(i, i + 12), all, opts(seed)));
      for (const unit of units.filter((u) => !u.comingSoon && u.lessons.length > 0)) heard.push(...buildUnitTest(unit, opts(seed)));
      const entries = essentialEntries();
      for (let i = 0; i < entries.length; i += LEARN_BATCH) {
        heard.push(...buildEssentials(entries.slice(i, i + LEARN_BATCH).map((e) => e.word.id), {}, opts(seed)));
      }
    }
    const offenders = listening(heard).filter(isBareParticle).map((i) => i.id);
    expect(offenders).toEqual([]);
    // The rule is not vacuous: particles are asked about, just not by ear.
    expect(heard.some((s) => s.kind === 'choose' && isBareParticle(s.item))).toBe(true);
  });
});

describe('spaced repetition', () => {
  it('pushes a remembered card further away each time', () => {
    const t0 = 1_000_000;
    let card = newCard('x', t0);
    expect(card.due).toBe(t0 + DAY);
    const intervals: number[] = [];
    for (let i = 0; i < 5; i++) {
      card = review(card, true, card.due);
      intervals.push(card.interval);
    }
    expect(intervals[0]).toBe(3);
    for (let i = 1; i < intervals.length; i++) expect(intervals[i]).toBeGreaterThan(intervals[i - 1]);
    expect(strength(card)).toBe(4);
  });

  it('brings a forgotten card back the same day', () => {
    const now = 5 * DAY;
    const card = review(review(newCard('x', 0), true, DAY), false, now);
    expect(card.interval).toBe(0);
    expect(card.lapses).toBe(1);
    expect(card.due - now).toBeLessThan(DAY / 2);
    expect(strength(card)).toBe(0);
    expect(review(card, true, card.due).interval).toBe(1);
  });

  it('lists due cards oldest first', () => {
    const cards = { a: { ...newCard('a', 0), due: 30 }, b: { ...newCard('b', 0), due: 10 }, c: { ...newCard('c', 0), due: 99 } };
    expect(dueCards(cards, 50).map((c) => c.id)).toEqual(['b', 'a']);
  });
});

describe('exercise generator', () => {
  it.each(lessons.map((l) => [l.id, l] as const))('%s builds a fair, complete session', (_id, lesson) => {
    for (const seed of [1, 7, 42, 2026]) {
      const steps = buildLesson(lesson, { speaking: true, writing: true, rng: seeded(seed) });
      const keys = steps.map((s) => s.key);
      expect(new Set(keys).size).toBe(keys.length);

      // Every new word is taught before it is first tested, and every item is practised.
      const taught = new Set<string>();
      const practised = new Set<string>();
      for (const step of steps) {
        if (step.kind === 'teach') taught.add(step.item.id);
        if (isGraded(step) && 'item' in step) {
          practised.add(step.item.id);
          if (step.item.kind === 'word' && lesson.items.includes(step.item.id)) {
            expect(taught.has(step.item.id), `${step.item.id} tested before taught`).toBe(true);
          }
        }
      }
      for (const id of lesson.items) expect(practised.has(id), `${id} never practised`).toBe(true);

      for (const step of steps) {
        if (step.kind === 'choose') {
          const { item, options, mode } = step;
          expect(options.length).toBeGreaterThanOrEqual(3);
          expect(options.filter((o) => o.id === item.id).length).toBe(1);
          // No two options may look or mean the same, and by ear none may sound the same.
          expect(new Set(options.map((o) => o.hanzi)).size).toBe(options.length);
          expect(new Set(options.map((o) => o.meaning.es)).size).toBe(options.length);
          expect(new Set(options.map((o) => o.meaning.en)).size).toBe(options.length);
          if (mode === 'listen' || mode === 'listen-hanzi') {
            expect(new Set(options.map((o) => o.pinyin.toLowerCase())).size).toBe(options.length);
          }
        }
        if (step.kind === 'build') {
          for (const token of step.item.tokens!) expect(step.tiles).toContain(token);
          expect(step.tiles.length).toBeGreaterThan(step.item.tokens!.length);
        }
        if (step.kind === 'tone') {
          expect(syllables(step.item.pinyin).length).toBe(1);
          expect(toneOf(step.item.pinyin)).not.toBe(5);
        }
        if (step.kind === 'match') expect(step.items.length).toBeGreaterThanOrEqual(4);
        if (step.kind === 'dialogue') {
          const { item, lines, gap, options } = step;
          expect(lines[gap].item).toBe(item);
          expect(options.length).toBe(3);
          expect(options.filter((o) => o.id === item.id).length).toBe(1);
          expect(new Set(options.map((o) => o.hanzi)).size).toBe(3);
          const known = new Set(itemsUpTo(lesson.id).map((i) => i.id));
          for (const line of lines) expect(known.has(line.item.id), line.item.id).toBe(true);
        }
      }

      // At most one dialogue, right after the sentence building and writing.
      const dialogues = steps.filter((s) => s.kind === 'dialogue');
      expect(dialogues.length).toBe(lesson.dialogues?.length ? 1 : 0);
      if (dialogues.length === 1) {
        const at = steps.indexOf(dialogues[0]);
        const lastProduce = Math.max(...steps.map((s, i) => (s.kind === 'build' || s.kind === 'write' ? i : -1)));
        expect(at).toBe(lastProduce + 1);
      }

      expect(steps.filter((s) => s.kind === 'write').length).toBe(lesson.write?.length ?? 0);
      expect(steps.length).toBeLessThanOrEqual(45);
    }
  });

  it('respects the speaking and writing switches', () => {
    for (const lesson of lessons) {
      const steps = buildLesson(lesson, { speaking: false, writing: false, rng: seeded(3) });
      expect(steps.some((s) => s.kind === 'speak' || s.kind === 'write')).toBe(false);
    }
  });

  it('never offers a homophone as a wrong answer, by ear or by eye', () => {
    const he = getItem('ta-he');
    const she = getItem('ta-she');
    for (const mode of ['listen-hanzi', 'read', 'recall'] as const) {
      for (let seed = 0; seed < 30; seed++) {
        const options = pickOptions(he, items, [], mode, seeded(seed));
        expect(options).not.toContain(she);
      }
    }
  });

  it('leaves a lesson without dialogues exactly as it was', () => {
    // Everything but the key, which comes from a global counter.
    const shape = (steps: Step[]) => steps.map((s) => JSON.stringify({ ...s, key: undefined }));
    const lesson = getLesson('l-countries');
    const dialogue = {
      lines: [
        { speaker: 'a' as const, item: 's-ni-shi-meiguo-ren-ma' },
        { speaker: 'b' as const, item: 's-wo-shi-xibanya-ren', gap: { wrong: ['s-ta-ye-shi-zhongguo-ren', 'xiexie'] as [string, string] } },
      ],
    };
    for (const seed of [1, 7, 42]) {
      const opts = (s: number) => ({ speaking: true, writing: true, rng: seeded(s) });
      const without = buildLesson({ ...lesson, dialogues: undefined }, opts(seed));
      const withOne = buildLesson({ ...lesson, dialogues: [dialogue] }, opts(seed));
      expect(without.some((s) => s.kind === 'dialogue')).toBe(false);
      expect(shape(withOne.filter((s) => s.kind !== 'dialogue'))).toEqual(shape(without));
      const step = withOne.find((s) => s.kind === 'dialogue');
      expect(step?.kind === 'dialogue' && step.item.id).toBe('s-wo-shi-xibanya-ren');
      expect(step?.kind === 'dialogue' && step.gap).toBe(1);
    }
  });

  it('keeps dialogues out of reviews and unit tests', () => {
    const cards = items.map((i) => newCard(i.id, 0));
    for (let seed = 0; seed < 5; seed++) {
      const review = buildReview(cards, items, { speaking: true, writing: true, rng: seeded(seed) });
      expect(review.some((s) => s.kind === 'dialogue')).toBe(false);
    }
    for (const unit of units.filter((u) => !u.comingSoon && u.lessons.length > 0)) {
      const test = buildUnitTest(unit, { speaking: true, writing: true, rng: seeded(9) });
      expect(test.some((s) => s.kind === 'dialogue')).toBe(false);
    }
  });

  it('builds a review from due cards', () => {
    const learned = items.slice(0, 20);
    const cards = learned.map((i) => newCard(i.id, 0));
    const steps = buildReview(cards, learned, { speaking: true, writing: true, rng: seeded(5) });
    expect(steps.length).toBe(12);
    expect(steps.every(isGraded)).toBe(true);
    // Nothing is asked from memory before its first successful review.
    expect(steps.some((s) => s.kind === 'speak' && s.recall)).toBe(false);
  });

  it('asks for known words and sentences aloud from memory', () => {
    const learned = items.slice(0, 40);
    const cards = learned.map((i) => ({ ...newCard(i.id, 0), reps: 3 }));
    const say = (offset: number) => buildReview(cards.slice(offset), learned, { speaking: true, writing: true, rng: seeded(5) }).filter((s) => s.kind === 'speak');
    expect(say(0).length + say(12).length).toBeGreaterThan(0);
    expect([...say(0), ...say(12)].every((s) => s.kind === 'speak' && s.recall)).toBe(true);
    expect(buildReview(cards, learned, { speaking: false, writing: true, rng: seeded(5) }).some((s) => s.kind === 'speak')).toBe(false);
  });

  it('keeps the reviews of a learner who cannot speak now, in writing', () => {
    const [word] = items;
    const recall: Step = { key: 'a', kind: 'speak', item: word, recall: true };
    const aloud: Step = { key: 'b', kind: 'speak', item: word, recall: false };
    const talk = buildLesson(lessons.find((l) => l.rolePlay)!, { speaking: true, writing: true, rng: seeded(1) }).find((s) => s.kind === 'roleplay')!;
    const out = silenced([recall, aloud, talk], items);
    expect(out.map((s) => s.kind)).toEqual(['choose']);
    expect(out[0].kind === 'choose' && out[0].item).toBe(word);
  });

  it('ends a unit with its role-play, only when speaking is on', () => {
    for (const lesson of lessons.filter((l) => l.rolePlay)) {
      const on = buildLesson(lesson, { speaking: true, writing: true, rng: seeded(2) });
      expect(on[on.length - 1].kind).toBe('roleplay');
      expect(buildLesson(lesson, { speaking: false, writing: true, rng: seeded(2) }).some((s) => s.kind === 'roleplay')).toBe(false);
    }
  });
});

describe('spoken word order', () => {
  it('takes a time word before or after the subject', () => {
    const item = getItem('s-mingtian-women-qu-chi-fan');
    expect(equivalents(item).some((h) => matchesSpeech(h, ['我们明天去吃饭']))).toBe(true);
    expect(equivalents(item).some((h) => matchesSpeech(h, ['去吃饭我们明天']))).toBe(false);
    expect(equivalents(getItem('s-wo-yao-zhege'))).toHaveLength(1);
  });
});

describe('essentials sessions', () => {
  const entries = essentialEntries();
  const batches: string[][] = [];
  for (let i = 0; i < entries.length; i += LEARN_BATCH) batches.push(entries.slice(i, i + LEARN_BATCH).map((e) => e.word.id));
  const courseCards = Object.fromEntries(items.map((i) => [i.id, newCard(i.id, 0)]));

  it.each(batches.map((b) => [b.join(' '), b] as const))('%s: taught before practised, with fair options', (_name, words) => {
    for (const [cards, seed] of [
      [{}, 1],
      [{}, 42],
      [courseCards, 7],
    ] as const) {
      const steps = buildEssentials(words, cards, { speaking: true, writing: true, rng: seeded(seed) });
      expect(new Set(steps.map((s) => s.key)).size).toBe(steps.length);
      expect(steps.every((s) => ['teach', 'choose', 'build', 'match'].includes(s.kind))).toBe(true);

      // Nothing new is asked before it is taught; known sentences are not taught again.
      const taught = new Set<string>();
      for (const step of steps) {
        if (step.kind === 'teach') {
          if (step.item.kind === 'sentence') expect(cards[step.item.id as keyof typeof cards], `${step.item.id} taught again`).toBeUndefined();
          taught.add(step.item.id);
        }
        const asked = step.kind === 'match' ? step.items : isGraded(step) && 'item' in step ? [step.item] : [];
        for (const item of asked) {
          if (!(item.id in cards)) expect(taught.has(item.id), `${item.id} practised before taught`).toBe(true);
        }
      }
      for (const id of words) expect(taught.has(id), `${id} taught`).toBe(true);

      const graded = steps.filter(isGraded);
      expect(graded.length).toBeLessThanOrEqual(14);
      expect(graded.length).toBeGreaterThanOrEqual(words.length);
      const examples = new Set(entries.filter((e) => words.includes(e.word.id)).map((e) => e.example.id));
      expect(new Set(steps.flatMap((s) => (s.kind === 'build' ? [s.item.id] : [])))).toEqual(examples);

      for (const step of steps) {
        if (step.kind === 'choose') {
          const { item, options, mode } = step;
          expect(words).toContain(item.id);
          expect(options.length).toBe(4);
          expect(options.filter((o) => o.id === item.id).length).toBe(1);
          expect(options.every((o) => o.kind === 'word')).toBe(true);
          // Never another item with the same hanzi, never one with the same meaning.
          expect(new Set(options.map((o) => o.hanzi)).size).toBe(options.length);
          expect(new Set(options.map((o) => o.meaning.es)).size).toBe(options.length);
          expect(new Set(options.map((o) => o.meaning.en)).size).toBe(options.length);
          if (mode === 'listen' || mode === 'listen-hanzi') {
            expect(new Set(options.map((o) => o.pinyin.toLowerCase())).size).toBe(options.length);
          }
        }
        if (step.kind === 'build') {
          for (const token of step.item.tokens!) expect(step.tiles).toContain(token);
          expect(step.tiles.length).toBeGreaterThan(step.item.tokens!.length);
        }
        if (step.kind === 'match') {
          expect(step.items.length).toBeGreaterThanOrEqual(4);
          expect(new Set(step.items.map((i) => i.meaning.es)).size).toBe(step.items.length);
        }
      }
      // The three choose modes all appear in a full batch.
      if (words.length === LEARN_BATCH) {
        const modes = new Set(steps.flatMap((s) => (s.kind === 'choose' ? [s.mode] : [])));
        for (const mode of ['read', 'recall', 'listen'] as const) expect(modes.has(mode), mode).toBe(true);
      }
    }
  });

  it('skips the sentence teach when the sentence is already known', () => {
    const { word, example } = entries[0];
    const teaches = (cards: Record<string, ReturnType<typeof newCard>>) =>
      buildEssentials([word.id], cards, { speaking: false, writing: false, rng: seeded(3) })
        .filter((s) => s.kind === 'teach')
        .map((s) => s.kind === 'teach' && s.item.id);
    expect(teaches({})).toEqual([word.id, example.id]);
    expect(teaches({ [example.id]: newCard(example.id, 0) })).toEqual([word.id]);
  });
});

describe('speech matching', () => {
  it('accepts exact text, punctuation differences and homophones', () => {
    expect(matchesSpeech('你好吗？', ['你好吗'])).toBe(true);
    expect(matchesSpeech('她是我妈妈。', ['他是我妈妈'])).toBe(true);
    expect(matchesSpeech('谢谢', ['再见', '谢谢'])).toBe(true);
  });

  it('rejects something else', () => {
    expect(matchesSpeech('谢谢', ['你好'])).toBe(false);
    expect(matchesSpeech('我是西班牙人。', ['我是中国人'])).toBe(false);
  });

  it('understands digits', () => {
    expect([0, 7, 10, 11, 20, 35, 99].map(numberToHanzi)).toEqual(['零', '七', '十', '十一', '二十', '三十五', '九十九']);
    expect(matchesSpeech('三十五', ['35'])).toBe(true);
    expect(matchesSpeech('八', ['8'])).toBe(true);
  });
});

describe('interface strings', () => {
  it('exist in both languages with the same placeholders', () => {
    for (const [key, text] of Object.entries(strings)) {
      expect(text.es.trim().length, key).toBeGreaterThan(0);
      expect(text.en.trim().length, key).toBeGreaterThan(0);
      const holes = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join();
      expect(holes(text.es), key).toBe(holes(text.en));
    }
  });
});

describe('reading lines', () => {
  it('take pinyin from taught items and apply the 不 tone change', () => {
    const tokens = resolveLine({ tokens: ['我', '不', '是', '美国', '人', '。'], translation: { es: '', en: '' } });
    expect(tokens.map((t) => t.pinyin)).toEqual(['wǒ', 'bú', 'shì', 'Měi guó', 'rén', null]);
    expect(tokens[5].item).toBeNull();
  });

  it('keeps 不 as bù before other tones', () => {
    const tokens = resolveLine({ tokens: ['不', '喝', '茶'], translation: { es: '', en: '' } });
    expect(tokens[0].pinyin).toBe('bù');
  });

  it('resolves numbers to their items and joins text for speech', () => {
    const line = { tokens: ['那个', '九十九', '。'], translation: { es: '', en: '' } };
    expect(resolveLine(line)[1].item?.id).toBe('s-99');
    expect(lineText(line)).toBe('那个九十九。');
  });

  it('gives sentence tokens the tones they take in that sentence', () => {
    const spoken = sentenceTokenPinyin(getItem('s-lai-yi-wan-miantiao'));
    expect(spoken.get('一')).toBe('yì');
    expect(spoken.get('面条')).toBe('miàn tiáo');
  });
});

describe('typed pinyin', () => {
  it('accepts answers with or without tones, spaces and capitals', () => {
    expect(checkPinyin('nihao', 'nǐ hǎo')).toBe('toneless');
    expect(checkPinyin('Ni Hao', 'nǐ hǎo')).toBe('toneless');
    expect(checkPinyin('ni3 hao3', 'nǐ hǎo')).toBe('exact');
    expect(checkPinyin('nǐhǎo', 'nǐ hǎo')).toBe('exact');
    expect(checkPinyin('xie4xie', 'xiè xie')).toBe('exact');
    expect(checkPinyin('xie4 xie5', 'xiè xie')).toBe('exact');
    expect(checkPinyin('lv4', 'lǜ')).toBe('exact');
  });

  it('rejects wrong sounds and wrong typed tones', () => {
    expect(checkPinyin('ni hau', 'nǐ hǎo')).toBe('wrong');
    expect(checkPinyin('', 'nǐ hǎo')).toBe('wrong');
    expect(checkPinyin('ni2 hao3', 'nǐ hǎo')).toBe('tones-wrong');
  });
});

describe('unit test', () => {
  it('asks about the unit words without pinyin help, plus sentence building', () => {
    const unit = getUnit('u2');
    const steps = buildUnitTest(unit, { speaking: true, writing: true, rng: () => 0.42 });
    const unitItems = new Set(unit.lessons.flatMap((id) => lessons.find((l) => l.id === id)!.items));
    const chooses = steps.filter((s) => s.kind === 'choose');
    expect(chooses.length).toBeLessThanOrEqual(UNIT_TEST_WORDS);
    expect(chooses.length).toBeGreaterThanOrEqual(6);
    for (const s of chooses) {
      expect(unitItems.has(s.item.id)).toBe(true);
      expect(s.hint).toBe(false);
      expect(s.options.map((o) => o.id)).toContain(s.item.id);
    }
    expect(steps.some((s) => s.kind === 'build')).toBe(true);
    expect(steps.every(isGraded)).toBe(true);
  });
});

describe('erhua', () => {
  it('merges 儿 into the syllable before it, one syllable per character otherwise', () => {
    expect(charSyllables('哪儿', 'nǎr')).toEqual(['nǎr', '']);
    expect(charSyllables('厕所在哪儿？', 'cè suǒ zài nǎr')).toEqual(['cè', 'suǒ', 'zài', 'nǎr', '']);
    expect(charSyllables('儿子', 'ér zi')).toEqual(['ér', 'zi']);
    expect(charSyllables('女儿', 'nǚ ér')).toEqual(['nǚ', 'ér']);
  });

  it('checks that pinyin fits its characters', () => {
    expect(pinyinFits('一会儿', 'yí huìr')).toBe(true);
    expect(pinyinFits('儿子', 'ér zi')).toBe(true);
    expect(pinyinFits('哪儿', 'nǎ')).toBe(false);
    expect(pinyinFits('你好', 'nǐ hǎo ma')).toBe(false);
  });

  it('gives the bare syllable without its r', () => {
    expect(withoutErhua('nǎr')).toBe('nǎ');
    expect(withoutErhua('èr')).toBe('èr');
    expect(toneOf('zhèr')).toBe(4);
  });

  it('slices erhua tokens out of a sentence and hears 哪儿 as 哪儿', () => {
    const sentence = items.find((i) => i.kind === 'sentence' && i.tokens?.includes('哪儿'))!;
    expect(sentenceTokenPinyin(sentence).get('哪儿')).toBe('nǎr');
    expect(matchesSpeech(sentence.hanzi, [sentence.hanzi.replace(/[。？！，]/g, '')])).toBe(true);
  });
});
