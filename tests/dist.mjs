import { parse } from 'parse5';
import { readFileSync, readdirSync } from 'node:fs';
import assert from 'node:assert/strict';

const origin = 'https://preview.invalid';
const prefix = (process.env.SITE_BASE || '').replace(/^\/+|\/+$/g, '');
const base = prefix ? '/' + prefix + '/' : '/';
const read = (name) => readFileSync('dist/' + name, 'utf8');
const files = new Set(
  readdirSync('dist', { recursive: true, withFileTypes: true })
    .filter((f) => f.isFile())
    .map((f) => (f.parentPath + '/' + f.name).replaceAll('\\', '/').slice(5)),
);
const ids = new Map(),
  refs = [],
  errors = new Set();
function visit(node, file) {
  const attrs = Object.fromEntries((node.attrs || []).map((a) => [a.name, a.value]));
  for (const key of ['id', 'data-card', 'data-route'])
    if (attrs[key]) ids.get(file).add(attrs[key]);
  for (const attr of ['href', 'src', 'poster', 'component-url', 'renderer-url']) {
    if (attrs[attr]) refs.push([file, attrs[attr]]);
  }
  if (attrs.srcset && !attrs.srcset.includes('data:')) {
    for (const entry of attrs.srcset.split(',')) refs.push([file, entry.trim().split(/\s+/)[0]]);
  }
  for (const child of node.childNodes || []) visit(child, file);
}
for (const file of files) {
  if (file.endsWith('.html')) {
    ids.set(file, new Set());
    visit(parse(read(file)), file);
  } else if (file.endsWith('.css')) {
    for (const m of read(file).matchAll(/url\(['"]?([^'")]+)['"]?\)/g)) refs.push([file, m[1]]);
  }
}
for (const entry of JSON.parse(read('search.json'))) refs.push(['index.html', base + entry.path]);
for (const [from, ref] of refs) {
  const url = new URL(ref, origin + base + from);
  if (url.origin !== origin) continue;
  const name = decodeURIComponent(url.pathname.slice(base.length)).replace(
    /(^|\/)$/,
    '$1index.html',
  );
  if (!url.pathname.startsWith(base) || !files.has(name))
    errors.add('Missing target ' + url.pathname + ' from ' + from);
  else if (url.hash && ids.has(name) && !ids.get(name).has(decodeURIComponent(url.hash.slice(1))))
    errors.add('Missing anchor ' + name + url.hash);
}
console.log(ids.size, 'HTML files,', refs.length, 'references under', base);
assert(ids.has('404.html') && ids.has('index.html'), 'Missing error or home page');
for (const asset of [
  'runtime/vendor/mermaid-11.17.2/dist/mermaid.min.js',
  'runtime/vendor/mermaid-11.17.2/LICENSE.txt',
  'runtime/js/python-runtime.js',
  'runtime/js/sqlite-runtime.js',
  'runtime/js/python-runner.js',
  'runtime/js/course-labs.js',
  'visuals.js',
]) {
  assert(files.has(asset) && read(asset).length > 0, 'Missing dynamic asset ' + asset);
}
assert(ids.size >= 300);
if (errors.size) {
  console.error([...errors].slice(0, 20), errors.size, 'issues');
  process.exitCode = 1;
}
