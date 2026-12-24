/**
 * Pitch tracking and tone recognition, all on the device. Pure functions over
 * audio samples, so they are tested with synthetic sounds and reused by the
 * microphone code in mic.ts.
 *
 * Tones are recognised by shape: the voice is converted to semitones around its
 * own average and compared with a family of curves per tone, because people
 * differ in how far they fall, where they turn and how high they bounce back.
 * Height only decides between a low third tone and a fourth, which both fall,
 * and only once the learner's usual pitch is known (voiceRange.ts).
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
  if (Math.sqrt(energy / n) < 0.002) return null;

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
  // Short: a fourth tone falls so fast that in a longer window no two periods are alike.
  const w = Math.round(rate * 0.014);
  const minLag = Math.floor(rate / MAX_HZ);
  // Down to 42 Hz: the bottom of a third tone in a deep voice.
  const maxLag = Math.ceil(rate / 42);
  const frames = Math.floor((x.length - w - maxLag) / hop);
  if (frames < 3) return [];

  const rms = Array.from({ length: frames }, (_, f) => {
    let e = 0;
    for (let i = 0; i < w; i++) e += x[f * hop + i] ** 2;
    return Math.sqrt(e / w);
  });
  const loud = [...rms].sort((a, b) => a - b)[Math.floor(frames * 0.95)];
  const gate = Math.max(0.0008, loud * 0.05);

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
/** Semitones. */
const MAX_LEAP = 6;

/** The main voiced stretch of a track, in semitones above 100 Hz. Empty when too little voice. */
export function mainStretch(track: (number | null)[], minFrames = 8): number[] {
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
    // Back from a gap far above everything said so far: that is an overtone, not the voice.
    const leap = gap > 0 && run.length > 0 && 12 * Math.log2(hz / 100) > Math.max(...run) + MAX_LEAP;
    if (gap > MAX_GAP || leap) [run, voiced] = [[], 0];
    // Hold the last pitch through a gap.
    else if (run.length) for (let i = 0; i < gap; i++) run.push(run[run.length - 1]);
    gap = 0;
    run.push(12 * Math.log2(hz / 100));
    voiced++;
    if (voiced > bestVoiced) [best, bestVoiced] = [run, voiced];
  }
  return bestVoiced < minFrames ? [] : best;
}

/** The same stretch around its own average: the melody without its height. */
export const cleanContour = (track: (number | null)[], minFrames?: number): number[] => centre(mainStretch(track, minFrames));

const quantile = (v: number[], p: number) => [...v].sort((a, b) => a - b)[Math.floor(p * v.length)];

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
 * The model drawn on screen: the usual pitch of two native speakers at twelve
 * points along the syllable, in semitones around its average (761 recordings
 * of audio-cmn, see README). Only for drawing; judging by it rejected a third
 * of the correct third tones of other speakers.
 */
export const NATIVE_TONES: Record<Tone, { pitch: number[] }> = {
  1: {
    pitch: [0.1, 0.1, 0.1, 0, 0, -0.1, -0.1, -0.1, -0.1, -0.1, 0, 0.1],
  },
  2: {
    pitch: [-0.9, -1.8, -2.1, -2.2, -2.1, -1.8, -1.2, -0.3, 1.1, 2.7, 4.2, 4.9],
  },
  3: {
    pitch: [2.9, 1.8, 0.5, -0.7, -1.7, -2.3, -2.4, -2.1, -1.2, 0.6, 2.5, 3.3],
  },
  4: {
    pitch: [2.9, 2.8, 2.7, 2.3, 1.7, 0.9, 0.1, -0.6, -1.8, -2.8, -3.6, -4],
  },
};

const POINTS = 16;

interface Curve {
  pitch: number[];
  /** How far a voice may stray from it, in semitones: more for wide movements. */
  spread: number;
}

function curve(f: (x: number) => number): Curve {
  const pitch = centre(Array.from({ length: POINTS }, (_, i) => f(i / (POINTS - 1))));
  return { pitch, spread: 0.5 + 0.18 * (Math.max(...pitch) - Math.min(...pitch)) };
}

const part = (x: number) => Math.max(0, Math.min(1, x));
/** From 0 to 1: quick at first, slow at first, or slow at both ends. */
const early = (x: number) => Math.sin((Math.PI / 2) * part(x));
const late = (x: number) => 1 - Math.cos((Math.PI / 2) * part(x));
const smooth = (x: number) => (1 - Math.cos(Math.PI * part(x))) / 2;

const every = <A, B>(as: A[], bs: B[]): [A, B][] => as.flatMap((a) => bs.map((b): [A, B] => [a, b]));

/** The ways people say each tone on its own. Lengths are parts of the syllable, heights are semitones. */
const LEVEL = [-1.2, -0.6, 0, 0.6, 1.2].map((slope) => curve((x) => slope * x));
/** Rises, after a dip of a semitone at most: a deeper one belongs to the third tone. */
const RISING = every([0, 0.5, 1], every([0.05, 0.2, 0.35, 0.5], [3, 4.5, 6.5, 9, 12])).map(([dip, [turn, rise]]) =>
  curve((x) => (x < turn ? dip * (1 - smooth(x / turn)) : rise * smooth((x - turn) / (1 - turn) / 0.95))),
);
/** Falls, then bounces back. */
const DIPPING = every([3.6, 5.8, 9, 14.4], every([0.25, 0.4, 0.55, 0.7], every([2, 4, 6.5, 9, 12], [1, 0.7]))).map(([fall, [turn, [rise, end]]]) =>
  curve((x) => (x < turn ? fall * (1 - early(x / turn)) : rise * smooth((x - turn) / (1 - turn) / end))),
);
/**
 * The other right way to say a third tone: down to the bottom of the voice and
 * staying there. It is how the tone sounds inside sentences, and many natives
 * say it so on its own too. It drops at once, while a fourth tone holds high.
 */
const LOW = every([2.5, 4.5, 6.5, 9], [0.35, 0.5, 0.7]).map(([fall, turn]) => curve((x) => fall * (1 - early(x / turn))));
const FALLING = every([3.5, 5, 7, 10, 14], every([0, 0.2, 0.4, 0.6], [late, part, smooth])).map(([fall, [hold, way]]) =>
  curve((x) => -fall * way((x - hold) / (1 - hold))),
);

export interface ToneGuess {
  tone: Tone;
  /** How badly the voice fits each tone, lower is better. */
  scores: Record<Tone, number>;
  /** It falls and stays down, and without knowing the voice that may be a low third tone or a fourth. */
  thirdOrFourth?: boolean;
  /** The tone by its shape alone, unless it only falls (a fourth or a low third): safe to learn the voice from. */
  clear?: Tone;
}

/** The same between a low third tone and a fourth while the voice is not known. */
const DOUBT_BY_SHAPE = 9;

/** How high the top of a syllable must be, from the speaker's usual pitch, to be a fourth tone and not a low third. */
const FOURTH_TOP = 0.5;
/** What each semitone on the wrong side of it costs, and the most it can cost. */
const [HEIGHT_COST, HEIGHT_MAX] = [5, 20];

/**
 * Which of the four tones a contour (semitones) looks like. `top` is its
 * highest pitch from the speaker's usual one, when that is known.
 */
export function classifyContour(contour: number[], top: number | null = null): ToneGuess | null {
  if (contour.length < 4) return null;
  const voice = centre(resample(contour, POINTS));
  const misfit = ({ pitch, spread }: Curve) => {
    const sum = voice.reduce((acc, v, i) => {
      const z = Math.abs(v - pitch[i]) / spread;
      // Square up to two spreads, straight beyond: one bad point must not decide.
      return acc + (z < 2 ? (z * z) / 2 : 2 * z - 2);
    }, 0);
    return 12 * (sum / POINTS + Math.log(spread));
  };
  const best = (family: Curve[]) => Math.min(...family.map(misfit));
  const offside = (semitones: number) => (top === null ? 0 : Math.min(HEIGHT_MAX, HEIGHT_COST * Math.max(0, semitones)));
  const [low, falling, fullThird] = [best(LOW), best(FALLING), best(DIPPING)];
  const lowThird = low + offside((top ?? 0) - FOURTH_TOP);
  const scores: Record<Tone, number> = {
    1: best(LEVEL),
    2: best(RISING),
    3: Math.min(fullThird, lowThird),
    4: falling + offside(FOURTH_TOP - (top ?? 0)),
  };
  const tone = ([1, 2, 3, 4] as Tone[]).reduce((a, b) => (scores[b] < scores[a] ? b : a));
  const byShape = Math.min(scores[1], scores[2], fullThird, low, falling);
  const clear = byShape === scores[1] ? 1 : byShape === scores[2] ? 2 : byShape === fullThird ? 3 : undefined;
  return { tone, scores, thirdOrFourth: top === null && lowThird < fullThird, clear };
}

/** How much better another tone must fit before we call the expected one wrong. */
const DOUBT = 2;

/** Whether the voice passes for `target`, with the benefit of the doubt. */
export function passesFor(guess: ToneGuess, target: Tone): boolean {
  const similar = guess.thirdOrFourth && guess.tone >= 3 && target >= 3;
  return guess.scores[target] - guess.scores[guess.tone] <= (similar ? DOUBT_BY_SHAPE : DOUBT);
}

export interface Analysis {
  /** The melody to draw, in semitones around its average. */
  contour: number[];
  guess: ToneGuess | null;
  /** Middle pitch of the syllable in semitones above 100 Hz, or null without voice. */
  middle: number | null;
}

/** End to end: raw samples to a tone guess. `usual` is the speaker's usual pitch (voiceRange.ts), if known. */
export function analyseSyllable(samples: Float32Array, sampleRate: number, usual: number | null = null): Analysis {
  const stretch = mainStretch(pitchTrack(samples, sampleRate));
  if (!stretch.length) return { contour: [], guess: null, middle: null };
  const contour = centre(stretch);
  const top = usual === null ? null : quantile(stretch, 0.9) - usual;
  return { contour, guess: classifyContour(contour, top), middle: quantile(stretch, 0.5) };
}
