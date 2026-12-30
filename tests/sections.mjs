import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:4390/';
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'msedge' });
try {
  const p = await browser.newPage();
  const issues = [];
  p.setDefaultTimeout(4000);
  p.on('pageerror', (e) => {
    console.error(e.message);
    issues.push(e.message);
  });
  const article = 'library/se-01-sdlc-requirements-agile/';
  const labs = { attention: '#at-causal', lifecycle: '#lc-play', gpucalc: '#in-g', raglab: '#r-k' };
  for (const width of [375, 768, 1440]) {
    await p.setViewportSize({ width, height: 860 });
    await p.emulateMedia({ colorScheme: width === 768 ? 'dark' : 'light' });
    for (const route of [
      'roadmaps/',
      'library/',
      article,
      'labs/',
      'advice/',
      'learning/',
      ...Object.keys(labs).map((k) => 'labs/' + k + '/'),
    ]) {
      assert.equal((await p.goto(base + route)).status(), 200);
      const lab = route.split('/')[1];
      if (labs[lab]) {
        const control = p.locator(labs[lab]);
        if (!(await control.count())) {
          issues.push([route, await p.innerText('#simulation').then((s) => s.slice(0, 60))]);
          continue;
        }
        if (width === 1440) {
          if (['attention', 'lifecycle'].includes(lab)) await control.click();
          else await control.press('ArrowDown');
          assert.equal(await p.locator('#finish-lab').count(), 0);
          if (lab === 'raglab') {
            await p.fill('#r-bm', 'A, B, B');
            await p.fill('#r-vc', 'B, C');
            await control.press('Home');
            assert.match(await p.innerText('#r-out'), /1.50000/);
            assert.equal(await p.locator('#r-out article').count(), 3);
            await p.fill('#r-vc', '');
            await p.fill('#r-bm', '');
            assert.match(await p.innerText('#r-out'), /Enter a page/);
          }
        }
      }
      const overflow = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (overflow > 1) {
        console.log(width, route, overflow);
        issues.push([width, route, overflow]);
      }
    }
  }
  await p.goto(base + 'roadmaps/');
  await p.locator('.pick').nth(1).click();
  await p.waitForSelector('.route:nth-of-type(2):visible');
  await p.goto(base + 'library/');
  assert.equal(await p.locator('.sheet').count(), 87);
  await p.fill('.tools input', 'normalization');
  assert((await p.locator('.sheet:visible').count()) > 0);
  await p.goto(base + article + '#guided');
  await p.click('.save');
  assert.equal(await p.locator('.mark').count(), 0);
  await p.fill('#notes', 'Example note');
  await p.click('[data-answer="0"]');
  await p.reload();
  assert.equal(await p.inputValue('#notes'), 'Example note');
  await p.goto(base + 'advice/');
  await p.locator('[data-cat] .save').first().click();
  await p.click('#mine');
  assert.equal(await p.locator('[data-cat]:visible').count(), 1);
  await p.goto(base + 'learning/');
  assert.match(await p.innerText('#collection'), /Example note/);
  const stored = await p.evaluate(() => JSON.parse(localStorage.getItem('hub_studio_v1')));
  assert.deepEqual(Object.keys(stored).sort(), [
    'bookmarks',
    'hiddenItems',
    'notes',
    'savedAdvice',
  ]);
  assert.deepEqual(issues, []);
  console.log('Sections passed');
} finally {
  await browser.close();
}
