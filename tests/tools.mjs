import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:4390/';
const data = JSON.parse(fs.readFileSync('.generated/catalog.json', 'utf8'));
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'msedge' });
try {
  const p = await browser.newPage();
  const errors = [];
  p.on('pageerror', (e) => {
    errors.push(e.message);
    console.log(e.message);
  });
  p.setDefaultTimeout(5000);
  const go = async (path) => {
    await p.goto(base + path);
    await p.waitForSelector('h1');
  };
  await go('learning/');
  const seed = {
    th_v4_stars: { st1: 'Old story' },
    th_v4_cards: ['os1'],
    th_v4_grind: ['lc1'],
    th_v4_resume: ['rc1'],
    th_python_v1: { 'py-01': { passed: true, quiz: true, due: 10, notes: 'Old note' } },
  };
  await p.evaluate(
    (s) => Object.entries(s).forEach(([k, v]) => localStorage.setItem(k, JSON.stringify(v))),
    seed,
  );
  await go('classic/#flashcards');
  assert.match(p.url(), /flashcards\//);
  assert.equal(await p.locator('#master,#deck input').count(), 0);
  await p.keyboard.press('Space');
  await p.waitForSelector('.answer:visible');
  await p.keyboard.press('ArrowRight');
  assert.equal(await p.locator('[data-card]:visible').count(), 1);
  await go('career/');
  assert.equal(await p.locator('#resume,input[type=checkbox]').count(), 0);
  await p.selectOption('#diff', 'Easy');
  assert.equal(await p.locator('.problem:visible:not([data-diff=Easy])').count(), 0);
  await p.locator('.tool-fold summary').first().click();
  assert.equal(await p.inputValue('[data-story=st1]'), 'Old story');
  await p.fill('[data-story=st1]', 'New story');
  await p.reload();
  assert.equal(await p.inputValue('[data-story=st1]'), 'New story');
  await go('review/');
  await p.waitForURL('**/practice/');
  await go('learn/analysis/da-00/');
  await p.locator('details:has(.challenge-form)>summary').first().click();
  await p.fill(
    '.challenge-form input',
    String(data.courses.find((c) => c.key === 'analysis').lessons[0].depth.result),
  );
  await p.click('.challenge-form .primary');
  assert.match(await p.innerText('.challenge-form [role=status]'), /Correct/);
  for (const c of data.courses.filter((c) => c.library)) {
    const response = await p.request.get(base + 'downloads/' + c.key + '.ipynb');
    assert(response.ok());
    assert((await response.json()).cells.length > c.lessons.length);
  }
  await go('learning/');
  assert.match(await p.innerText('#collection'), /New story/);
  assert.deepEqual(
    await p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('hub_studio_v1')))),
    ['stars'],
  );
  for (const [k, v] of Object.entries(seed))
    assert.deepEqual(await p.evaluate((k) => JSON.parse(localStorage.getItem(k)), k), v);
  await go('career/');
  assert.equal(await p.inputValue('[data-story=st1]'), 'New story');
  await go('classic/#article%3Adbms-01-modeling-normalization');
  assert.match(p.url(), /library\/dbms-01/);
  for (const width of [360, 768, 1024, 1440]) {
    await p.setViewportSize({ width, height: 850 });
    for (const path of [
      'practice/',
      'career/',
      'patterns/#pattern-4',
      'departments/#cs',
      'flashcards/',
      'review/',
      'learning/',
      'learn/analysis/',
      'learn/analysis/da-00/',
    ]) {
      await go(path);
      if (path.includes('patterns'))
        assert(await p.locator('#pattern-4').evaluate((el) => el.open));
      if (width === 768 && !(await p.locator('html.dark').count())) await p.click('#theme');
      if (await p.locator('progress,[role=progressbar]').count()) errors.push(path + ' bar');
      const x = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (x > 1) errors.push([path, width, x]);
    }
  }
  assert.deepEqual(errors, []);
  console.log('Study tools, notes, redirects, downloads and four widths passed.');
} finally {
  await browser.close();
}
