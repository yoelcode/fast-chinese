/**
 * Learner progress. One plain object persisted to localStorage; no server.
 * Cloud sync can later replace `load`/`save` without touching the screens.
 */
import { useSyncExternalStore } from 'react';
import { getLesson, lessonItems, lessonOrder, type Lang } from '../content';
import { newCard, review, type Card } from '../engine/srs';

export interface Settings {
  lang: Lang;
  speaking: boolean;
  writing: boolean;
  sound: boolean;
  slowAudio: boolean;
  /** XP per day. */
  dailyGoal: number;
  /** Testing aid: open every lesson and history card. */
  unlockAll: boolean;
  /** Said at onboarding that they already know some Chinese: point them to unit tests. */
  knowsSome: boolean;
}

export interface LessonProgress {
  stars: number;
  times: number;
  lastAt: number;
}

export interface State {
  version: 1;
  onboarded: boolean;
  settings: Settings;
  xp: number;
  lessons: Record<string, LessonProgress>;
  /** Graded readings finished, keyed by Reading.id. Same shape as lessons. */
  readings: Record<string, LessonProgress>;
  cards: Record<string, Card>;
  history: string[];
  streak: { count: number; best: number; lastDay: string | null };
  today: { day: string; xp: number };
}

const KEY = 'fast-chinese.progress.v1';

export function dayKey(ts: number = Date.now()): string {
  const d = new Date(ts);
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function detectLang(): Lang {
  if (typeof navigator === 'undefined') return 'es';
  return navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'es';
}

export function initialState(): State {
  return {
    version: 1,
    onboarded: false,
    settings: {
      lang: detectLang(),
      speaking: true,
      writing: true,
      sound: true,
      slowAudio: false,
      dailyGoal: 30,
      unlockAll: false,
      knowsSome: false,
    },
    xp: 0,
    lessons: {},
    readings: {},
    cards: {},
    history: [],
    streak: { count: 0, best: 0, lastDay: null },
    today: { day: dayKey(), xp: 0 },
  };
}

function load(): State {
  const base = initialState();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return base;
    const saved = JSON.parse(raw) as Partial<State>;
    if (saved.version !== 1) return base;
    return { ...base, ...saved, settings: { ...base.settings, ...saved.settings } };
  } catch {
    return base;
  }
}

let state: State = typeof localStorage !== 'undefined' ? load() : initialState();
const listeners = new Set<() => void>();

function set(next: State): void {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage full or blocked: keep working in memory */
  }
  listeners.forEach((l) => l());
}

export function getState(): State {
  return state;
}

export function useStore(): State {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => state,
  );
}

// ── Derived values ──────────────────────────────────────────

/** Streak as it should be displayed today (0 if a day was missed). */
export function currentStreak(s: State, now: number = Date.now()): number {
  const last = s.streak.lastDay;
  if (!last) return 0;
  if (last === dayKey(now) || last === dayKey(now - 86_400_000)) return s.streak.count;
  return 0;
}

export function todayXp(s: State, now: number = Date.now()): number {
  return s.today.day === dayKey(now) ? s.today.xp : 0;
}

export function isLessonUnlocked(s: State, lessonId: string): boolean {
  if (s.settings.unlockAll) return true;
  const idx = lessonOrder.indexOf(lessonId);
  if (idx <= 0) return true;
  return !!s.lessons[lessonOrder[idx - 1]];
}

/** A reading opens once the lesson it follows has been completed. */
export function isReadingUnlocked(s: State, afterLessonId: string): boolean {
  return s.settings.unlockAll || !!s.lessons[afterLessonId];
}

/** The next lesson the learner should take, or null when all are done. */
export function nextLessonId(s: State): string | null {
  return lessonOrder.find((id) => !s.lessons[id]) ?? null;
}

export function levelOf(xp: number): { level: number; into: number; span: number } {
  const span = 100;
  return { level: Math.floor(xp / span) + 1, into: xp % span, span };
}

export function starsFor(accuracy: number): number {
  if (accuracy >= 0.9) return 3;
  if (accuracy >= 0.7) return 2;
  return 1;
}

// ── Actions ─────────────────────────────────────────────────

function withXp(s: State, xp: number, now: number): State {
  const today = dayKey(now);
  const yesterday = dayKey(now - 86_400_000);
  let { count, best } = s.streak;
  if (s.streak.lastDay !== today) {
    count = s.streak.lastDay === yesterday ? count + 1 : 1;
    best = Math.max(best, count);
  }
  return {
    ...s,
    xp: s.xp + xp,
    today: { day: today, xp: (s.today.day === today ? s.today.xp : 0) + xp },
    streak: { count, best, lastDay: today },
  };
}

export interface LessonOutcome {
  xp: number;
  stars: number;
  firstTime: boolean;
  newWords: number;
  unlockedHistory: string | null;
  streak: number;
  streakGrew: boolean;
  goalReached: boolean;
}

export function completeLesson(lessonId: string, accuracy: number, now: number = Date.now()): LessonOutcome {
  const lesson = getLesson(lessonId);
  const prev = state.lessons[lessonId];
  const firstTime = !prev;
  const stars = starsFor(accuracy);
  const xp = firstTime ? 10 + stars * 5 : 5 + stars * 2;
  const streakBefore = currentStreak(state, now);
  const goalBefore = todayXp(state, now) >= state.settings.dailyGoal;

  const cards = { ...state.cards };
  let newWords = 0;
  for (const item of lessonItems(lesson)) {
    if (!cards[item.id]) {
      cards[item.id] = newCard(item.id, now);
      newWords++;
    }
  }

  const unlockedHistory = !state.history.includes(lesson.unlocks) ? lesson.unlocks : null;

  let next: State = {
    ...state,
    cards,
    lessons: {
      ...state.lessons,
      [lessonId]: { stars: Math.max(stars, prev?.stars ?? 0), times: (prev?.times ?? 0) + 1, lastAt: now },
    },
    history: unlockedHistory ? [...state.history, unlockedHistory] : state.history,
  };
  next = withXp(next, xp, now);
  set(next);

  const streak = currentStreak(next, now);
  return {
    xp,
    stars,
    firstTime,
    newWords,
    unlockedHistory,
    streak,
    streakGrew: streak > streakBefore,
    goalReached: !goalBefore && todayXp(next, now) >= next.settings.dailyGoal,
  };
}

export interface ReviewOutcome {
  xp: number;
  reviewed: number;
  remembered: number;
  streak: number;
  streakGrew: boolean;
  goalReached: boolean;
}

export function completeReview(results: { id: string; correct: boolean }[], now: number = Date.now()): ReviewOutcome {
  const cards = { ...state.cards };
  let remembered = 0;
  for (const r of results) {
    const card = cards[r.id];
    if (!card) continue;
    cards[r.id] = review(card, r.correct, now);
    if (r.correct) remembered++;
  }
  const xp = results.length === 0 ? 0 : 5 + remembered;
  const streakBefore = currentStreak(state, now);
  const goalBefore = todayXp(state, now) >= state.settings.dailyGoal;
  const next = withXp({ ...state, cards }, xp, now);
  set(next);
  const streak = currentStreak(next, now);
  return {
    xp,
    reviewed: results.length,
    remembered,
    streak,
    streakGrew: streak > streakBefore,
    goalReached: !goalBefore && todayXp(next, now) >= next.settings.dailyGoal,
  };
}

export interface EssentialsOutcome {
  xp: number;
  stars: number;
  /** At least one of the words was new to the learner. */
  firstTime: boolean;
  newWords: number;
  streak: number;
  streakGrew: boolean;
  goalReached: boolean;
}

/**
 * Result of an Essentials session. Words and example sentences without a card
 * get one and join the normal review; existing cards are never reset.
 */
export function completeEssentials(wordIds: string[], exampleIds: string[], accuracy: number, now: number = Date.now()): EssentialsOutcome {
  const cards = { ...state.cards };
  let newWords = 0;
  for (const id of wordIds) {
    if (cards[id]) continue;
    cards[id] = newCard(id, now);
    newWords++;
  }
  for (const id of exampleIds) cards[id] ??= newCard(id, now);
  const firstTime = newWords > 0;
  const stars = starsFor(accuracy);
  const xp = firstTime ? 10 + stars * 5 : 5 + stars * 2;
  const streakBefore = currentStreak(state, now);
  const goalBefore = todayXp(state, now) >= state.settings.dailyGoal;
  const next = withXp({ ...state, cards }, xp, now);
  set(next);
  const streak = currentStreak(next, now);
  return {
    xp,
    stars,
    firstTime,
    newWords,
    streak,
    streakGrew: streak > streakBefore,
    goalReached: !goalBefore && todayXp(next, now) >= next.settings.dailyGoal,
  };
}

export interface ReadingOutcome {
  xp: number;
  stars: number;
  firstTime: boolean;
  correct: number;
  questions: number;
  streak: number;
  streakGrew: boolean;
  goalReached: boolean;
}

export function completeReading(readingId: string, correct: number, questions: number, now: number = Date.now()): ReadingOutcome {
  const prev = state.readings[readingId];
  const firstTime = !prev;
  const stars = starsFor(questions === 0 ? 1 : correct / questions);
  const xp = firstTime ? 10 + stars * 2 : 3 + stars;
  const streakBefore = currentStreak(state, now);
  const goalBefore = todayXp(state, now) >= state.settings.dailyGoal;
  const next = withXp(
    {
      ...state,
      readings: {
        ...state.readings,
        [readingId]: { stars: Math.max(stars, prev?.stars ?? 0), times: (prev?.times ?? 0) + 1, lastAt: now },
      },
    },
    xp,
    now,
  );
  set(next);
  const streak = currentStreak(next, now);
  return {
    xp,
    stars,
    firstTime,
    correct,
    questions,
    streak,
    streakGrew: streak > streakBefore,
    goalReached: !goalBefore && todayXp(next, now) >= next.settings.dailyGoal,
  };
}

/** XP for free practice (tone trainer). Counts for the streak and the daily goal. */
export function awardPracticeXp(xp: number, now: number = Date.now()): void {
  if (xp <= 0) return;
  set(withXp(state, xp, now));
}

export interface UnitTestOutcome {
  passed: boolean;
  xp: number;
  /** Lessons marked as done by passing. */
  skipped: number;
  unlockedHistory: string[];
  streak: number;
  streakGrew: boolean;
  goalReached: boolean;
}

/**
 * Result of a unit test. Passing marks the unit's unfinished lessons as done
 * (two stars), schedules their words for review and unlocks their history cards.
 */
export function completeUnitTest(lessonIds: string[], accuracy: number, passMark: number, now: number = Date.now()): UnitTestOutcome {
  const passed = accuracy >= passMark;
  const streakBefore = currentStreak(state, now);
  const goalBefore = todayXp(state, now) >= state.settings.dailyGoal;
  let next: State = state;
  let skipped = 0;
  const unlockedHistory: string[] = [];
  if (passed) {
    const lessons = { ...state.lessons };
    const cards = { ...state.cards };
    const history = [...state.history];
    for (const id of lessonIds) {
      if (lessons[id]) continue;
      const lesson = getLesson(id);
      lessons[id] = { stars: 2, times: 1, lastAt: now };
      skipped++;
      for (const item of lessonItems(lesson)) cards[item.id] ??= newCard(item.id, now);
      if (!history.includes(lesson.unlocks)) {
        history.push(lesson.unlocks);
        unlockedHistory.push(lesson.unlocks);
      }
    }
    next = { ...state, lessons, cards, history };
  }
  const xp = passed ? 10 + skipped * 5 : 5;
  next = withXp(next, xp, now);
  set(next);
  const streak = currentStreak(next, now);
  return {
    passed,
    xp,
    skipped,
    unlockedHistory,
    streak,
    streakGrew: streak > streakBefore,
    goalReached: !goalBefore && todayXp(next, now) >= next.settings.dailyGoal,
  };
}

export function updateSettings(patch: Partial<Settings>): void {
  set({ ...state, settings: { ...state.settings, ...patch } });
}

export function finishOnboarding(lang: Lang, dailyGoal: number, knowsSome = false): void {
  set({ ...state, onboarded: true, settings: { ...state.settings, lang, dailyGoal, knowsSome } });
}

export function resetProgress(): void {
  const fresh = initialState();
  set({ ...fresh, onboarded: true, settings: { ...state.settings, unlockAll: false } });
}

export function exportProgress(): string {
  return JSON.stringify(state, null, 2);
}

/** Returns false when the text is not a valid backup. */
export function importProgress(text: string): boolean {
  try {
    const data = JSON.parse(text) as Partial<State>;
    if (data.version !== 1 || typeof data.xp !== 'number' || !data.settings) return false;
    const base = initialState();
    set({ ...base, ...data, settings: { ...base.settings, ...data.settings }, onboarded: true });
    return true;
  } catch {
    return false;
  }
}
