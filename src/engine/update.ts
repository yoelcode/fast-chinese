/**
 * New versions of the installed app. The browser only looks for one on a cold
 * start, and a phone keeps an installed app asleep for days, so the app also
 * looks each time it comes back to the front. A new version is downloaded in
 * full, waits, and starts when the learner says so: never in mid-lesson.
 *
 * It uses the browser's own events: the helper of vite-plugin-pwa did not
 * report versions found while the app was open.
 */
import { useSyncExternalStore } from 'react';

let registration: ServiceWorkerRegistration | undefined;
let ready = false;
const listeners = new Set<() => void>();

/** Notices a version that has finished downloading. */
function track(worker: ServiceWorker | null): void {
  if (!worker) return;
  const look = () => {
    // Without a controller this is the first install, not an update.
    if (worker.state !== 'installed' || !navigator.serviceWorker.controller) return;
    ready = true;
    listeners.forEach((l) => l());
  };
  worker.addEventListener('statechange', look);
  look();
}

async function start(): Promise<void> {
  const r = await navigator.serviceWorker.register('./sw.js', { scope: './' });
  registration = r;
  r.addEventListener('updatefound', () => track(r.installing));
  track(r.installing);
  track(r.waiting);
}

if (import.meta.env.PROD && typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
  void start().catch(() => undefined); // the app works without it, only not offline
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') void registration?.update().catch(() => undefined);
  });
}

/** True once a new version is downloaded and waiting. */
export function useUpdateReady(): boolean {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => ready,
  );
}

export type UpdateCheck = 'latest' | 'downloading' | 'failed';

/** Looks for a new version now. */
export async function checkForUpdate(): Promise<UpdateCheck> {
  if (!registration) return 'failed';
  try {
    await registration.update();
  } catch {
    return 'failed'; // no connection
  }
  return registration.installing || registration.waiting ? 'downloading' : 'latest';
}

/** Starts the version that is waiting. Progress is kept. */
export function applyUpdate(): void {
  const reload = () => window.location.reload();
  navigator.serviceWorker.addEventListener('controllerchange', reload, { once: true });
  window.setTimeout(reload, 4000); // in case the browser never says it changed
  registration?.waiting?.postMessage({ type: 'SKIP_WAITING' });
}
