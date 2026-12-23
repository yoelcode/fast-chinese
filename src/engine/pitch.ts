/**
 * Pitch tracking and tone recognition, all on the device. Pure functions over
 * audio samples, so they are tested with synthetic sounds and reused by the
 * microphone code in mic.ts.
 *
 * Tones are recognised by shape, not absolute pitch: the voice is converted to
 * semitones around its own average and compared with how two native speakers
 * say each tone on its own.
 */

export type Tone = 1 | 2 | 3 | 4;

const MIN_HZ = 70;
const MAX_HZ = 500;

/**
 * Fundamental frequency of one frame with the YIN method, or null when the
 * frame is silent or not clearly pitched. Quick enough to draw the voice live;
 * the verdict uses pitchTrack, which looks at the whole recording.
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

const HOPS_PER_SECOND = 100;

/** Averages neighbouring samples down to 12–24 kHz: enough for a voice, and several times faster. */
function decimate(samples: Float32Array, sampleRate: number): { x: Float32Array; rate: number } {
  const k = Math.max(1, Math.floor(sampleRate / 12000));
  if (k === 1) return { x: samples, rate: sampleRate };
  const x = new Float32Array(Math.floor(samples.length / k));
  for (let i = 0; i < x.length; i++) {
    let sum = 0;
    for (let j = 0; j < k; j++) sum += samples[i * k + j];
    x[i] = sum / k;
  }
  return { x, rate: sampleRate / k };
}

/** What each frame may be, as a cost: "no voice", or one of a few pitches. */
const NO_VOICE_COST = 0.42;
/** Cost of jumping an octave from one frame to the next. */
const JUMP_COST = 1.6;
/** Cost of starting or stopping the voice. */
const SWITCH_COST = 0.12;

/**
 * Pitch in Hz every 10 ms over a whole recording, null where there is no voice.
 * Each frame offers several pitches and the smoothest path through all of them
 * wins: a creaky low third tone, or a harmonic louder than the voice itself,
 * fools a single frame but not the path.
 */
export function pitchTrack(samples: Float32Array, sampleRate: number): (number | null)[] {
  const { x, rate } = decimate(samples, sampleRate);
  const hop = Math.round(rate / HOPS_PER_SECOND);
  const w = Math.round(rate * 0.025);
  const minLag = Math.floor(rate / MAX_HZ);
  const maxLag = Math.ceil(rate / 65);
  const frames = Math.floor((x.length - w - maxLag) / hop);
  if (frames < 3) return [];

  const rms = Array.from({ length: frames }, (_, f) => {
    let e = 0;
    for (let i = 0; i < w; i++) e += x[f * hop + i] ** 2;
    return Math.sqrt(e / w);
  });
  const loud = [...rms].sort((a, b) => a - b)[Math.floor(frames * 0.95)];
  const gate = Math.max(0.003, loud * 0.05);

  const options = rms.map((level, f) => {
    const found: { hz: number; cost: number }[] = [];
    if (level >= gate) {
      const s = f * hop;
      const cmnd = new Float64Array(maxLag + 2);
      cmnd[0] = 1;
      let running = 0;
      for (let lag = 1; lag <= maxLag + 1; lag++) {
        let sum = 0;
        for (let i = 0; i < w; i++) {
          const diff = x[s + i] - (x[s + i + lag] ?? 0);
          sum += diff * diff;
        }
        running += sum;
        cmnd[lag] = running ? (sum * lag) / running : 1;
      }
      for (let lag = minLag; lag <= maxLag; lag++) {
        const [a, b, c] = [cmnd[lag - 1], cmnd[lag], cmnd[lag + 1]];
        if (b >= 0.6 || b > a || b >= c) continue;
        const denom = a - 2 * b + c;
        const shift = denom ? (a - c) / (2 * denom) : 0;
        found.push({ hz: rate / (lag + shift), cost: b + 0.04 * Math.log2(lag / minLag) });
      }
      found.sort((a, b) => a.cost - b.cost);
    }
    return [{ hz: 0, cost: NO_VOICE_COST }, ...found.slice(0, 5)];
  });

  // Cheapest path through the options (Viterbi).
  let total = options[0].map((o) => o.cost);
  const cameFrom: number[][] = [[]];
  for (let f = 1; f < frames; f++) {
    const from: number[] = [];
    total = options[f].map((o, j) => {
      let best = Infinity;
      options[f - 1].forEach((p, i) => {
        const step = !p.hz !== !o.hz ? SWITCH_COST : p.hz ? JUMP_COST * Math.abs(Math.log2(o.hz / p.hz)) : 0;
        if (total[i] + step < best) {
          best = total[i] + step;
          from[j] = i;
        }
      });
      return best + o.cost;
    });
    cameFrom.push(from);
  }
  const track: (number | null)[] = Array(frames).fill(null);
  let j = total.indexOf(Math.min(...total));
  for (let f = frames - 1; f >= 0; f--) {
    track[f] = options[f][j].hz || null;
    j = cameFrom[f][j];
  }
  return track;
}

/** A pause longer than this (in frames) ends the syllable. Natives let a third tone creak for as long as this. */
const MAX_GAP = 40;

/** The main voiced stretch of a track, in semitones around its average. Empty when too little voice. */
export function cleanContour(track: (number | null)[], minFrames = 8): number[] {
  let best: number[] = [];
  let bestVoiced = 0;
  let run: number[] = [];
  let voiced = 0;
  let gap = 0;
  for (const hz of track) {
    if (hz === null) {
      gap++;
      continue;
    }
    if (gap > MAX_GAP) [run, voiced] = [[], 0];
    // Hold the last pitch through a gap.
    else if (run.length) for (let i = 0; i < gap; i++) run.push(run[run.length - 1]);
    gap = 0;
    run.push(12 * Math.log2(hz / 100));
    voiced++;
    if (voiced > bestVoiced) [best, bestVoiced] = [run, voiced];
  }
  return bestVoiced < minFrames ? [] : centre(best);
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

/**
 * How natives say each tone on its own: the usual pitch at twelve points along
 * the syllable, in semitones around its average, and how much it varies there.
 * Measured on 761 recordings by two speakers (audio-cmn, see README).
 */
export const NATIVE_TONES: Record<Tone, { pitch: number[]; spread: number[] }> = {
  1: {
    pitch: [0.1, 0.1, 0.1, 0, 0, -0.1, -0.1, -0.1, -0.1, -0.1, 0, 0.1],
    spread: [0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8],
  },
  2: {
    pitch: [-0.9, -1.8, -2.1, -2.2, -2.1, -1.8, -1.2, -0.3, 1.1, 2.7, 4.2, 4.9],
    spread: [1, 0.9, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.9, 0.8, 0.8, 1.1],
  },
  3: {
    pitch: [2.9, 1.8, 0.5, -0.7, -1.7, -2.3, -2.4, -2.1, -1.2, 0.6, 2.5, 3.3],
    spread: [1.2, 1, 1.4, 1.1, 0.8, 0.8, 0.8, 1, 1.1, 1.4, 1.4, 1.1],
  },
  4: {
    pitch: [2.9, 2.8, 2.7, 2.3, 1.7, 0.9, 0.1, -0.6, -1.8, -2.8, -3.6, -4],
    spread: [2.2, 2.1, 1.8, 1.3, 1.2, 1, 1, 1.3, 1.8, 2, 2.2, 2.4],
  },
};

/** From a shy voice to a lively one: how much a speaker may flatten or stretch the native melody. */
const SCALES = [0.6, 0.8, 1, 1.25, 1.55, 1.9];

export interface ToneGuess {
  tone: Tone;
  /** How badly the voice fits each tone, lower is better. */
  scores: Record<Tone, number>;
}

/** Which of the four tones a contour (semitones) looks like. */
export function classifyContour(contour: number[]): ToneGuess | null {
  if (contour.length < 4) return null;
  const scores = {} as Record<Tone, number>;
  let tone: Tone = 1;
  for (const candidate of [1, 2, 3, 4] as Tone[]) {
    const { pitch, spread } = NATIVE_TONES[candidate];
    const voice = centre(resample(contour, pitch.length));
    scores[candidate] = Math.min(
      ...(candidate === 1 ? [1] : SCALES).map((scale) =>
        voice.reduce((sum, v, i) => {
          const z = Math.abs(v - scale * pitch[i]) / spread[i];
          // Square up to two spreads, straight beyond: one bad point must not decide.
          return sum + (z < 2 ? (z * z) / 2 : 2 * z - 2) + Math.log(spread[i]) / 2;
        }, 0),
      ),
    );
    if (scores[candidate] < scores[tone]) tone = candidate;
  }
  return { tone, scores };
}

/** How much better another tone must fit before we call the expected one wrong. */
const DOUBT = 2;

/** Whether the voice passes for `target`, with the benefit of the doubt. */
export const passesFor = (guess: ToneGuess, target: Tone): boolean => guess.scores[target] - guess.scores[guess.tone] <= DOUBT;

/** End to end: raw samples to a tone guess and the contour to draw. */
export function analyseSyllable(samples: Float32Array, sampleRate: number): { contour: number[]; guess: ToneGuess | null } {
  const contour = cleanContour(pitchTrack(samples, sampleRate));
  return { contour, guess: classifyContour(contour) };
}
