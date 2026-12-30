import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';
import { prepare } from './scripts/prepare.mjs';
const path = (process.env.SITE_BASE || '').replace(/^\/+|\/+$/g, '');
if (
  path &&
  path.split('/').some((part) => !/^[a-zA-Z0-9._-]+$/.test(part) || part === '.' || part === '..')
) {
  throw new Error('SITE_BASE must be a site path such as /tech-hub/, without a domain.');
}
prepare();
export default defineConfig({
  base: path ? '/' + path + '/' : '/',
  trailingSlash: 'always',
  publicDir: './.assets',
  integrations: [react(), mdx()],
  vite: { plugins: [tailwindcss()] },
  devToolbar: { enabled: false },
});
