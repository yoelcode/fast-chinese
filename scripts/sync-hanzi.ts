/**
 * Copies stroke-order data for every character used in the lessons from
 * `hanzi-writer-data` into public/hanzi/<codepoint-hex>.json, so the app can
 * animate and quiz characters offline without shipping all 9,000 of them.
 * Runs automatically before `dev` and `build`.
 */
import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { hanziChars, items, lessons } from '../src/content/index.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const source = join(root, 'node_modules', 'hanzi-writer-data');
const target = join(root, 'public', 'hanzi');

const chars = new Set<string>();
for (const item of items) for (const ch of hanziChars(item.hanzi)) chars.add(ch);
for (const lesson of lessons) for (const ch of lesson.write ?? []) chars.add(ch);

mkdirSync(target, { recursive: true });
const wanted = new Set<string>();
const missing: string[] = [];

for (const ch of chars) {
  const file = `${ch.codePointAt(0)!.toString(16)}.json`;
  const from = join(source, `${ch}.json`);
  if (!existsSync(from)) {
    missing.push(ch);
    continue;
  }
  wanted.add(file);
  copyFileSync(from, join(target, file));
}

for (const file of readdirSync(target)) {
  if (!wanted.has(file)) rmSync(join(target, file));
}

console.log(`sync-hanzi: ${wanted.size} characters → public/hanzi`);
if (missing.length > 0) {
  console.error(`sync-hanzi: no stroke data for ${missing.join(' ')}`);
  process.exit(1);
}
