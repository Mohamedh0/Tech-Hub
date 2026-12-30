import { chromium } from 'playwright-core';
import fs from 'node:fs';
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'msedge' });
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:4390/';
const issues = [];
try {
  const { courses, articles } = JSON.parse(fs.readFileSync('.generated/catalog.json', 'utf8'));
  const work = [
    ...courses.flatMap((c) => c.lessons.map((l) => 'learn/' + c.key + '/' + l.id + '/')),
    ...articles.map((a) => 'library/' + a.id + '/'),
  ];
  let count = 0;
  await Promise.all(
    Array.from({ length: 3 }, async () => {
      const page = await browser.newPage({ viewport: { width: 360, height: 800 } });
      await page.route('**/*', (r) =>
        r.request().url().startsWith(base) ? r.continue() : r.abort(),
      );
      page.on('pageerror', (err) => issues.push([page.url(), err.message]));
      page.on('response', (res) => {
        if (res.status() >= 400) issues.push([page.url(), res.status(), res.url()]);
      });
      while (work.length) {
        const path = work.shift();
        try {
          await page.goto(base + path, { timeout: 25000 });
          await page.evaluate(() => document.fonts.ready);
          const result = await page.evaluate(() => [
            document.documentElement.scrollWidth,
            document.querySelector('h1')?.innerText,
            document.querySelector('main')?.innerText.length,
          ]);
          if (result[0] > 360 || !result[1] || result[2] < 500) issues.push([path, ...result]);
        } catch (e) {
          issues.push([path, String(e).slice(0, 100)]);
        }
        if (++count % 50 === 0) console.log(count, issues.length);
      }
    }),
  );
  console.log(count, 'pages checked', issues.length, 'issues', issues.slice(0, 8));
  if (issues.length) process.exitCode = 1;
} finally {
  await browser.close();
}
