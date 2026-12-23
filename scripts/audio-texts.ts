/** Prints every text that needs a voice clip as JSON. Input of make-audio.py. */
import { audioTexts } from '../src/content/audioTexts.ts';
import { loadEssentials } from '../src/content/index.ts';

await loadEssentials();
process.stdout.write(JSON.stringify(audioTexts()));
