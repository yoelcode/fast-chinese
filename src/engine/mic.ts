/**
 * Microphone capture for the tone trainer. Records one syllable: starts
 * keeping audio when the learner begins to speak and stops after a short
 * silence or a time limit. Raw samples only; the analysis lives in pitch.ts.
 */
import { detectPitch } from './pitch';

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
  /** Hard limit for the whole recording. */
  maxMs?: number;
  /** Silence after speech that ends the recording. */
  tailMs?: number;
  /** Live pitch in Hz (null when unvoiced), about every 40 ms. */
  onPitch?: (hz: number | null) => void;
  /** Live loudness 0..1 for a level meter. */
  onLevel?: (level: number) => void;
}

export interface RecordingSession {
  result: Promise<Recording>;
  stop(): void;
}

const VOICE_RMS = 0.015;

export function recordSyllable({ maxMs = 2500, tailMs = 450, onPitch, onLevel }: RecordOptions = {}): RecordingSession {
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

        const chunks: Float32Array[] = [];
        const preroll: Float32Array[] = [];
        let heard = false;
        let silentMs = 0;
        let finished = false;
        const chunkMs = (2048 / ctx.sampleRate) * 1000;
        const started = performance.now();

        const finish = () => {
          if (finished) return;
          finished = true;
          window.clearTimeout(limit);
          proc.disconnect();
          source.disconnect();
          stream.getTracks().forEach((tr) => tr.stop());
          void ctx.close();
          const total = chunks.reduce((n, c) => n + c.length, 0);
          const samples = new Float32Array(total);
          let at = 0;
          for (const c of chunks) {
            samples.set(c, at);
            at += c.length;
          }
          resolve({ samples, sampleRate: ctx.sampleRate });
        };
        stopNow = finish;
        // iPhone may hand over a microphone that never delivers sound (a call, another app).
        const limit = window.setTimeout(finish, maxMs + 1500);

        proc.onaudioprocess = (e) => {
          if (finished) return;
          const data = new Float32Array(e.inputBuffer.getChannelData(0));
          let sum = 0;
          for (let i = 0; i < data.length; i++) sum += data[i] * data[i];
          const rms = Math.sqrt(sum / data.length);
          onLevel?.(Math.min(1, rms * 8));
          onPitch?.(rms > VOICE_RMS ? detectPitch(data.subarray(0, 1024), ctx.sampleRate) : null);

          if (!heard) {
            // Keep a little audio from just before the voice starts.
            preroll.push(data);
            if (preroll.length > 2) preroll.shift();
            if (rms > VOICE_RMS) {
              heard = true;
              chunks.push(...preroll);
            }
          } else {
            chunks.push(data);
            silentMs = rms > VOICE_RMS ? 0 : silentMs + chunkMs;
            if (silentMs >= tailMs) finish();
          }
          if (performance.now() - started > maxMs) finish();
        };
      })
      .catch((err: unknown) => {
        const name = err instanceof DOMException ? err.name : '';
        reject(name === 'NotAllowedError' || name === 'SecurityError' ? 'denied' : 'unavailable');
      });
  });
  return { result, stop: () => stopNow() };
}
