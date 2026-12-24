/**
 * Learns how high the learner usually speaks, from the tones they say clearly,
 * so a low third tone can be told from a fourth. What counts is the tone heard,
 * not the one asked for: someone who says every third tone as a fourth would
 * otherwise teach it a voice they do not have. Only a few numbers are kept, on this
 * device; never the voice.
 */
import type { Tone } from './pitch';

const KEY = 'fast-chinese.voice.v1';
/** Attempts remembered. Few enough to follow a cold, or another person using the phone. */
const KEEP = 15;
/** Attempts needed before trusting it. */
const ENOUGH = 4;

/** Where the middle of each tone lies from a speaker's usual pitch, in semitones (same recordings as NATIVE_TONES). */
const MIDDLE: Record<Tone, number> = { 1: 2.4, 2: -3, 3: -6.2, 4: 1.6 };

const median = (v: number[]) => [...v].sort((a, b) => a - b)[v.length >> 1];

/** The usual pitch behind some attempts, in semitones above 100 Hz, or null when there are too few. */
export const usualPitch = (estimates: number[]): number | null => (estimates.length < ENOUGH ? null : median(estimates));

/** What one syllable heard as `tone` says about the usual pitch. */
export const estimateFrom = (middle: number, tone: Tone): number => middle - MIDDLE[tone];

function read(): number[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(saved) ? saved.filter((v): v is number => Number.isFinite(v)) : [];
  } catch {
    return [];
  }
}

export const knownVoice = (): number | null => usualPitch(read());

/** Remembers a syllable whose tone was clear by its shape. */
export function rememberVoice(middle: number, tone: Tone): void {
  try {
    localStorage.setItem(KEY, JSON.stringify([...read(), Math.round(10 * estimateFrom(middle, tone)) / 10].slice(-KEEP)));
  } catch {
    // Private browsing: every visit starts by shape alone.
  }
}
