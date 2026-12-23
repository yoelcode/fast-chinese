/**
 * Recorded voice: one MP3 per Chinese text, made by scripts/make-audio.py and
 * served from public/audio/. Only speech.ts uses this file; it falls back to
 * the device voice when a clip is missing or cannot be fetched.
 */

/** Raise it whenever clips are recorded again, so installed apps drop the old ones. */
export const AUDIO_VERSION = 1;

/** File name of a text's clip: its characters as hexadecimal code points. */
export function clipName(text: string): string {
  return Array.from(text.trim(), (ch) => ch.codePointAt(0)!.toString(16).padStart(4, '0')).join('');
}

export function clipUrl(text: string): string {
  return `audio/${clipName(text)}.mp3?v=${AUDIO_VERSION}`;
}

export type ClipOutcome = 'ok' | 'missing' | 'stopped' | `error:${string}`;

/** Clips kept in memory. About 10 kB each, so this stays under 2 MB. */
const KEEP = 160;
const loaded = new Map<string, Promise<string | null>>();

/** The clip as an object URL, or null when there is none (or no connection). */
function load(text: string): Promise<string | null> {
  const known = loaded.get(text);
  if (known) return known;
  const pending = fetch(clipUrl(text))
    .then(async (res) => {
      // A static host may answer an unknown path with the app's own page.
      if (!res.ok || !/^audio\//.test(res.headers.get('content-type') ?? '')) return null;
      return URL.createObjectURL(await res.blob());
    })
    .catch(() => null)
    .then((url) => {
      if (!url) loaded.delete(text); // try again next time: the connection may be back
      return url;
    });
  loaded.set(text, pending);
  if (loaded.size > KEEP) {
    const [oldest, url] = loaded.entries().next().value!;
    loaded.delete(oldest);
    void url.then((u) => u && window.setTimeout(() => URL.revokeObjectURL(u), 10_000));
  }
  return pending;
}

/** Fetches clips ahead of time so they play at once, and offline from then on. */
export function preloadClips(texts: string[]): void {
  if (typeof window === 'undefined') return;
  for (const text of new Set(texts)) void load(text);
}

/**
 * One element for everything: iOS only lets an element play on its own after
 * the learner's tap started it once.
 */
let player: HTMLAudioElement | null = null;
let unlocked = false;
let stopCurrent: (() => void) | null = null;

function element(): HTMLAudioElement {
  player ??= new Audio();
  return player;
}

/** 0.05 s of silence. */
const SILENCE = `data:audio/wav;base64,UklGRrQBAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YZABAACA${'gICA'.repeat(133)}`;

/** Call it inside a tap: from then on clips may play without one. */
export function unlockClips(): void {
  if (unlocked || typeof Audio === 'undefined') return;
  const el = element();
  if (!el.paused) return;
  el.src = SILENCE;
  el.play().then(
    () => (unlocked = true),
    () => {}, // not inside a tap yet
  );
}

export function stopClip(): void {
  stopCurrent?.();
}

/** Some WebKit builds do not play sound held in memory: from then on, play the file by its address. */
let byAddress = false;

/** Plays a text's clip. `speed` 1 is as recorded; slower keeps the pitch, so tones survive. */
export async function playClip(text: string, speed: number, isCurrent: () => boolean): Promise<ClipOutcome> {
  if (typeof Audio === 'undefined') return 'missing';
  const url = await load(text);
  if (!isCurrent()) return 'stopped';
  if (!url) return 'missing';
  const outcome = await playFrom(byAddress ? clipUrl(text) : url, speed);
  if (outcome !== 'error:clip' || byAddress) return outcome;
  if (!isCurrent()) return 'stopped';
  const second = await playFrom(clipUrl(text), speed);
  byAddress = second === 'ok';
  return second;
}

/** A clip that has not started by then never will (seen offline in WebKit). */
const START_LIMIT_MS = 4000;

function playFrom(src: string, speed: number): Promise<ClipOutcome> {
  stopClip();
  const el = element();
  return new Promise((resolve) => {
    const finish = (outcome: ClipOutcome) => {
      if (stopCurrent !== stop) return;
      stopCurrent = null;
      window.clearTimeout(limit);
      el.onplaying = null;
      el.onended = null;
      el.onerror = null;
      resolve(outcome);
    };
    const stop = () => {
      el.pause();
      finish('stopped');
    };
    stopCurrent = stop;
    const limit = window.setTimeout(() => {
      el.pause();
      finish('error:clip');
    }, START_LIMIT_MS);
    el.onplaying = () => window.clearTimeout(limit);
    el.onended = () => finish('ok');
    el.onerror = () => finish('error:clip');
    el.src = src;
    el.preservesPitch = true;
    el.playbackRate = speed;
    el.play().then(
      () => (unlocked = true),
      (err: unknown) => finish(err instanceof DOMException && err.name === 'NotAllowedError' ? 'error:not-allowed' : 'error:clip'),
    );
  });
}
