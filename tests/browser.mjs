import { chromium } from 'playwright-core';
import { strict as assert } from 'node:assert';
import fs from 'node:fs';
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:4390/';
const { courses, articles } = JSON.parse(fs.readFileSync('.generated/catalog.json', 'utf8'));
const steps = JSON.parse(fs.readFileSync('content/reading-steps.json', 'utf8'));
const paths = new Map([
  ...courses.flatMap(c => c.lessons.map(l => [l.id, 'learn/' + c.key + '/' + l.id + '/'])),
  ...articles.map(a => [a.id, 'library/' + a.id + '/']),
]);
for (const [id, path] of paths) {
  const html = fs.readFileSync('dist/' + path + 'index.html', 'utf8');
  const card = html.match(/<aside[^>]*class="reading-step[^"]*"[^>]*>([\s\S]*?)<\/aside>/)?.[1];
  assert.ok(card && /<details[^>]* open/.test(card), id + ' missing open example');
  const target = steps[id].key;
  if (target !== '-') assert.ok(card.includes('/' + paths.get(target) + '"'), id + ' wrong link');
}
console.log('Checked rendered walkthroughs on', paths.size, 'pages');
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || 'msedge',
  headless: true,
});
try {
  const p = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  p.setDefaultTimeout(9000);
  const errors = [];
  p.on('pageerror', (e) => {
    console.error(e.message);
    errors.push(e.message);
  });
  await p.route('**/*', (route) =>
    route.request().url().startsWith(base) ? route.continue() : route.abort(),
  );
  await p.goto(base);
  assert.equal(await p.locator('.course').count(), courses.length);
  await p.locator('[data-filter="Data science"]').click();
  assert.equal(await p.locator('.course:visible').count(), 2);
  await p.locator('[data-filter="All courses"]').click();
  await p.locator('.searchbtn').click();
  await p.fill('#query', 'What counts as data');
  await p.locator('#hits a').first().click();
  await p.waitForSelector('.vl-stats b');
  const old = await p.innerText('.vl-stats');
  await p.locator('.vl input').first().press('End');
  assert.notEqual(old, await p.innerText('.vl-stats'));
  await p.locator('#bookmark').click();
  await p.locator('#notes').fill('Remember to review');
  await p.reload();
  assert.equal(await p.inputValue('#notes'), 'Remember to review');
  assert.equal(await p.getAttribute('#bookmark', 'aria-pressed'), 'true');
  await p.goto(base + 'learn/vision/cv-01/');
  await p.waitForSelector('.vl-stats b');
  await p.goto(base + 'learn/mathematics/ma-02/');
  await p.waitForSelector('.course-lab output');
  await p.goto(base + 'learn/mathematics/ma-01/');
  await p.waitForSelector('input[aria-label="Numerical answer"]:enabled');
  await p.getByLabel('Numerical answer').fill('-7');
  await p.getByText('Check answer', { exact: true }).click();
  await p.waitForSelector('.fold [role=status]:has-text("Correct")');
  const saved = JSON.stringify({ 'py-02': { notes: 'Original note', passed: true, quiz: true } });
  await p.evaluate((v) => localStorage.setItem('th_python_v1', v), saved);
  await p.goto(base + 'learn/python/');
  assert.equal(await p.locator('#counter').count(), 0);
  const stateBefore = await p.evaluate(() => localStorage.getItem('hub_studio_v1'));
  await p.locator('#launch').click();
  await p.getByText('Run code', { exact: true }).click();
  await p.waitForSelector('.results:has-text("Ready")', { timeout: 26000 });
  await p.getByLabel('Exercise code').fill(courses[0].lessons[0].answer);
  await p.getByText('Run checks', { exact: true }).click();
  await p.waitForSelector('#practice .results:has-text("✓")', { timeout: 26000 });
  await p.getByRole('button', { name: '34', exact: true }).click();
  await p.waitForSelector('#practice [role=status]:has-text("Correct.")');
  assert.equal(await p.evaluate(() => localStorage.getItem('hub_studio_v1')), stateBefore);
  assert.equal(await p.evaluate(() => localStorage.getItem('th_python_v1')), saved);
  await p.locator('.my').click();
  const [notesFile] = await Promise.all([p.waitForEvent('download'), p.click('#export-notes')]);
  assert.match(fs.readFileSync(await notesFile.path(), 'utf8'), /Original note/);
  await p.goto(base + 'classic/legacy.html#quiz');
  await p.waitForSelector('[data-cat]');
  assert.match(p.url(), /advice\//);
  for (const width of [375, 768, 1440]) {
    await p.setViewportSize({ width, height: 860 });
    for (const path of [
      '',
      'learn/analysis/',
      'learn/analysis/da-00/',
      'learn/python/py-01/',
      'learn/computing/cf-26/',
      'learn/mathematics/ma-32/',
    ]) {
      await p.goto(base + path);
      await p.waitForSelector('h1');
      if (path.endsWith('00/')) await p.waitForSelector('.vl-stats b');
      if (path.startsWith('learn/') && path.split('/').length === 4) {
        await p.waitForSelector('#guide .prose h2');
        assert.equal(await p.locator('#guide:is(details), details #guide').count(), 0);
        await p.waitForSelector('.walkthrough');
        if (/\/(cf|ma)-/.test(path)) {
          await p.waitForSelector('#guide table');
          const cards = p.locator('#guide .qa-card');
          assert.equal(await cards.count(), 3);
          await cards.first().locator('summary').click();
          await cards.first().locator('.qa-body').waitFor({ state: 'visible' });
        }
      }
      assert(
        await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        width + ' overflow ' + path,
      );
    }
  }
  for (const c of courses) {
    for (const l of c.lessons) {
      const html = fs.readFileSync('dist/learn/' + c.key + '/' + l.id + '/index.html', 'utf8');
      assert(html.includes('class="walkthrough"'), l.id);
      assert(l.article, l.id);
      if (/^(cf|ma)-/.test(l.id)) {
        assert.equal(l.article.match(/class="qa-card"/g)?.length, 3, l.id);
        assert(l.article.includes('<table'), l.id);
        assert.equal(l.example.split('\n').length, l.lineNotes.length, l.id);
      }
      assert(html.includes('<section id="guide"'), l.id);
      assert(html.indexOf('id="guide"') < html.indexOf('id="practice"'), l.id);
    }
  }
  await p.goto(base + 'learn/software/swe-01/');
  await p.waitForSelector('#guide .mermaid svg');
  assert.deepEqual(errors, []);
  console.log('Navigation, practice, note export and progress isolation passed.');
} finally {
  await browser.close();
}
