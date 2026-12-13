/**
 * Spaced repetition scheduler (SM-2 family, simplified to pass/fail).
 * A card comes back just before it would be forgotten; every success pushes
 * the next review further away, every failure brings it back the same day.
 */

export interface Card {
  /** Item id. */
  id: string;
  /** Growth factor of the interval. */
  ease: number;
  /** Current interval in days (0 = still being learned). */
  interval: number;
  /** Timestamp (ms) when the card is due. */
  due: number;
  /** Successful reviews in a row. */
  reps: number;
  lapses: number;
}

export const DAY = 24 * 60 * 60 * 1000;
const RELEARN_DELAY = 10 * 60 * 1000;
const MIN_EASE = 1.3;

export function newCard(id: string, now: number): Card {
  // First review the next day: the lesson itself was the first exposure.
  return { id, ease: 2.5, interval: 1, due: now + DAY, reps: 1, lapses: 0 };
}

export function review(card: Card, correct: boolean, now: number): Card {
  if (!correct) {
    return {
      ...card,
      ease: Math.max(MIN_EASE, card.ease - 0.2),
      interval: 0,
      reps: 0,
      lapses: card.lapses + 1,
      due: now + RELEARN_DELAY,
    };
  }
  const reps = card.reps + 1;
  let interval: number;
  if (card.interval === 0) interval = 1;
  else if (reps === 2) interval = 3;
  else interval = Math.round(card.interval * card.ease);
  return {
    ...card,
    reps,
    interval,
    ease: Math.min(3, card.ease + 0.05),
    due: now + interval * DAY,
  };
}

export function isDue(card: Card, now: number): boolean {
  return card.due <= now;
}

export function dueCards(cards: Record<string, Card>, now: number): Card[] {
  return Object.values(cards)
    .filter((c) => isDue(c, now))
    .sort((a, b) => a.due - b.due);
}

/** 0–4 memory strength, used for the little bars in the word bank. */
export function strength(card: Card): number {
  if (card.interval === 0) return 0;
  if (card.interval < 3) return 1;
  if (card.interval < 8) return 2;
  if (card.interval < 21) return 3;
  return 4;
}
