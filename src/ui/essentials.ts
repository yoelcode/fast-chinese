import { useSyncExternalStore } from 'react';
import { essentialsStatus, onEssentialsChange } from '../content';

/**
 * Loading state of the Essentials content. 'ready' once its items resolve;
 * 'failed' (offline before it was cached) lets screens go on without them.
 */
export function useEssentials(): ReturnType<typeof essentialsStatus> {
  return useSyncExternalStore(onEssentialsChange, essentialsStatus);
}

/** True when nothing is left to wait for: loaded, or given up. */
export function useEssentialsSettled(): boolean {
  const status = useEssentials();
  return status === 'ready' || status === 'failed';
}
