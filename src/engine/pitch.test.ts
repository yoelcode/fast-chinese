import { describe, expect, it } from 'vitest';
import { analyseSyllable, classifyContour, cleanContour, detectPitch, passesFor, pitchTrack, type Tone } from './pitch';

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
    for (const tone of [1, 2, 3] as Tone[]) expect(passesFor(fall, tone)).toBe(false);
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
});
