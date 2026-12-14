/**
 * Pitch tracking and tone recognition, all on the device. Pure functions over
 * audio samples, so they are tested with synthetic sounds and reused by the
 * microphone code in mic.ts.
 *
 * Tones are recognised by shape, not absolute pitch: the learner's contour is
 * converted to semitones around its own average and compared with the four
 * citation tone shapes (Chao numbers 55, 35, 214, 51).
 */

export type Tone = 1 | 2 | 3 | 4;

const MIN_HZ = 70;
const MAX_HZ = 500;

/**
 * Fundamental frequency of one frame with the YIN method, or null when the
 * frame is silent or not clearly pitched.
 */
export function detectPitch(frame: Float32Array, sampleRate: number, threshold = 0.15): number | null {
  const n = frame.length;
  let energy = 0;
  for (let i = 0; i < n; i++) energy += frame[i] * frame[i];
  if (Math.sqrt(energy / n) < 0.01) return null;

  const maxLag = Math.min(Math.floor(sampleRate / MIN_HZ), Math.floor(n / 2));
  const minLag = Math.floor(sampleRate / MAX_HZ);
  const w = n - maxLag;
  const d = new Float32Array(maxLag + 1);
  for (let lag = 1; lag <= maxLag; lag++) {
    let sum = 0;
    for (let i = 0; i < w; i++) {
      const diff = frame[i] - frame[i + lag];
      sum += diff * diff;
    }
    d[lag] = sum;
  }
  // Cumulative mean normalised difference.
  let running = 0;
  const cmnd = new Float32Array(maxLag + 1);
  cmnd[0] = 1;
  for (let lag = 1; lag <= maxLag; lag++) {
    running += d[lag];
    cmnd[lag] = running === 0 ? 1 : (d[lag] * lag) / running;
  }
  let lag = -1;
  for (let l = minLag; l <= maxLag; l++) {
    if (cmnd[l] < threshold) {
      while (l + 1 <= maxLag && cmnd[l + 1] < cmnd[l]) l++;
      lag = l;
      break;
    }
  }
  if (lag < 0) return null;
  // Parabolic interpolation around the minimum for sub-sample accuracy.
  const a = cmnd[lag - 1] ?? cmnd[lag];
  const b = cmnd[lag];
  const c = cmnd[lag + 1] ?? cmnd[lag];
  const denom = a - 2 * b + c;
  const shift = denom === 0 ? 0 : (a - c) / (2 * denom);
  const hz = sampleRate / (lag + shift);
  return hz >= MIN_HZ && hz <= MAX_HZ ? hz : null;
}

/** Pitch every `hopMs` over a whole recording. */
export function pitchTrack(samples: Float32Array, sampleRate: number, hopMs = 10, frameMs = 40): (number | null)[] {
  const frame = Math.round((sampleRate * frameMs) / 1000);
  const hop = Math.round((sampleRate * hopMs) / 1000);
  const out: (number | null)[] = [];
  for (let start = 0; start + frame <= samples.length; start += hop) {
    out.push(detectPitch(samples.subarray(start, start + frame), sampleRate));
  }
  return out;
}

const semitones = (hz: number, ref: number) => 12 * Math.log2(hz / ref);

function median(values: number[]): number {
  const s = [...values].sort((x, y) => x - y);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

/**
 * The main voiced stretch of a track as semitones around its median, with
 * octave jumps and isolated glitches removed. Empty when too little voice.
 */
export function cleanContour(track: (number | null)[], minFrames = 8): number[] {
  // Longest run of voiced frames, bridging gaps of up to 3 frames.
  let best: [number, number] = [0, -1];
  let start = -1;
  let gap = 0;
  for (let i = 0; i <= track.length; i++) {
    const voiced = i < track.length && track[i] !== null;
    if (voiced) {
      if (start < 0) start = i;
      gap = 0;
    } else if (start >= 0) {
      gap++;
      if (gap > 3 || i === track.length) {
        const end = i - gap;
        if (end - start > best[1] - best[0]) best = [start, end];
        start = -1;
        gap = 0;
      }
    }
  }
  const run = track.slice(best[0], best[1] + 1);
  const hz = run.filter((v): v is number => v !== null);
  if (hz.length < minFrames) return [];
  const ref = median(hz);
  // Fold octave errors back towards the median, then drop what is still far off.
  const st = run.map((v) => {
    if (v === null) return null;
    let s = semitones(v, ref);
    while (s > 7) s -= 12;
    while (s < -7) s += 12;
    return s;
  });
  const filled: number[] = [];
  for (let i = 0; i < st.length; i++) {
    const v = st[i];
    if (v !== null) filled.push(v);
    else if (filled.length) filled.push(filled[filled.length - 1]);
  }
  // 5-point median filter.
  return filled.map((_, i) => median(filled.slice(Math.max(0, i - 2), i + 3)));
}

function resample(values: number[], n: number): number[] {
  if (values.length === 1) return Array(n).fill(values[0]);
  return Array.from({ length: n }, (_, i) => {
    const x = (i * (values.length - 1)) / (n - 1);
    const lo = Math.floor(x);
    const hi = Math.min(values.length - 1, lo + 1);
    return values[lo] + (values[hi] - values[lo]) * (x - lo);
  });
}

const centre = (v: number[]) => {
  const mean = v.reduce((a, b) => a + b, 0) / v.length;
  return v.map((x) => x - mean);
};

/** Citation shapes on the five-level Chao scale, sampled along the syllable. */
export const TONE_SHAPES: Record<Tone, number[]> = {
  1: [5, 5, 5, 5, 5],
  2: [3, 2.8, 3.3, 4.2, 5],
  3: [2, 1.3, 1, 2, 4],
  4: [5, 4.4, 3.4, 2.2, 1],
};

const POINTS = 24;
/** Semitones per Chao level the fit may use: a real speaker spans roughly 1.2–4. */
const SCALE_MIN = 1.2;
const SCALE_MAX = 4.5;

export interface ToneGuess {
  tone: Tone;
  /** 0..1: how much better the winner fits than the runner-up. */
  confidence: number;
  /** Fit error per tone, lower is better. */
  scores: Record<Tone, number>;
}

/** Which of the four tones a cleaned contour (semitones) looks like. */
export function classifyContour(contour: number[]): ToneGuess | null {
  if (contour.length < 4) return null;
  const y = centre(resample(contour, POINTS));
  const scores = {} as Record<Tone, number>;
  for (const tone of [1, 2, 3, 4] as Tone[]) {
    const t = centre(resample(TONE_SHAPES[tone], POINTS));
    const tt = t.reduce((a, v) => a + v * v, 0);
    let residual: number;
    if (tt === 0) {
      residual = y.reduce((a, v) => a + v * v, 0);
    } else {
      const fit = y.reduce((a, v, i) => a + v * t[i], 0) / tt;
      const scale = Math.min(SCALE_MAX, Math.max(SCALE_MIN, fit));
      residual = y.reduce((a, v, i) => a + (v - scale * t[i]) ** 2, 0);
    }
    scores[tone] = residual / POINTS;
  }
  const ranked = (Object.entries(scores) as [string, number][]).sort((a, b) => a[1] - b[1]);
  const [best, second] = ranked;
  const confidence = second[1] === 0 ? 0 : Math.max(0, Math.min(1, 1 - best[1] / second[1]));
  return { tone: Number(best[0]) as Tone, confidence, scores };
}

/** End to end: raw samples to a tone guess and the contour to draw. */
export function analyseSyllable(samples: Float32Array, sampleRate: number): { contour: number[]; guess: ToneGuess | null } {
  const contour = cleanContour(pitchTrack(samples, sampleRate));
  return { contour, guess: classifyContour(contour) };
}
