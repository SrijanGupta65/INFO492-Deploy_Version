// E1 regression test: a task's status must never show (or save) an older value after you change it.
// Opens the app on sample data with a slow, queued "server" (?mock=1&lag=300), changes ONE task's status several
// times in a row, and checks after every change and while the reloads settle that
//   1. the status on screen is always the one just chosen, and
//   2. once everything has saved, the stored status is the last one chosen.
// Run: npm test   (needs Chrome; set CHROME_PATH if it is not found. Set OFFLINE_LIBS=<node_modules dir with react,
// react-dom, @babel/standalone> only when the machine cannot reach unpkg.com.)
import http from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { extname, join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png' };
const server = http.createServer((req, res) => {
  const p = join(root, decodeURIComponent(req.url.split('?')[0]).replace(/^\/$/, '/index.html'));
  if (!p.startsWith(root) || !existsSync(p)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[extname(p)] || 'application/octet-stream' }); res.end(readFileSync(p));
});
await new Promise(r => server.listen(0, r));
const port = server.address().port;

const LIBS = process.env.OFFLINE_LIBS;
const local = LIBS && {
  'react@18.3.1/umd/react.production.min.js': 'react/umd/react.production.min.js',
  'react-dom@18.3.1/umd/react-dom.production.min.js': 'react-dom/umd/react-dom.production.min.js',
  '@babel/standalone@7.29.0/babel.min.js': '@babel/standalone/babel.min.js',
};
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, channel: process.env.CHROME_PATH ? undefined : 'chrome', args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
if (local) await page.route('**/*', r => {
  const u = r.request().url(), hit = Object.keys(local).find(k => u.includes(k));
  if (hit) return r.fulfill({ path: join(LIBS, local[hit]), contentType: 'application/javascript' });
  if (/unpkg\.com|fonts\.g/.test(u)) return r.fulfill({ status: 200, body: '', contentType: 'text/css' });
  return r.continue();
});

const NAME = 'Select lead instructors', PROGRAM = 'prg_uw';
const sel = `select[aria-label="Status for ${NAME}"]`;
const uiStatus = () => page.evaluate(s => { const e = document.querySelector(s); return e ? e.value : null; }, sel);
const stored = () => page.evaluate(([n, p]) => JSON.parse(localStorage.getItem('nmu-launch-proto-db-v4')).Tasks.find(t => t.programId === p && t.name === n).status, [NAME, PROGRAM]);

await page.goto(`http://localhost:${port}/index.html?mock=1&lag=300`, { waitUntil: 'domcontentloaded' });
await page.waitForSelector(sel, { timeout: 30000 });

const failures = [];
let chosen = await uiStatus(), chosenAt = 0;
const CHANGES = ['Blocked', 'In progress', 'Not started', 'In progress', 'Blocked', 'Not started', 'In progress'];
// A short grace period after each choice lets the screen catch up; after that it must show the choice.
const watch = setInterval(async () => { const v = await uiStatus().catch(() => null); if (v && v !== chosen && Date.now() - chosenAt > 400) failures.push(`screen showed "${v}" after "${chosen}" was chosen`); }, 50);
for (const v of CHANGES) {
  chosen = v; chosenAt = Date.now();
  await page.selectOption(sel, v);
  await page.waitForTimeout(250);
}
await page.waitForTimeout(8000); // let every write and reload finish
clearInterval(watch);
const finalUi = await uiStatus(), finalStored = await stored();
if (finalUi !== chosen) failures.push(`final status on screen is "${finalUi}", expected "${chosen}"`);
if (finalStored !== chosen) failures.push(`saved status is "${finalStored}", expected "${chosen}"`);

await browser.close(); server.close();
const uniq = [...new Set(failures)];
if (uniq.length) { console.error('FAIL status-save\n - ' + uniq.join('\n - ')); process.exit(1); }
console.log(`PASS status-save: ${CHANGES.length} rapid changes, screen and saved value always matched "${chosen}" at the end`);
