/**
 * End-to-end smoke test: serves the production build, opens it in the Chrome or
 * Edge already installed on this machine, plays a whole lesson like a learner
 * would, visits every tab, and fails on any console error.
 * Screenshots land in .smoke/ for visual review.
 *
 *   npm run build && npm run smoke
 *   CHROME_PATH=/path/to/chrome npm run smoke     (custom browser)
 *   SMOKE_LANG=en npm run smoke                   (English interface)
 */
import { existsSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import { preview } from 'vite';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const shots = join(root, '.smoke');
const lang = process.env.SMOKE_LANG === 'en' ? 'en' : 'es';
const scheme = process.env.SMOKE_SCHEME === 'dark' ? 'dark' : 'light';

const BROWSERS = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);

const executablePath = BROWSERS.find((p) => existsSync(p));
if (!executablePath) {
  console.error('smoke: no Chrome or Edge found. Set CHROME_PATH.');
  process.exit(2);
}
if (!existsSync(join(root, 'dist', 'index.html'))) {
  console.error('smoke: dist/ is missing. Run `npm run build` first.');
  process.exit(2);
}

rmSync(shots, { recursive: true, force: true });
mkdirSync(shots, { recursive: true });

const server = await preview({ root, preview: { port: 4317, strictPort: false }, logLevel: 'silent' });
const url = server.resolvedUrls.local[0];
// CI runners (GitHub Actions on Ubuntu) do not allow Chrome's sandbox.
const sandbox = process.env.CI ? ['--no-sandbox'] : [];
const browser = await puppeteer.launch({ executablePath, headless: true, args: ['--mute-audio', `--lang=${lang}`, ...sandbox] });

const problems = [];
/** What the learner was looking at when it crashed. */
const screenText = async () => {
  const page = (await browser.pages()).at(-1);
  return page?.evaluate(() => document.body.innerText.slice(0, 300)).catch(() => 'unreadable');
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let failed = false;

try {
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: scheme }]);
  await page.evaluateOnNewDocument((l) => {
    Object.defineProperty(navigator, 'language', { get: () => l });
  }, lang);
  page.on('console', (m) => {
    if (m.type() === 'error') problems.push(`console: ${m.text()}`);
  });
  page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
  page.on('requestfailed', (r) => {
    const reason = r.failure()?.errorText;
    // Going on before a voice clip has loaded cancels it, as it should. Any other failure counts.
    if (r.url().startsWith('blob:') && reason === 'net::ERR_ABORTED') return;
    problems.push(`request failed (${reason}): ${r.url()}`);
  });
  page.on('response', (r) => {
    if (r.status() >= 400) problems.push(`HTTP ${r.status()}: ${r.url()}`);
  });

  let n = 0;
  const shot = async (name) => {
    await sleep(450);
    await page.screenshot({ path: join(shots, `${String(++n).padStart(2, '0')}-${name}.png`) });
  };
  const has = (sel) => page.$(sel).then(Boolean);
  const click = async (sel) => {
    await page.waitForSelector(sel, { timeout: 5000 });
    await page.click(sel);
    await sleep(120);
  };
  const check = (ok, message) => {
    if (!ok) problems.push(`check failed: ${message}`);
  };

  /** Plays the open session to the end. Returns the step kinds seen. */
  const play = async (label) => {
    const seen = new Set();
    // Random answers mean many retries: allow long sessions.
    for (let guard = 0; guard < 600; guard++) {
      if (await has('.complete')) break;
      if (await has('.feedback .btn-primary')) {
        await click('.feedback .btn-primary');
        continue;
      }
      const kind = await page.evaluate(() => {
        const body = document.querySelector('.step-body');
        return [...(body?.classList ?? [])].find((c) => c.startsWith('step-') && c !== 'step-body')?.slice(5) ?? null;
      });
      if (!kind) {
        await sleep(100);
        continue;
      }
      if (!seen.has(kind)) {
        seen.add(kind);
        if (kind === 'write') {
          await page.waitForSelector('.stroke-host svg', { timeout: 5000 });
          await sleep(600);
          check(!(await has('.stroke-fallback')), 'stroke data failed to load');
        }
        await shot(`${label}-${kind}`);
      }
      if (kind === 'tip' || kind === 'teach') {
        await click('.step-footer .btn-primary');
      } else if (kind === 'choose' || kind === 'tone') {
        const options = await page.$$('.option:not(:disabled)');
        await options[Math.floor(Math.random() * options.length)].click();
        await sleep(150);
        if (!seen.has(`${kind}-feedback`)) {
          seen.add(`${kind}-feedback`);
          await shot(`${label}-${kind}-feedback`);
        }
      } else if (kind === 'build') {
        for (const tile of await page.$$('.build-bank .tile:not(:disabled)')) await tile.click();
        await click('.step-footer .btn-primary');
      } else if (kind === 'write') {
        await click('.step-footer .btn-ghost');
      } else if (kind === 'type') {
        // A wrong answer: the step comes back later, which exercises the retry path too.
        await page.type('.type-input', 'xx');
        await click('.step-footer .btn-primary');
        if (!seen.has('type-feedback')) {
          seen.add('type-feedback');
          await shot(`${label}-type-feedback`);
        }
      } else if (kind === 'dialogue') {
        // Lines are spoken one by one; the replies appear at the gap.
        await page.waitForSelector('.dialogue-options .option:not(:disabled)', { timeout: 20000 });
        if (!seen.has('dialogue-gap')) {
          seen.add('dialogue-gap');
          await shot(`${label}-dialogue-gap`);
        }
        const options = await page.$$('.dialogue-options .option:not(:disabled)');
        await options[Math.floor(Math.random() * options.length)].click();
        await sleep(150);
        check(await has('.bubble-gap:not(.is-blank)'), 'dialogue gap not filled after answering');
        if (!seen.has('dialogue-feedback')) {
          seen.add('dialogue-feedback');
          await shot(`${label}-dialogue-feedback`);
        }
      } else if (kind === 'roleplay') {
        // No microphone here: look at each answer and go on, like a learner who needs help.
        await click('.step-footer .btn-primary');
        for (let turn = 0; turn < 8 && !(await has('.roleplay-result')); turn++) {
          await page.waitForSelector('.roleplay-turn, .roleplay-result', { timeout: 20000 });
          if (await has('.roleplay-result')) break;
          if (turn === 0) await shot(`${label}-roleplay-turn`);
          await click('.roleplay-turn .footer-row .btn');
          if (turn === 0) await shot(`${label}-roleplay-answer`);
          await click('.roleplay-turn .footer-row .btn');
        }
        check(await has('.roleplay-result'), 'role-play never reached its end');
        await shot(`${label}-roleplay-end`);
        await click('.step-footer .btn-primary');
      } else if (kind === 'speak') {
        await click('.footer-row .btn-ghost');
      } else if (kind === 'match') {
        for (let tries = 0; tries < 60; tries++) {
          const left = await page.$('.match-col:first-child .match-cell:not(:disabled)');
          if (!left) break;
          const rights = await page.$$('.match-col:last-child .match-cell:not(:disabled)');
          await left.click();
          await rights[tries % rights.length].click();
          await sleep(650);
        }
      }
      await sleep(80);
    }
    if (!(await has('.complete'))) await shot(`${label}-stuck`);
    check(await has('.complete'), `${label} never reached the completion screen`);
    return seen;
  };

  // Onboarding
  await page.goto(url, { waitUntil: 'networkidle0' });
  await shot('onboarding');
  await click('.onboarding .btn-primary');
  await shot('home');

  // First lesson, start to finish
  await click('.lesson.is-current');
  await shot('lesson-sheet');
  await click('.sheet .btn-primary');
  const first = await play('lesson1');
  for (const kind of ['tip', 'teach', 'choose', 'tone', 'match']) check(first.has(kind), `lesson 1 has no ${kind} step`);
  await shot('complete');

  // The reward opens the unlocked history card
  await click('.unlock-card');
  check(await page.waitForSelector('.story', { timeout: 5000 }).then(Boolean, () => false), 'history card did not open');
  await shot('history-card');
  await click('.sheet .btn-primary');
  await shot('history');

  // Second lesson covers building, writing and speaking; the fourth, a dialogue; the fifth, a role-play
  await click('.tab:nth-child(1)');
  check((await page.$$('.lesson.is-done')).length === 1, 'lesson 1 not marked done');
  await shot('home-after');
  for (const lessonLabel of ['lesson2', 'lesson3', 'lesson4', 'lesson5']) {
    await click('.lesson.is-current');
    await click('.sheet .btn-primary');
    const seen = await play(lessonLabel);
    if (lessonLabel === 'lesson2') check(seen.has('build') && seen.has('speak'), 'lesson 2 lacks build/speak steps');
    if (lessonLabel === 'lesson3') check(seen.has('write'), 'lesson 3 lacks a write step');
    if (lessonLabel === 'lesson4') check(seen.has('dialogue'), 'lesson 4 lacks a dialogue step');
    if (lessonLabel === 'lesson5') check(seen.has('roleplay'), 'lesson 5 lacks its role-play');
    await click('.complete .step-footer .btn-primary');
  }

  // Graded reading unlocked by lesson 3: text, translation, word sheet, questions, reward
  await click('.lesson-reading:not(.is-locked)');
  check(await page.waitForSelector('.reader-line', { timeout: 5000 }).then(Boolean, () => false), 'reading did not open');
  await shot('reading');
  await click('.reader-tools .chip:nth-child(2)');
  check(await has('.reader-translation'), 'translation toggle did nothing');
  await click('.reader-word');
  check(await has('.reader-word-sheet'), 'word sheet did not open');
  await shot('reading-word');
  await click('.sheet .btn-ghost');
  await click('.reader .step-footer .btn-primary');
  for (let i = 0; i < 5 && (await has('.reader-quiz')); i++) {
    await click('.reader-quiz .option');
    if (i === 0) await shot('reading-question');
    await click('.feedback .btn-primary');
  }
  check(await has('.complete'), 'reading did not reach the reward screen');
  await shot('reading-complete');
  await click('.complete .step-footer .btn-primary');
  check(await has('.lesson-reading.is-done'), 'reading not marked done');

  // "I know this": a unit test (random answers, so it usually ends in "not yet")
  await click('.unit-test');
  await play('unit-test');
  await shot('unit-test-complete');
  await click('.complete .step-footer .btn-primary');

  // Review: make every card due, then run a session
  await page.evaluate(() => {
    const key = 'fast-chinese.progress.v1';
    const s = JSON.parse(localStorage.getItem(key));
    for (const c of Object.values(s.cards)) c.due = Date.now() - 1000;
    localStorage.setItem(key, JSON.stringify(s));
  });
  await page.reload({ waitUntil: 'networkidle0' });
  await click('.tab:nth-child(2)');
  check(await has('.review-count'), 'no due cards shown');
  await shot('review');
  await click('.review-hero .btn-primary');
  await play('review');
  await shot('review-complete');
  await click('.complete .step-footer .btn-primary');

  await click('.tab:nth-child(2)');
  await shot('review-after');

  // Practice tools: the tone trainer, then the phrasebook search and its show-it card
  await click('.tool-card');
  check(await page.waitForSelector('.contour-chart', { timeout: 5000 }).then(Boolean, () => false), 'tone trainer did not open');
  await shot('trainer');
  await click('.session-head .icon-btn');
  await page.type('.search', lang === 'en' ? 'hello' : 'hola');
  check((await page.$$('.bank-row')).length >= 1, 'phrasebook search found nothing');
  await click('.bank-row');
  await click('.sheet .btn-primary');
  check(await has('.show-card'), 'show-it card did not open');
  await shot('show-it');
  await click('.show-card');

  // Essentials: the coverage card, the screen and its sheets, a learning session with its coverage gain, then practice
  check(
    await page.waitForFunction(() => /\d/.test(document.querySelector('.essentials-card-num')?.textContent ?? ''), { timeout: 5000 }).then(Boolean, () => false),
    'essentials card shows no coverage',
  );
  await click('.essentials-card');
  check(await page.waitForSelector('.coverage-hero', { timeout: 5000 }).then(Boolean, () => false), 'essentials screen did not open');
  check(await has('.coverage-bar[role="progressbar"][aria-valuenow]'), 'coverage bar has no progressbar value');
  await shot('essentials');
  await click('.essentials .session-head .icon-btn:last-child');
  check(await has('.sheet'), 'coverage info sheet did not open');
  await shot('essentials-info');
  await click('.sheet .btn-primary');
  await click('.word-tile:not(.is-known)');
  check(await has('.essential-example'), 'essentials word sheet has no example');
  await shot('essentials-word');
  await click('.sheet .btn-ghost');
  await click('.coverage-hero .btn-primary');
  const essentialSteps = await play('essentials');
  for (const kind of ['teach', 'choose', 'build']) check(essentialSteps.has(kind), `essentials session has no ${kind} step`);
  check(await has('.coverage-gain'), 'essentials Complete screen has no coverage gain');
  await sleep(1400); // let the count-up finish
  await shot('essentials-complete');
  await click('.complete .step-footer .btn-primary');
  check(await page.waitForSelector('.coverage-hero', { timeout: 5000 }).then(Boolean, () => false), 'did not return to the essentials screen');
  await shot('essentials-after');
  if (await has('.coverage-hero .btn-ghost')) {
    await click('.coverage-hero .btn-ghost');
    await play('essentials-review');
    await click('.complete .step-footer .btn-primary');
  } else {
    check(false, '"Practise the essentials" is missing');
  }
  await click('.essentials .session-head .icon-btn:first-child');

  await click('.tab:nth-child(4)');
  await shot('profile');
  // The voice is the recorded one, not the device's
  await click('#audio-test .row-btn');
  await page.waitForFunction(() => document.querySelectorAll('.audio-report p').length > 1, { timeout: 15000 }).catch(() => {});
  const report = await page.$eval('.audio-report', (el) => el.textContent).catch(() => '');
  check(/grabada para la app|recorded for the app/.test(report), `the recorded voice did not play: ${report}`);

  // Wide screen
  await page.setViewport({ width: 1280, height: 800, deviceScaleFactor: 1 });
  await click('.tab:nth-child(1)');
  await shot('desktop-home');

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  check(!overflow, 'page scrolls horizontally');
} catch (err) {
  failed = true;
  console.error('smoke: crashed —', err);
  problems.push(`crashed: ${err?.message ?? err}`, `screen: ${await screenText()}`);
} finally {
  await browser.close();
  await new Promise((r) => server.httpServer.close(r));
}

if (problems.length > 0 || failed) {
  console.error(`smoke: FAILED (${lang}, ${scheme})`);
  for (const p of [...new Set(problems)]) console.error('  - ' + p);
  // On GitHub, also as annotations: they can be read without signing in, unlike the log.
  if (process.env.GITHUB_ACTIONS) for (const p of [...new Set(problems)].slice(0, 9)) console.log(`::error title=smoke (${lang}, ${scheme})::${p.replaceAll('\n', ' ')}`);
  process.exit(1);
}
console.log(`smoke: OK (${lang}, ${scheme}) — screenshots in .smoke/`);
