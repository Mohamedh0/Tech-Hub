import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:4390/';
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'msedge' });
try {
  const p = await browser.newPage();
  const errors = [];
  p.on('pageerror', (err) => errors.push(err.message));
  await p.route('**/*', (route) =>
    route.request().url().startsWith(base) ? route.continue() : route.abort(),
  );
  const license = await p.request.get(base + 'runtime/vendor/mermaid-11.17.2/LICENSE.txt');
  assert.equal(license.status(), 200);
  assert.match(await license.text(), /MIT License/i);
  const missing = await p.goto(base + 'missing/page/');
  assert.equal(missing.status(), 404);
  assert.equal(await p.locator('h1').innerText(), 'Page not found');
  await p.getByText('Browse courses', { exact: true }).click();
  await p.waitForSelector('.course');
  await p.goto(base + 'roadmaps/#lp-backend-systems');
  await p.waitForSelector('[data-route="lp-backend-systems"]:visible');
  await p.goto(base + 'flashcards/#os2');
  await p.waitForSelector('[data-card="os2"]:visible');
  await p.goto(base + 'learn/python/py-01/');
  const editor = p.getByLabel('Example code');
  await editor.fill(
    "import sqlite3\nwith sqlite3.connect(':memory:') as db:\n    print('SQLite result', db.execute('SELECT 6 * 7').fetchone()[0])",
  );
  await p.getByText('Run code', { exact: true }).click();
  await p
    .waitForSelector('.results:has-text("SQLite result 42")', { timeout: 45000 })
    .catch(async (e) => {
      console.error(await p.locator('.results').allTextContents());
      throw e;
    });
  assert.deepEqual(errors, []);
  console.log('404 recovery, direct links and offline SQLite passed.');
} finally {
  await browser.close();
}
