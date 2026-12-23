import type { Tone } from '../engine/pitch';
import type { StringKey } from '../i18n/ui';

/**
 * What to change after a wrong tone. A second tone taken for a third already
 * ends in a rise, so "start in the middle and rise" would not name the mistake.
 */
export const toneHint = (target: Tone, heard: Tone): StringKey => (target === 2 && heard === 3 ? 'trainerHint2Dip' : `trainerHint${target}`);
