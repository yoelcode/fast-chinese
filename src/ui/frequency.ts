import { useEffect, useState } from 'react';
import { frequencyIfLoaded, loadFrequency, type FrequencyTable } from '../engine/essentials';

/** The frequency table, or null for the moment it takes the lazy chunk to arrive. */
export function useFrequency(): FrequencyTable | null {
  const [table, setTable] = useState(frequencyIfLoaded);
  useEffect(() => {
    if (table) return;
    let alive = true;
    loadFrequency().then(
      (t) => alive && setTable(t),
      () => {
        /* offline and not cached yet: the coverage stays a placeholder */
      },
    );
    return () => {
      alive = false;
    };
  }, [table]);
  return table;
}
