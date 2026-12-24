/**
 * Microphone capture for one syllable. When it starts and stops is decided in
 * speechGate.ts; the analysis of what was said lives in pitch.ts.
 */
import { detectPitch } from './pitch';
import { LONGEST_MS, loudness, SpeechGate } from './speechGate';

export interface Recording {
  samples: Float32Array;
  sampleRate: number;
}

export type MicError = 'denied' | 'unavailable' | 'insecure';

/** Microphone access needs browser support and a secure context (https or localhost). */
export function micStatus(): 'ok' | MicError {
  if (typeof window === 'undefined') return 'unavailable';
  if (!window.isSecureContext) return 'insecure';
  if (!navigator.mediaDevices?.getUserMedia) return 'unavailable';
  return 'ok';
}

export interface RecordOptions {
  /** Live pitch in Hz (null when unvoiced), about every 40 ms. */
  onPitch?: (hz: number | null) => void;
  /** Live loudness 0..1 for a level meter. */
  onLevel?: (level: number) => void;
}

export interface RecordingSession {
  result: Promise<Recording>;
  stop(): void;
}

export function recordSyllable({ onPitch, onLevel }: RecordOptions = {}): RecordingSession {
  let stopNow: () => void = () => {};
  const result = new Promise<Recording>((resolve, reject) => {
    const status = micStatus();
    if (status !== 'ok') return reject(status);

    navigator.mediaDevices
      .getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: true } })
      .then((stream) => {
        const ctx = new AudioContext();
        void ctx.resume();
        const source = ctx.createMediaStreamSource(stream);
        // ScriptProcessor is deprecated but still the one capture path every
        // mobile browser (including iOS Safari) supports without extra files.
        const proc = ctx.createScriptProcessor(2048, 1, 1);
        const mute = ctx.createGain();
        mute.gain.value = 0;
        source.connect(proc);
        proc.connect(mute);
        mute.connect(ctx.destination);

        const gate = new SpeechGate(ctx.sampleRate);
        let finished = false;

        const finish = () => {
          if (finished) return;
          finished = true;
          window.clearTimeout(limit);
          proc.disconnect();
          source.disconnect();
          stream.getTracks().forEach((tr) => tr.stop());
          void ctx.close();
          resolve({ samples: gate.samples(), sampleRate: ctx.sampleRate });
        };
        stopNow = finish;
        // iPhone may hand over a microphone that never delivers sound (a call, another app).
        const limit = window.setTimeout(finish, LONGEST_MS + 1500);

        proc.onaudioprocess = (e) => {
          if (finished) return;
          const data = new Float32Array(e.inputBuffer.getChannelData(0));
          const level = loudness(data);
          const state = gate.push(data);
          // By ear, not by sample: a quiet microphone must still move the meter.
          onLevel?.(Math.max(0, Math.min(1, 1 + Math.log10(level * 5 || 1e-9) / 1.8)));
          onPitch?.(gate.isVoice(level) ? detectPitch(data, ctx.sampleRate) : null);
          if (state === 'done') finish();
        };
      })
      .catch((err: unknown) => {
        const name = err instanceof DOMException ? err.name : '';
        reject(name === 'NotAllowedError' || name === 'SecurityError' ? 'denied' : 'unavailable');
      });
  });
  return { result, stop: () => stopNow() };
}
