import { beforeEach, describe, expect, it } from 'vitest';
import { essentials, lessonOrder, loadEssentials } from '../content';
import { DAY } from '../engine/srs';
import {
  completeEssentials,
  completeLesson,
  completeReading,
  completeUnitTest,
  completeReview,
  currentStreak,
  exportProgress,
  getState,
  importProgress,
  isLessonUnlocked,
  isReadingUnlocked,
  nextLessonId,
  resetProgress,
  starsFor,
  todayXp,
  updateSettings,
} from './store';

await loadEssentials();

const DAY_1 = new Date(2026, 0, 10, 12).getTime();

beforeEach(() => {
  resetProgress();
  updateSettings({ dailyGoal: 30 });
});

describe('progress', () => {
  it('unlocks lessons one at a time', () => {
    const [first, second] = lessonOrder;
    expect(isLessonUnlocked(getState(), first)).toBe(true);
    expect(isLessonUnlocked(getState(), second)).toBe(false);
    expect(nextLessonId(getState())).toBe(first);

    completeLesson(first, 1, DAY_1);
    expect(isLessonUnlocked(getState(), second)).toBe(true);
    expect(nextLessonId(getState())).toBe(second);
  });

  it('rewards a first completion with XP, review cards and a history card', () => {
    const out = completeLesson(lessonOrder[0], 0.95, DAY_1);
    expect(out.firstTime).toBe(true);
    expect(out.stars).toBe(3);
    expect(out.xp).toBe(25);
    expect(out.newWords).toBeGreaterThan(0);
    expect(out.unlockedHistory).not.toBeNull();
    expect(out.streak).toBe(1);
    expect(out.streakGrew).toBe(true);
    expect(Object.keys(getState().cards).length).toBe(out.newWords);
    expect(getState().history).toEqual([out.unlockedHistory]);

    const again = completeLesson(lessonOrder[0], 0.5, DAY_1);
    expect(again.firstTime).toBe(false);
    expect(again.newWords).toBe(0);
    expect(again.unlockedHistory).toBeNull();
    expect(again.xp).toBeLessThan(out.xp);
    // The best result is kept.
    expect(getState().lessons[lessonOrder[0]].stars).toBe(3);
  });

  it('grades accuracy into stars', () => {
    expect([1, 0.9, 0.89, 0.7, 0.69, 0].map(starsFor)).toEqual([3, 3, 2, 2, 1, 1]);
  });

  it('counts a streak across consecutive days and resets after a gap', () => {
    completeLesson(lessonOrder[0], 1, DAY_1);
    completeLesson(lessonOrder[1], 1, DAY_1 + DAY);
    expect(currentStreak(getState(), DAY_1 + DAY)).toBe(2);
    // Still alive the morning after, gone two days later.
    expect(currentStreak(getState(), DAY_1 + 2 * DAY)).toBe(2);
    expect(currentStreak(getState(), DAY_1 + 3 * DAY)).toBe(0);

    completeLesson(lessonOrder[2], 1, DAY_1 + 5 * DAY);
    expect(currentStreak(getState(), DAY_1 + 5 * DAY)).toBe(1);
    expect(getState().streak.best).toBe(2);
  });

  it('tracks the daily goal per day', () => {
    const out = completeLesson(lessonOrder[0], 1, DAY_1);
    expect(out.goalReached).toBe(false);
    expect(todayXp(getState(), DAY_1)).toBe(25);
    expect(completeLesson(lessonOrder[1], 1, DAY_1).goalReached).toBe(true);
    expect(todayXp(getState(), DAY_1 + DAY)).toBe(0);
  });

  it('reschedules cards after a review', () => {
    completeLesson(lessonOrder[0], 1, DAY_1);
    const [a, b] = Object.keys(getState().cards);
    const later = DAY_1 + DAY;
    const out = completeReview(
      [
        { id: a, correct: true },
        { id: b, correct: false },
      ],
      later,
    );
    expect(out.remembered).toBe(1);
    expect(getState().cards[a].due).toBe(later + 3 * DAY);
    expect(getState().cards[b].interval).toBe(0);
  });

  it('round-trips a backup and rejects junk', () => {
    completeLesson(lessonOrder[0], 1, DAY_1);
    const backup = exportProgress();
    resetProgress();
    expect(getState().xp).toBe(0);
    expect(importProgress(backup)).toBe(true);
    expect(getState().xp).toBe(25);
    expect(importProgress('not json')).toBe(false);
    expect(importProgress('{"version":2}')).toBe(false);
  });

  it('unlocks a reading after its lesson and rewards it once fully', () => {
    const [first] = lessonOrder;
    expect(isReadingUnlocked(getState(), first)).toBe(false);
    completeLesson(first, 1, DAY_1);
    expect(isReadingUnlocked(getState(), first)).toBe(true);

    const a = completeReading('r-test', 2, 2, DAY_1);
    expect(a).toMatchObject({ firstTime: true, stars: 3, xp: 16 });
    const b = completeReading('r-test', 1, 2, DAY_1);
    expect(b).toMatchObject({ firstTime: false, stars: 1, xp: 4 });
    // Best stars are kept.
    expect(getState().readings['r-test']).toMatchObject({ stars: 3, times: 2 });
  });

  it('skips a unit when its test is passed, and only then', () => {
    const unitLessons = ['l-numbers-1', 'l-numbers-2', 'l-pictures'];
    const failed = completeUnitTest(unitLessons, 0.7, 0.8, DAY_1);
    expect(failed).toMatchObject({ passed: false, skipped: 0, xp: 5 });
    expect(getState().lessons['l-numbers-1']).toBeUndefined();

    const passed = completeUnitTest(unitLessons, 0.9, 0.8, DAY_1);
    expect(passed).toMatchObject({ passed: true, skipped: 3, xp: 25 });
    expect(getState().lessons['l-pictures']).toMatchObject({ stars: 2 });
    expect(getState().cards.n1).toBeDefined();
    expect(passed.unlockedHistory).toHaveLength(3);
    // The next unit's first lesson is now open.
    expect(isLessonUnlocked(getState(), 'l-shopping')).toBe(true);
  });

  it('creates cards for new Essentials words and sentences, keeps existing ones and awards XP', () => {
    const [a, b] = essentials;
    // The learner already knows b's word from somewhere, and has reviewed it.
    completeEssentials([b.word], [], 1, DAY_1);
    const reviewed = completeReview([{ id: b.word, correct: true }], DAY_1 + DAY);
    expect(reviewed.remembered).toBe(1);
    const before = getState().cards[b.word];

    const xpBefore = getState().xp;
    const out = completeEssentials([a.word, b.word], [a.example, b.example], 0.95, DAY_1 + 2 * DAY);
    const { cards } = getState();
    expect(cards[a.word]).toBeDefined();
    expect(cards[a.example]).toBeDefined();
    expect(cards[b.example]).toBeDefined();
    expect(cards[b.word]).toEqual(before);
    expect(out).toMatchObject({ firstTime: true, stars: 3, xp: 25, newWords: 1 });
    expect(getState().xp).toBe(xpBefore + 25);
    expect(out.streak).toBeGreaterThanOrEqual(1);

    // Nothing new: the smaller replay reward, and no card is touched.
    const again = completeEssentials([a.word], [a.example], 0.5, DAY_1 + 2 * DAY);
    expect(again).toMatchObject({ firstTime: false, newWords: 0, xp: 7 });
    expect(getState().cards[a.word]).toEqual(cards[a.word]);
  });
});
