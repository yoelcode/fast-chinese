/**
 * Generates the app icons (a cinnabar seal with 中) into public/icons.
 * The character is drawn from stroke outlines, not from a font, so the result
 * is identical on every machine. Run with `npm run icons` after changing it.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'public', 'icons');
mkdirSync(out, { recursive: true });

const CHAR = '中';
const RED = '#c8372d';
const { strokes } = JSON.parse(readFileSync(join(root, 'node_modules', 'hanzi-writer-data', `${CHAR}.json`), 'utf8'));

/**
 * @param {number} glyph  size of the character relative to the canvas (0–1)
 * @param {number} radius corner radius of the background (0 = full bleed square)
 */
function svg(glyph, radius) {
  const size = 1024;
  const scale = glyph;
  const offset = (size * (1 - scale)) / 2;
  // hanzi-writer data lives in a 1024 box with the y axis pointing up and a 900 baseline.
  const paths = strokes.map((d) => `<path d="${d}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" rx="${radius}" fill="${RED}"/>
  <g fill="#fff" transform="translate(${offset} ${offset}) scale(${scale}) translate(0 900) scale(1 -1)">${paths}</g>
</svg>`;
}

const rounded = svg(0.62, 230);
const square = svg(0.62, 0);
const maskable = svg(0.5, 0);

writeFileSync(join(out, 'icon.svg'), rounded);
await sharp(Buffer.from(rounded)).resize(192, 192).png().toFile(join(out, 'icon-192.png'));
await sharp(Buffer.from(rounded)).resize(512, 512).png().toFile(join(out, 'icon-512.png'));
await sharp(Buffer.from(maskable)).resize(512, 512).png().toFile(join(out, 'icon-maskable-512.png'));
await sharp(Buffer.from(square)).resize(180, 180).png().toFile(join(out, 'apple-touch-icon.png'));
// 1024 master for the App Store / Play Store listings and Capacitor asset generation.
await sharp(Buffer.from(square)).resize(1024, 1024).png().toFile(join(out, 'icon-1024.png'));

console.log('make-icons: wrote public/icons');
