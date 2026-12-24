import { afterEach, describe, expect, it, vi } from 'vitest';
import { analyseSyllable, classifyContour, cleanContour, detectPitch, passesFor, pitchTrack, type Tone } from './pitch';
import { estimateFrom, knownVoice, rememberVoice, usualPitch } from './voiceRange';

const RATE = 16000;

/** A voiced syllable: a few harmonics following `hz(t)`, with silence around it. */
function syllable(hz: (t: number) => number, seconds = 0.5, rate = RATE): Float32Array {
  const pad = Math.round(rate * 0.15);
  const n = Math.round(rate * seconds);
  const out = new Float32Array(n + 2 * pad);
  let phase = 0;
  for (let i = 0; i < n; i++) {
    const t = i / n;
    phase += (2 * Math.PI * hz(t)) / rate;
    const env = Math.min(1, i / 400, (n - i) / 400);
    out[pad + i] = env * (0.5 * Math.sin(phase) + 0.25 * Math.sin(2 * phase) + 0.12 * Math.sin(3 * phase));
  }
  return out;
}

const lerp = (points: number[]) => (t: number) => {
  const x = t * (points.length - 1);
  const i = Math.min(points.length - 2, Math.floor(x));
  return points[i] + (points[i + 1] - points[i]) * (x - i);
};

describe('pitch detection', () => {
  it('finds the fundamental of a steady voice', () => {
    for (const f of [110, 180, 260]) {
      const frame = syllable(() => f, 0.1).subarray(2400, 2400 + 640);
      expect(detectPitch(frame, RATE)).toBeCloseTo(f, -0.5);
    }
  });

  it('ignores silence', () => {
    expect(detectPitch(new Float32Array(640), RATE)).toBeNull();
  });
});

describe('tone recognition', () => {
  const cases: [Tone, number[]][] = [
    [1, [210, 210, 208, 209]],
    [2, [170, 165, 185, 215, 250]],
    [3, [165, 140, 128, 150, 205]],
    [4, [270, 245, 200, 160, 135]],
  ];

  it.each(cases)('recognises tone %i from a synthetic voice', (tone, points) => {
    const { guess, contour } = analyseSyllable(syllable(lerp(points)), RATE);
    expect(contour.length).toBeGreaterThan(20);
    expect(guess?.tone).toBe(tone);
  });

  it('works for a low male voice and a high voice alike', () => {
    expect(analyseSyllable(syllable(lerp([95, 92, 105, 125, 140])), RATE).guess?.tone).toBe(2);
    expect(analyseSyllable(syllable(lerp([380, 340, 280, 230, 200])), RATE).guess?.tone).toBe(4);
  });

  it('is not fooled by an overtone louder than the voice', () => {
    const samples = syllable(lerp([170, 165, 185, 215, 250]));
    const over = syllable((t) => 2 * lerp([170, 165, 185, 215, 250])(t));
    const { guess } = analyseSyllable(samples.map((v, i) => 0.4 * v + over[i]), RATE);
    expect(guess?.tone).toBe(2);
  });

  it('hears a third tone through the creak at its lowest point', () => {
    const track = pitchTrack(syllable(lerp([190, 150, 128, 150, 205]), 0.7), RATE);
    const middle = track.length >> 1;
    const creaky = track.map((v, i) => (Math.abs(i - middle) < 8 ? null : v));
    expect(classifyContour(cleanContour(creaky))?.tone).toBe(3);
  });

  it('gives the benefit of the doubt, but not to another tone', () => {
    const fall = analyseSyllable(syllable(lerp([270, 245, 200, 160, 135])), RATE).guess!;
    expect(passesFor(fall, 4)).toBe(true);
    // Not knowing the voice, a small fall may also be a low third tone (see below).
    for (const tone of [1, 2] as Tone[]) expect(passesFor(fall, tone)).toBe(false);
    // Close between a level and a rising voice: either passes.
    expect(passesFor({ tone: 1, scores: { 1: 3, 2: 4.5, 3: 9, 4: 9 } }, 2)).toBe(true);
  });

  it('treats a small wobble as level', () => {
    expect(classifyContour([0, 0.4, 0.2, -0.3, 0.1, 0.3, -0.2, 0])?.tone).toBe(1);
  });

  it('needs enough voice to judge', () => {
    expect(cleanContour([null, 200, null, null, null, null, 201, null])).toEqual([]);
    expect(classifyContour([])).toBeNull();
  });

  // Each of these is a right tone that an earlier version called wrong.
  it.each<[string, Tone, number[], number]>([
    ['a third tone that stays down', 3, [165, 135, 118, 112, 110, 110], 0.45],
    ['a third tone that bounces far', 3, [128, 108, 96, 92, 95, 112, 140, 158, 160], 0.8],
    ['a third tone in a deep voice', 3, [84, 66, 55, 50, 52, 66, 84], 0.7],
    ['a second tone with a wide rise', 2, [125, 122, 124, 140, 175, 220, 240], 0.55],
    ['a fourth tone that falls fast', 4, [280, 270, 240, 180, 125], 0.2],
    ['a first tone that sinks a little', 1, [214, 212, 208, 204, 200], 0.6],
  ])('accepts %s', (_, tone, points, seconds) => {
    expect(passesFor(analyseSyllable(syllable(lerp(points), seconds, 48000), 48000).guess!, tone)).toBe(true);
  });

  it('tells a low third tone from a fourth by height, once it knows the voice', () => {
    const usual = 12 * Math.log2(2); // 200 Hz
    const low = analyseSyllable(syllable(lerp([165, 135, 118, 112, 110, 110]), 0.45), RATE, usual).guess!;
    expect([passesFor(low, 3), passesFor(low, 4)]).toEqual([true, false]);
    const high = analyseSyllable(syllable(lerp([290, 280, 240, 190, 150]), 0.35), RATE, usual).guess!;
    expect([passesFor(high, 3), passesFor(high, 4)]).toEqual([false, true]);
  });

  it('only learns the voice from a tone whose shape leaves no doubt', () => {
    const heard = (points: number[], seconds = 0.6) => analyseSyllable(syllable(lerp(points), seconds), RATE).guess!.clear;
    expect(heard([210, 210, 209, 210])).toBe(1);
    expect(heard([170, 165, 185, 215, 250])).toBe(2);
    expect(heard([190, 150, 128, 150, 205])).toBe(3);
    expect(heard([260, 230, 205, 185, 170])).toBeUndefined();
  });

  it('leaves out an overtone that appears after the voice', () => {
    const track = [...Array(20).fill(250), ...Array(6).fill(null), ...Array(12).fill(495)];
    expect(cleanContour(track)).toHaveLength(20);
  });
});

describe('the usual pitch of a voice', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('is not trusted until there are a few attempts, and one wrong tone does not move it', () => {
    const right = ([1, 2, 3, 4] as Tone[]).map((tone) => estimateFrom({ 1: 14.4, 2: 9, 3: 5.8, 4: 13.6 }[tone], tone));
    expect(usualPitch(right.slice(0, 3))).toBeNull();
    expect(usualPitch(right)).toBeCloseTo(12);
    expect(usualPitch([...right, estimateFrom(5.8, 1)])).toBeCloseTo(12);
  });

  it('is remembered on the device, and survives broken storage', () => {
    const store = new Map<string, string>();
    vi.stubGlobal('localStorage', { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) });
    for (let i = 0; i < 40; i++) rememberVoice(14.4, 1);
    expect(knownVoice()).toBeCloseTo(12);
    expect(JSON.parse([...store.values()][0])).toHaveLength(15);
    store.set([...store.keys()][0], '{broken');
    expect(knownVoice()).toBeNull();
  });
});
