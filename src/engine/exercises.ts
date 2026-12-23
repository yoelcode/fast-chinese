/**
 * Turns lesson data into a playable sequence of steps.
 * Authors only list items; this file decides how they are taught and drilled:
 * teach in pairs → immediate recall → mixed practice (interleaving) →
 * sentence building → writing → a dialogue → speaking.
 */
import { essentialItems, getItem, getLesson, hanziChars, items, itemsUpTo, lessonItems, type Item, type Lesson, type Tip, type Unit } from '../content';
import type { Dialogue, L10n } from '../content/types';
import { exampleFor, isBareParticle } from './essentials';
import { charSyllables, syllables, toneOf, withoutErhua } from './pinyin';
import type { Card } from './srs';

/**
 * read          hanzi + pinyin → pick the meaning
 * recall        meaning → pick the hanzi
 * listen        audio only → pick the meaning
 * listen-hanzi  audio only → pick the hanzi
 */
export type ChooseMode = 'read' | 'recall' | 'listen' | 'listen-hanzi';

/** A dialogue turn with its item resolved. */
export interface DialogueTurn {
  speaker: 'a' | 'b';
  item: Item;
}

export type Step = { key: string } & (
  | { kind: 'tip'; tip: Tip }
  | { kind: 'teach'; item: Item }
  /** `hint`: show pinyin next to the characters (support that fades as the word matures). */
  | { kind: 'choose'; item: Item; mode: ChooseMode; options: Item[]; hint: boolean }
  | { kind: 'tone'; item: Item }
  | { kind: 'build'; item: Item; tiles: string[] }
  | { kind: 'write'; item: Item; char: string; pinyin: string }
  /**
   * Say it aloud. `recall`: only the meaning is shown and the learner says the
   * Chinese from memory; otherwise they read it and copy the melody.
   */
  | { kind: 'speak'; item: Item; recall: boolean }
  /** Type the pinyin of a word you see and hear. */
  | { kind: 'type'; item: Item }
  | { kind: 'match'; items: Item[] }
  /** A whole conversation: the learner says the lines of `you` from their meaning. */
  | { kind: 'roleplay'; scene: L10n; you: 'a' | 'b'; lines: DialogueTurn[] }
  /**
   * Lines play one by one; at `gap` the learner picks the reply among `options`.
   * `item` is the right reply, so the review scheduler and feedback treat it like any answer.
   */
  | { kind: 'dialogue'; item: Item; lines: DialogueTurn[]; gap: number; options: Item[]; hint: boolean }
);

export type StepKind = Step['kind'];

/** Steps that are answered right or wrong (and re-queued when wrong). */
export function isGraded(step: Step): boolean {
  return step.kind !== 'tip' && step.kind !== 'teach' && step.kind !== 'roleplay';
}

export interface BuildOptions {
  speaking: boolean;
  writing: boolean;
  rng?: () => number;
}

type Rng = () => number;

export function shuffle<T>(list: readonly T[], rng: Rng = Math.random): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

let counter = 0;
const key = (prefix: string) => `${prefix}-${++counter}`;

function isListenMode(mode: ChooseMode): boolean {
  return mode === 'listen' || mode === 'listen-hanzi';
}

/**
 * The mode to ask `item` in. A bare particle (吗, 了) is never a listening
 * target, since voices misread it alone: it is read or recalled instead.
 */
export function modeFor(item: Item, mode: ChooseMode): ChooseMode {
  if (!isListenMode(mode) || !isBareParticle(item)) return mode;
  return mode === 'listen' ? 'read' : 'recall';
}

/** True when `other` would be an unfair wrong option for `target`. */
function clashes(target: Item, other: Item): boolean {
  if (other.id === target.id || other.hanzi === target.hanzi) return true;
  if (other.meaning.es === target.meaning.es || other.meaning.en === target.meaning.en) return true;
  // Homophones never sit side by side: 他 / 她 cannot be told apart by ear, and
  // variant spellings of one word (呆 / 待, both dāi "to stay") would both be right.
  if (other.pinyin.toLowerCase() === target.pinyin.toLowerCase()) return true;
  return false;
}

/**
 * Picks wrong options. Items from the same lesson come first (they are the
 * most confusable, which is what makes recall effortful), then earlier ones.
 * The same rules hold in every mode, so `_mode` is kept only for the callers.
 */
export function pickOptions(target: Item, near: Item[], far: Item[], _mode: ChooseMode, rng: Rng, count = 3): Item[] {
  const chosen: Item[] = [];
  const take = (candidates: Item[], sameKind: boolean) => {
    for (const c of shuffle(candidates, rng)) {
      if (chosen.length >= count) return;
      if (sameKind && c.kind !== target.kind) continue;
      if (clashes(target, c)) continue;
      if (chosen.some((x) => x.id === c.id || clashes(x, c))) continue;
      chosen.push(c);
    }
  };
  take(near, true);
  take(far, true);
  take(near, false);
  take(far, false);
  return shuffle([target, ...chosen], rng);
}

function isSingleToned(item: Item): boolean {
  const s = syllables(item.pinyin);
  return item.kind === 'word' && s.length === 1 && toneOf(s[0]) !== 5;
}

function buildTiles(item: Item, pool: Item[], rng: Rng): string[] {
  const tokens = item.tokens ?? [];
  const vocabulary = new Set<string>();
  const readings = new Map<string, string>();
  for (const p of pool) {
    if (p.kind === 'word') {
      vocabulary.add(p.hanzi);
      if (!readings.has(p.hanzi)) readings.set(p.hanzi, p.pinyin.toLowerCase());
    }
    for (const t of p.tokens ?? []) vocabulary.add(t);
  }
  // A spare tile that sounds like a token could be a right answer too (呆 / 待, both dāi).
  const tokenReadings = new Set(tokens.map((t) => readings.get(t)).filter((r) => r !== undefined));
  const extras = shuffle(
    [...vocabulary].filter((w) => !tokens.includes(w) && w.length <= 3 && !tokenReadings.has(readings.get(w) ?? '')),
    rng,
  ).slice(0, tokens.length <= 2 ? 2 : 3);
  return shuffle([...tokens, ...extras], rng);
}

function writeStep(char: string, pool: Item[]): Step | null {
  // Find the item (and syllable) the character belongs to, shortest item first.
  // An erhua 儿 (哪儿 nǎr) has no syllable of its own, so such an item cannot own it.
  const syllableOf = (i: Item) => charSyllables(i.hanzi, i.pinyin)[hanziChars(i.hanzi).indexOf(char)] ?? '';
  const owners = pool
    .filter((i) => hanziChars(i.hanzi).includes(char) && syllableOf(i) !== '')
    .sort((a, b) => a.hanzi.length - b.hanzi.length);
  const owner = owners[0];
  if (!owner) return null;
  return { key: key('write'), kind: 'write', item: owner, char, pinyin: withoutErhua(syllableOf(owner)) };
}

/** Alternates the elements of several lists so exercise types are mixed. */
function interleave<T>(...lists: T[][]): T[] {
  const out: T[] = [];
  const max = Math.max(0, ...lists.map((l) => l.length));
  for (let i = 0; i < max; i++) {
    for (const l of lists) if (i < l.length) out.push(l[i]);
  }
  return out;
}

const PRACTICE_MODES: ChooseMode[] = ['recall', 'listen', 'read', 'listen-hanzi'];

export function buildLesson(lesson: Lesson, opts: BuildOptions): Step[] {
  const rng = opts.rng ?? Math.random;
  const own = lessonItems(lesson);
  const pool = itemsUpTo(lesson.id);
  const earlier = pool.filter((p) => !own.includes(p));
  const words = own.filter((i) => i.kind === 'word');
  const sentences = own.filter((i) => i.kind === 'sentence');
  const steps: Step[] = [];

  for (const tip of lesson.tips) steps.push({ key: key('tip'), kind: 'tip', tip });

  // 1 · Teach two words, then immediately ask for one of them.
  for (let i = 0; i < words.length; i += 2) {
    const pair = words.slice(i, i + 2);
    for (const item of pair) steps.push({ key: key('teach'), kind: 'teach', item });
    const target = pair[0];
    const mode = modeFor(target, (i / 2) % 2 === 0 ? 'read' : 'listen');
    steps.push({
      key: key('choose'),
      kind: 'choose',
      item: target,
      mode,
      hint: true,
      options: pickOptions(target, words, earlier, mode, rng),
    });
  }

  // 2 · Mixed practice: every word once, in a rotating mode, plus tone drills.
  const drills: Step[] = shuffle(words, rng).map((item, i) => {
    const mode = modeFor(item, PRACTICE_MODES[i % PRACTICE_MODES.length]);
    // Reading practice hides the pinyin so the eye learns the character itself.
    return { key: key('choose'), kind: 'choose', item, mode, hint: mode !== 'read', options: pickOptions(item, words, earlier, mode, rng) };
  });

  const tones: Step[] = [];
  const toneCandidates = shuffle(words.filter(isSingleToned), rng);
  if (toneCandidates.length > 0) {
    for (let i = 0; i < (lesson.toneDrills ?? 0); i++) {
      tones.push({ key: key('tone'), kind: 'tone', item: toneCandidates[i % toneCandidates.length] });
    }
  }

  const practice = interleave(drills, tones);
  if (words.length >= 4) {
    const matchItems = shuffle(words, rng).slice(0, 5);
    practice.splice(Math.ceil(practice.length / 2), 0, { key: key('match'), kind: 'match', items: matchItems });
  }
  steps.push(...practice);

  // 3 · Produce: build sentences, write characters.
  const builds: Step[] = sentences.map((item) => ({
    key: key('build'),
    kind: 'build',
    item,
    tiles: buildTiles(item, pool, rng),
  }));
  const writes: Step[] = opts.writing
    ? (lesson.write ?? []).map((ch) => writeStep(ch, pool)).filter((s): s is Step => s !== null)
    : [];
  steps.push(...interleave(builds, writes));
  // The dialogue goes here, but is drawn last so that a lesson without one
  // consumes the same random numbers and comes out exactly as before.
  const dialogueAt = steps.length;

  // Typing the pinyin: active production of the sound, longer words first.
  const typeTargets = shuffle(words, rng)
    .sort((a, b) => syllables(b.pinyin).length - syllables(a.pinyin).length)
    .slice(0, words.length >= 6 ? 2 : 1);
  for (const item of typeTargets) steps.push({ key: key('type'), kind: 'type', item });

  // 4 · Understand a full sentence by ear, then say things aloud.
  if (sentences.length >= 2) {
    const target = sentences[Math.floor(rng() * sentences.length)];
    steps.push({
      key: key('choose'),
      kind: 'choose',
      item: target,
      mode: 'listen',
      hint: true,
      options: pickOptions(target, sentences, earlier, 'listen', rng),
    });
  }
  if (opts.speaking) {
    const speakTargets = [
      ...shuffle(sentences, rng).slice(0, 1),
      ...shuffle(
        words.filter((w) => w.hanzi.length >= 2),
        rng,
      ).slice(0, 1),
      // One syllable on its own: the melody of a single tone, checked by its pitch.
      ...shuffle(words.filter(isSingleToned), rng).slice(0, 1),
    ];
    for (const item of speakTargets) steps.push({ key: key('speak'), kind: 'speak', item, recall: false });
    if (lesson.rolePlay) {
      const { scene, you, lines } = lesson.rolePlay;
      steps.push({ key: key('roleplay'), kind: 'roleplay', scene, you, lines: lines.map((l) => ({ speaker: l.speaker, item: getItem(l.item) })) });
    }
  }

  const dialogues = lesson.dialogues ?? [];
  if (dialogues.length > 0) {
    // At most one per session: several authored dialogues give variety on replays.
    steps.splice(dialogueAt, 0, dialogueStep(dialogues[Math.floor(rng() * dialogues.length)], rng));
  }

  return steps;
}

/**
 * Resolves an authored dialogue. Wrong replies are chosen by the author, not
 * drawn at random: only a person can judge that a reply does not fit the exchange.
 */
export function dialogueStep(dialogue: Dialogue, rng: Rng = Math.random): Step {
  const gap = dialogue.lines.findIndex((l) => l.gap);
  const line = dialogue.lines[gap];
  const item = getItem(line.item);
  return {
    key: key('dialogue'),
    kind: 'dialogue',
    item,
    lines: dialogue.lines.map((l) => ({ speaker: l.speaker, item: getItem(l.item) })),
    gap,
    options: shuffle([item, ...line.gap!.wrong.map(getItem)], rng),
    // Dialogues only appear in lessons, where the reply is new: pinyin stays on.
    hint: true,
  };
}

const ESSENTIAL_MODES: ChooseMode[] = ['recall', 'listen', 'read'];

/**
 * An Essentials session over a few frequent words (item ids, in list order).
 * Each word is taught together with its example sentence: a function word
 * like 了 or 的 only makes sense in use. Then the lesson pattern: teach two,
 * ask one; every word once more in a rotating mode; build each example.
 * Sentences the learner already has a card for are not taught again.
 */
export function buildEssentials(wordIds: string[], cards: Record<string, Card>, opts: BuildOptions): Step[] {
  const rng = opts.rng ?? Math.random;
  const words = wordIds.map(getItem);
  const examples: Item[] = [];
  for (const word of words) {
    const id = exampleFor(word.id);
    if (id && !examples.some((e) => e.id === id)) examples.push(getItem(id));
  }
  // Wrong options come from every word in the course and the Essentials.
  const others = [...items, ...essentialItems].filter((i) => i.kind === 'word' && !words.includes(i));
  const steps: Step[] = [];

  // 1 · Teach two words, each with its sentence, then ask for the first.
  const taught = new Set<string>();
  for (let i = 0; i < words.length; i += 2) {
    const pair = words.slice(i, i + 2);
    for (const word of pair) {
      steps.push({ key: key('teach'), kind: 'teach', item: word });
      const id = exampleFor(word.id);
      if (id && !cards[id] && !taught.has(id)) {
        taught.add(id);
        steps.push({ key: key('teach'), kind: 'teach', item: getItem(id) });
      }
    }
    const target = pair[0];
    const mode = modeFor(target, (i / 2) % 2 === 0 ? 'read' : 'listen');
    steps.push({ key: key('choose'), kind: 'choose', item: target, mode, hint: true, options: pickOptions(target, words, others, mode, rng) });
  }

  // 2 · Every word once more in a rotating mode, interleaved with building the sentences.
  const drills: Step[] = shuffle(words, rng).map((item, i) => {
    const mode = modeFor(item, ESSENTIAL_MODES[i % ESSENTIAL_MODES.length]);
    return { key: key('choose'), kind: 'choose', item, mode, hint: mode !== 'read', options: pickOptions(item, words, others, mode, rng) };
  });
  // Decoy tiles come from words the learner knows, or from any word for a beginner.
  const known = others.filter((i) => cards[i.id]);
  const decoys = [...words, ...examples, ...(known.length >= 6 ? known : others)];
  const builds: Step[] = examples
    .filter((e) => e.tokens)
    .map((item) => ({ key: key('build'), kind: 'build', item, tiles: buildTiles(item, decoys, rng) }));
  const practice = interleave(drills, builds);

  // Matching needs every meaning to point at one word only.
  const distinct = (lang: 'es' | 'en') => new Set(words.map((w) => w.meaning[lang])).size === words.length;
  if (words.length >= 4 && distinct('es') && distinct('en')) {
    practice.splice(Math.ceil(practice.length / 2), 0, { key: key('match'), kind: 'match', items: shuffle(words, rng).slice(0, 5) });
  }
  steps.push(...practice);
  return steps;
}

export const REVIEW_SIZE = 12;

/** A review session over due cards. Weak cards come first. */
export function buildReview(cards: Card[], learned: Item[], opts: BuildOptions): Step[] {
  const rng = opts.rng ?? Math.random;
  const steps: Step[] = [];
  const due = cards.slice(0, REVIEW_SIZE);

  due.forEach((card, i) => {
    let item: Item;
    try {
      item = getItem(card.id);
    } catch {
      return; // card for an item that no longer exists
    }
    const near = learned.filter((l) => l.kind === item.kind);
    if (item.kind === 'sentence') {
      if (i % 2 === 0 && item.tokens) {
        steps.push({ key: key('build'), kind: 'build', item, tiles: buildTiles(item, learned, rng) });
      } else if (opts.speaking && (i % 3 === 0 || card.reps >= 2)) {
        steps.push({ key: key('speak'), kind: 'speak', item, recall: card.reps >= 2 });
      } else {
        steps.push({ key: key('choose'), kind: 'choose', item, mode: 'listen', hint: false, options: pickOptions(item, near, learned, 'listen', rng) });
      }
      return;
    }
    if (isSingleToned(item) && i % 4 === 3) {
      steps.push({ key: key('tone'), kind: 'tone', item });
      return;
    }
    // Mature words are sometimes typed from memory: the hardest, most useful recall.
    if (card.reps >= 2 && i % 5 === 2) {
      steps.push({ key: key('type'), kind: 'type', item });
      return;
    }
    // …or said from memory: what a conversation asks for.
    if (opts.speaking && card.reps >= 2 && i % 5 === 4 && !isBareParticle(item)) {
      steps.push({ key: key('speak'), kind: 'speak', item, recall: true });
      return;
    }
    // Young cards get recognition, mature cards get the harder recall.
    const mode = modeFor(item, card.reps <= 1 ? (i % 2 === 0 ? 'read' : 'listen') : i % 2 === 0 ? 'recall' : 'listen-hanzi');
    steps.push({ key: key('choose'), kind: 'choose', item, mode, hint: card.reps <= 1, options: pickOptions(item, near, learned, mode, rng) });
  });

  return steps;
}

/**
 * The rest of a session for a learner who cannot speak right now. Words to say
 * from memory are asked in writing instead, so their review is not lost.
 */
export function silenced(steps: Step[], pool: Item[], rng: Rng = Math.random): Step[] {
  return steps.flatMap((step): Step[] => {
    if (step.kind === 'roleplay') return [];
    if (step.kind !== 'speak') return [step];
    if (!step.recall) return [];
    const { item } = step;
    return [{ key: step.key, kind: 'choose', item, mode: 'recall', hint: false, options: pickOptions(item, pool, items, 'recall', rng) }];
  });
}

export const UNIT_TEST_WORDS = 10;
/** Share of first-try answers needed to pass a unit test and skip its lessons. */
export const UNIT_TEST_PASS = 0.8;

/**
 * "I already know this": a short test over a unit, for learners who are not
 * beginners. Recall-heavy and without pinyin support, plus sentence building.
 */
export function buildUnitTest(unit: Unit, opts: BuildOptions): Step[] {
  const rng = opts.rng ?? Math.random;
  const own = unit.lessons.flatMap((id) => lessonItems(getLesson(id)));
  const last = unit.lessons[unit.lessons.length - 1];
  const earlier = itemsUpTo(last).filter((i) => !own.includes(i));
  const words = own.filter((i) => i.kind === 'word');
  const modes: ChooseMode[] = ['recall', 'listen', 'read', 'listen-hanzi'];
  const steps: Step[] = shuffle(words, rng)
    .slice(0, UNIT_TEST_WORDS)
    .map((item, i) => {
      const mode = modeFor(item, modes[i % modes.length]);
      return { key: key('choose'), kind: 'choose', item, mode, hint: false, options: pickOptions(item, words, earlier, mode, rng) };
    });
  const pool = itemsUpTo(last);
  for (const item of shuffle(own.filter((i) => i.kind === 'sentence' && i.tokens), rng).slice(0, 2)) {
    steps.splice(Math.floor(rng() * (steps.length + 1)), 0, { key: key('build'), kind: 'build', item, tiles: buildTiles(item, pool, rng) });
  }
  return steps;
}
