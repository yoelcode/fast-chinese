import { existsSync, readdirSync, statSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { clipName } from '../engine/clips';
import { charSyllables } from '../engine/pinyin';
import { audioTexts } from './audioTexts';
import { hanziChars, loadEssentials } from './index';

await loadEssentials();
const texts = audioTexts();
const dir = 'public/audio';

describe('recorded voice', () => {
  it('knows how to say every character of every text', () => {
    const broken = texts.filter((t) => t.syllables.length !== hanziChars(t.text).length || charSyllables(t.text, t.syllables.join(' ')).join() !== t.syllables.join());
    expect(broken).toEqual([]);
  });

  it('has a clip for every text (scripts/make-audio.py records the missing ones)', () => {
    const missing = texts.filter((t) => !existsSync(`${dir}/${clipName(t.text)}.mp3`));
    expect(missing.map((t) => `${t.text} (${t.from})`)).toEqual([]);
  });

  it('has no empty clip and none left over', () => {
    const wanted = new Set(texts.map((t) => `${clipName(t.text)}.mp3`));
    const files = readdirSync(dir);
    expect(files.filter((f) => !wanted.has(f))).toEqual([]);
    expect(files.filter((f) => statSync(`${dir}/${f}`).size < 1500)).toEqual([]);
  });
});
