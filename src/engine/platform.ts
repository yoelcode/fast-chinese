/** What kind of device the app runs on, and whether it was installed. */

export const isIOS =
  typeof navigator !== 'undefined' &&
  (/iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));

/** Opened from its own icon on the Home Screen, not in a browser tab. */
export function isInstalled(): boolean {
  if (typeof window === 'undefined') return false;
  return (navigator as { standalone?: boolean }).standalone === true || !!window.matchMedia?.('(display-mode: standalone)').matches;
}
