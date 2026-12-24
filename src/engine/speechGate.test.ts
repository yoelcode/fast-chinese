import { describe, expect, it } from 'vitest';
import { SpeechGate } from './speechGate';

const RATE = 48000;
const CHUNK = 2048;

/** Room noise with a voice (a plain tone) between two moments, in seconds. */
function sound(seconds: number, room: number, voice: { from: number; to: number; level: number }[] = []): Float32Array {
  let seed = 7;
  return Float32Array.from({ length: seconds * RATE }, (_, i) => {
    seed = (seed * 16807) % 2147483647;
    const at = i / RATE;
    const speaking = voice.find((v) => at >= v.from && at < v.to);
    return room * 3.46 * (seed / 2147483647 - 0.5) + (speaking ? speaking.level * 1.41 * Math.sin(2 * Math.PI * 200 * at) : 0);
  });
}

/** Runs it like the microphone does; returns what was kept and when it stopped, in seconds. */
function run(x: Float32Array) {
  const gate = new SpeechGate(RATE);
  for (let at = 0; at + CHUNK <= x.length; at += CHUNK) {
    if (gate.push(x.slice(at, at + CHUNK)) === 'done') return { kept: gate.samples().length / RATE, stopped: at / RATE };
  }
  return { kept: gate.samples().length / RATE, stopped: null };
}

describe('when a syllable starts and stops', () => {
  it('waits for a learner who takes a while to speak', () => {
    const { kept, stopped } = run(sound(8, 0.0005, [{ from: 3.5, to: 4.2, level: 0.1 }]));
    expect(stopped).toBeGreaterThan(4.6);
    expect(stopped).toBeLessThan(4.9);
    expect(kept).toBeGreaterThan(1.1);
  });

  it('hears a quiet phone, and a voice over a noisy room', () => {
    for (const [room, level] of [[0.0005, 0.012], [0.01, 0.08]]) {
      const { kept } = run(sound(4, room, [{ from: 1, to: 1.6, level }]));
      expect(kept).toBeGreaterThan(1);
      expect(kept).toBeLessThan(1.4);
    }
  });

  it('does not take the tap on the button for a voice', () => {
    const { kept } = run(sound(5, 0.0005, [{ from: 0.3, to: 0.33, level: 0.3 }, { from: 1.8, to: 2.4, level: 0.1 }]));
    expect(kept).toBeGreaterThan(1);
  });

  it('ignores the pure silence of a microphone that is starting', () => {
    const x = sound(4, 0.004, [{ from: 1.5, to: 2, level: 0.1 }]);
    x.fill(0, 0, RATE / 2);
    expect(run(x).kept).toBeLessThan(1.3);
  });

  it('gives up when nobody speaks, and does not record for ever', () => {
    expect(run(sound(9, 0.0005))).toEqual({ kept: 0, stopped: expect.closeTo(6, 0) });
    expect(run(sound(9, 0.0005, [{ from: 0.5, to: 9, level: 0.1 }])).stopped).toBeLessThan(3.2);
  });

  it('keeps a voice that was already there at the first moment', () => {
    expect(run(sound(3, 0.0005, [{ from: 0, to: 0.6, level: 0.1 }])).kept).toBeGreaterThan(1);
  });
});
