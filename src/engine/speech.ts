/**
 * Audio in and out. Everything goes through this file so that the native
 * builds (Capacitor) can swap the Web Speech API for native plugins without
 * touching the screens. See docs/store-release.md.
 *
 * Speaking plays the recorded clip of a text (clips.ts). The device's own
 * Chinese voice is the fallback, for a text without a clip or without connection.
 */
import { playClip, preloadClips, stopClip, unlockClips } from './clips';
import { isInstalled, isIOS } from './platform';

export { preloadClips };

const synth: SpeechSynthesis | undefined = typeof window !== 'undefined' ? window.speechSynthesis : undefined;

let voice: SpeechSynthesisVoice | null = null;

const isChineseMainland = (v: SpeechSynthesisVoice) =>
  /^(zh|cmn)([-_](CN|Hans))?/i.test(v.lang) && !/HK|TW|yue/i.test(v.lang);

function pickVoice(): void {
  if (!synth) return;
  const zh = synth.getVoices().filter(isChineseMainland);
  // Prefer mainland Mandarin; among those prefer installed voices, then natural ones.
  voice =
    zh.find((v) => /CN/i.test(v.lang) && v.localService && /natural|xiaoxiao|google|tingting/i.test(v.name)) ??
    zh.find((v) => /CN/i.test(v.lang) && v.localService) ??
    zh.find((v) => /CN/i.test(v.lang)) ??
    zh[0] ??
    null;
}

if (synth) {
  pickVoice();
  // Older Android WebViews only support the property, not addEventListener.
  if (synth.addEventListener) synth.addEventListener('voiceschanged', pickVoice);
  else synth.onvoiceschanged = pickVoice;
}

/**
 * iOS only lets a page speak after speech was started from a tap. Call this in
 * the click handler that opens a session so the automatic audio that follows works.
 * Only done on iOS: on Android a silent blank utterance can leave the speech
 * queue stuck, which silences everything that follows.
 */
export function primeSpeech(): void {
  unlockClips();
  if (!synth || !isIOS || synth.speaking || synth.pending) return;
  const u = new SpeechSynthesisUtterance('\u3002'); // "。": a pause, not a sound
  u.volume = 0;
  u.lang = 'zh-CN';
  keep(u);
  synth.speak(u);
}

export function canSpeak(): boolean {
  return !!synth;
}

/** The rate `speak` treats as normal: a recorded clip plays as recorded. */
export const NORMAL_RATE = 0.85;

/** What happened the last time the app tried to speak. Shown in Profile → audio test. */
export type SpeakOutcome = 'ok' | 'unsupported' | 'no-start' | `error:${string}`;

let lastOutcome: SpeakOutcome | null = null;
let lastSource: 'clip' | 'device' | null = null;

/**
 * Chrome garbage-collects an utterance that nothing references, and then its
 * events never fire. Keep the ones in flight alive.
 */
const inFlight = new Set<SpeechSynthesisUtterance>();
function keep(u: SpeechSynthesisUtterance): void {
  inFlight.add(u);
  const drop = () => inFlight.delete(u);
  u.addEventListener('end', drop);
  u.addEventListener('error', drop);
  window.setTimeout(drop, 20_000);
}

/** Time to wait for the engine to start talking before we assume it is stuck. */
const START_TIMEOUT_MS = 2500;

let generation = 0;

function attempt(text: string, rate: number, withVoice: boolean, gen: number): Promise<SpeakOutcome> {
  return new Promise((resolve) => {
    if (!synth) return resolve('unsupported');
    const u = new SpeechSynthesisUtterance(text);
    u.lang = voice?.lang.replace('_', '-') ?? 'zh-CN';
    u.rate = rate;
    u.volume = 1;
    if (withVoice && voice) {
      try {
        u.voice = voice;
      } catch {
        return resolve('error:voice-rejected');
      }
    }
    let started = false;
    let done = false;
    const finish = (o: SpeakOutcome) => {
      if (done) return;
      done = true;
      window.clearTimeout(watchdog);
      resolve(o);
    };
    u.onstart = () => {
      started = true;
    };
    u.onend = () => finish('ok');
    // 'interrupted' and 'canceled' mean we stopped it ourselves on purpose.
    u.onerror = (e) => finish(e.error === 'interrupted' || e.error === 'canceled' ? 'ok' : `error:${e.error}`);
    // Some engines (seen on Android) swallow an utterance without any event.
    const watchdog = window.setTimeout(() => {
      if (!started) finish(gen === generation ? 'no-start' : 'ok');
    }, START_TIMEOUT_MS);
    keep(u);
    try {
      synth.resume(); // Chrome can be left paused after the tab was in the background.
      synth.speak(u);
    } catch {
      finish('error:speak-threw');
    }
  });
}

/**
 * Says Chinese text aloud. Resolves when finished, failed or unsupported, with
 * what happened. Never rejects.
 */
export async function speakChecked(text: string, rate = NORMAL_RATE): Promise<SpeakOutcome> {
  const gen = ++generation;
  stopClip();
  const clip = await playClip(text, rate / NORMAL_RATE, () => gen === generation);
  if (clip === 'stopped' || gen !== generation) return 'ok'; // a newer call took over
  if (clip === 'ok' || clip === 'error:not-allowed') {
    lastSource = 'clip';
    return (lastOutcome = clip);
  }
  lastSource = 'device';
  return speakWithDevice(text, rate, gen);
}

async function speakWithDevice(text: string, rate: number, gen: number): Promise<SpeakOutcome> {
  if (!synth) {
    problemListeners.forEach((l) => l('unsupported'));
    return (lastOutcome = 'unsupported');
  }
  if (!voice) pickVoice();
  if (synth.speaking || synth.pending) {
    synth.cancel();
    // Chrome (desktop and Android) drops a speak() issued right after cancel().
    await new Promise((r) => window.setTimeout(r, 80));
    if (gen !== generation) return 'ok'; // a newer call took over
  }
  let outcome = await attempt(text, rate, true, gen);
  if (outcome !== 'ok' && gen === generation) {
    // Retry once letting the system pick the voice for zh-CN, after clearing the queue.
    synth.cancel();
    await new Promise((r) => window.setTimeout(r, 80));
    if (gen !== generation) return 'ok';
    outcome = await attempt(text, rate, false, gen);
  }
  if (gen === generation) {
    lastOutcome = outcome;
    // 'not-allowed' is an automatic play the browser blocked before any tap; the button still works.
    if (outcome !== 'ok' && outcome !== 'error:not-allowed') problemListeners.forEach((l) => l(outcome));
  }
  return outcome;
}

/** Says Chinese text aloud. Resolves when finished (or immediately if unsupported). */
export function speak(text: string, rate = NORMAL_RATE): Promise<void> {
  return speakChecked(text, rate).then(() => undefined);
}

export function stopSpeaking(): void {
  generation++;
  stopClip();
  synth?.cancel();
}

const problemListeners = new Set<(o: SpeakOutcome) => void>();

/** Notifies when speech failed, so the interface can explain what to check. */
export function onSpeechProblem(listener: (o: SpeakOutcome) => void): () => void {
  problemListeners.add(listener);
  return () => problemListeners.delete(listener);
}

export interface SpeechInfo {
  supported: boolean;
  voices: number;
  chineseVoices: string[];
  chosen: string | null;
  lastOutcome: SpeakOutcome | null;
  /** Where the last sound came from: the recorded voice or the device's. */
  lastSource: 'clip' | 'device' | null;
}

/** A snapshot for the audio test in Profile. */
export function speechInfo(): SpeechInfo {
  if (!synth) return { supported: false, voices: 0, chineseVoices: [], chosen: null, lastOutcome, lastSource };
  if (!voice) pickVoice();
  const all = synth.getVoices();
  return {
    supported: true,
    voices: all.length,
    chineseVoices: all.filter(isChineseMainland).map((v) => `${v.name} (${v.lang}${v.localService ? '' : ', online'})`),
    chosen: voice ? voice.name : null,
    lastOutcome,
    lastSource,
  };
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

/**
 * Speech recognition needs browser support and a secure context (https or localhost).
 * An iPhone app on the Home Screen has the interface but not the service behind
 * it, so it would listen for ever (WebKit bug 225298).
 */
export function canRecognize(): boolean {
  if (isIOS && isInstalled()) return false;
  return !!recognitionCtor() && typeof window !== 'undefined' && window.isSecureContext;
}

export type ListenError = 'denied' | 'nothing' | 'unavailable';

export interface ListenSession {
  /** Resolves with every transcript alternative the recogniser produced. */
  result: Promise<string[]>;
  stop(): void;
}

const LISTEN_LIMIT_MS = 12_000;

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
    // Some browsers start listening, never hear back from their service and never end.
    const limit = window.setTimeout(() => {
      rec.stop();
      window.setTimeout(() => reject('unavailable' satisfies ListenError), 1500);
    }, LISTEN_LIMIT_MS);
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
      window.clearTimeout(limit);
      heard = heard.filter(Boolean);
      if (heard.length > 0) resolve(heard);
      else reject(failed ?? ('nothing' satisfies ListenError));
    };
    try {
      rec.start();
    } catch {
      window.clearTimeout(limit);
      reject('unavailable' satisfies ListenError);
    }
  });

  return { result, stop: () => rec.stop() };
}
