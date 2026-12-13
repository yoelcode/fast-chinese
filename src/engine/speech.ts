/**
 * Audio in and out. Everything goes through this file so that the native
 * builds (Capacitor) can swap the Web Speech API for native plugins without
 * touching the screens. See docs/STORE_RELEASE.md.
 */

const synth: SpeechSynthesis | undefined = typeof window !== 'undefined' ? window.speechSynthesis : undefined;

let voice: SpeechSynthesisVoice | null = null;

function pickVoice(): void {
  if (!synth) return;
  const all = synth.getVoices();
  const zh = all.filter((v) => /^zh([-_](CN|Hans))?/i.test(v.lang) && !/HK|TW|yue/i.test(v.lang));
  // Prefer mainland Mandarin; among those prefer natural/online voices.
  voice =
    zh.find((v) => /zh[-_]CN/i.test(v.lang) && /natural|xiaoxiao|google/i.test(v.name)) ??
    zh.find((v) => /zh[-_]CN/i.test(v.lang)) ??
    zh[0] ??
    null;
}

const voiceListeners = new Set<() => void>();

if (synth) {
  pickVoice();
  synth.addEventListener?.('voiceschanged', () => {
    pickVoice();
    voiceListeners.forEach((l) => l());
  });
}

/** Voices load asynchronously in most browsers; subscribe to know when they arrive. */
export function onVoicesChanged(listener: () => void): () => void {
  voiceListeners.add(listener);
  return () => voiceListeners.delete(listener);
}

/**
 * iOS only lets a page speak after speech was started from a tap. Call this in
 * the click handler that opens a session so the automatic audio that follows works.
 */
export function primeSpeech(): void {
  if (!synth || synth.speaking) return;
  const u = new SpeechSynthesisUtterance(' ');
  u.volume = 0;
  u.lang = 'zh-CN';
  synth.speak(u);
}

export function canSpeak(): boolean {
  return !!synth;
}

export function hasChineseVoice(): boolean {
  if (!voice) pickVoice();
  return !!voice;
}

/** Says Chinese text aloud. Resolves when finished (or immediately if unsupported). */
export function speak(text: string, rate = 0.85): Promise<void> {
  return new Promise((resolve) => {
    if (!synth) return resolve();
    if (!voice) pickVoice();
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'zh-CN';
    if (voice) u.voice = voice;
    u.rate = rate;
    u.onend = () => resolve();
    u.onerror = () => resolve();
    synth.speak(u);
  });
}

export function stopSpeaking(): void {
  synth?.cancel();
}

// ── Speech recognition ──────────────────────────────────────

interface RecognitionResultLike {
  isFinal: boolean;
  length: number;
  [index: number]: { transcript: string };
}
interface RecognitionEventLike {
  results: { length: number; [index: number]: RecognitionResultLike };
}
interface RecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onresult: ((e: RecognitionEventLike) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}

function recognitionCtor(): (new () => RecognitionLike) | undefined {
  if (typeof window === 'undefined') return undefined;
  const w = window as unknown as Record<string, unknown>;
  return (w.SpeechRecognition ?? w.webkitSpeechRecognition) as (new () => RecognitionLike) | undefined;
}

/** Speech recognition needs browser support and a secure context (https or localhost). */
export function canRecognize(): boolean {
  return !!recognitionCtor() && typeof window !== 'undefined' && window.isSecureContext;
}

export type ListenError = 'denied' | 'nothing' | 'unavailable';

export interface ListenSession {
  /** Resolves with every transcript alternative the recogniser produced. */
  result: Promise<string[]>;
  stop(): void;
}

export function listen(): ListenSession {
  const Ctor = recognitionCtor();
  if (!Ctor) {
    return { result: Promise.reject<string[]>('unavailable' satisfies ListenError), stop: () => {} };
  }
  const rec = new Ctor();
  rec.lang = 'zh-CN';
  rec.interimResults = false;
  rec.maxAlternatives = 5;
  rec.continuous = false;

  const result = new Promise<string[]>((resolve, reject) => {
    let heard: string[] = [];
    let failed: ListenError | null = null;
    rec.onresult = (e) => {
      for (let i = 0; i < e.results.length; i++) {
        const r = e.results[i];
        for (let j = 0; j < r.length; j++) heard.push(r[j].transcript);
      }
    };
    rec.onerror = (e) => {
      failed = e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'denied' : e.error === 'no-speech' ? 'nothing' : 'unavailable';
    };
    rec.onend = () => {
      heard = heard.filter(Boolean);
      if (heard.length > 0) resolve(heard);
      else reject(failed ?? ('nothing' satisfies ListenError));
    };
    try {
      rec.start();
    } catch {
      reject('unavailable' satisfies ListenError);
    }
  });

  return { result, stop: () => rec.stop() };
}
