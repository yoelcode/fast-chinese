/** Tiny synthesised sound effects and haptics. No audio files needed. */

let ctx: AudioContext | null = null;
let enabled = true;

export function setSfxEnabled(on: boolean): void {
  enabled = on;
}

function audio(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function note(freq: number, start: number, duration: number, type: OscillatorType = 'sine', gain = 0.12): void {
  const ac = audio();
  if (!ac) return;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  const t0 = ac.currentTime + start;
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(gain, t0 + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  osc.connect(g).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.02);
}

function vibrate(pattern: number | number[]): void {
  try {
    navigator.vibrate?.(pattern);
  } catch {
    /* not supported */
  }
}

export const sfx = {
  tap() {
    if (!enabled) return;
    note(520, 0, 0.06, 'sine', 0.05);
  },
  correct() {
    if (!enabled) return;
    note(659.25, 0, 0.14);
    note(987.77, 0.09, 0.22);
    vibrate(12);
  },
  wrong() {
    if (!enabled) return;
    note(196, 0, 0.2, 'triangle', 0.14);
    note(155.56, 0.1, 0.28, 'triangle', 0.14);
    vibrate([30, 40, 30]);
  },
  complete() {
    if (!enabled) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => note(f, i * 0.11, 0.35));
    note(1318.51, 0.48, 0.6, 'sine', 0.1);
    vibrate([15, 50, 15, 50, 40]);
  },
  unlock() {
    if (!enabled) return;
    note(783.99, 0, 0.2);
    note(1174.66, 0.12, 0.4);
  },
};
