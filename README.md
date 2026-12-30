# Tech Hub

[![CI](https://github.com/Mohamedh0/Tech-Hub/actions/workflows/ci.yml/badge.svg)](https://github.com/Mohamedh0/Tech-Hub/actions/workflows/ci.yml)
[![License MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

Tech Hub is a free, self-paced learning site with 276 lessons and articles. Explore computer fundamentals, mathematics, Python, data analysis, software engineering, databases, machine learning, computer vision and language models.

Read a worked example, change a visualization and try an exercise in the browser. No account is required. Notes and bookmarks stay in your browser.

[Contribute](CONTRIBUTING.md) · [Report a bug or lesson correction](https://github.com/Mohamedh0/Tech-Hub/issues/new/choose) · [Security](SECURITY.md)

## Architecture

Astro generates static pages. React powers the interactive exercises. Python and SQLite run in the browser using bundled runtimes. No backend service is required. Build with Node.js 24 and npm.

## Local setup

From this directory run the following commands.

    npm ci
    npm run build
    npm run test:dist
    npm run check
    npm run preview

Open http://127.0.0.1:4390/ in the browser profile you normally study with. For live development use npm run dev. The development port has its own storage. Restart the dev server after changing the content manifest or lesson files.

## Editing and testing

- src contains the Astro pages, React exercises, layouts, styles and browser storage helpers.
- content/data holds lessons, tutorials, study paths and visualization definitions. Keep record IDs stable. The two tech_data modules contain shared material and indexes. content/manifest.json defines evaluation order. Add new modules there.
- content/js contains the catalog builder, notebook generator and visualization helpers. runtime contains the browser engines, lab scripts, styles and third-party notices.
- scripts/prepare.mjs evaluates trusted local modules and generates the search index, catalog, downloads, visualizations and compatibility redirects. Review changes before building third-party contributions.
- With the preview running, run npm test in another terminal. Edge is the default browser. Set BROWSER_CHANNEL to chrome to use Chrome. Set PREVIEW_URL with a trailing slash for another server.
- Publish only dist. Set SITE_BASE to a path such as /tech-hub/ before building for a subdirectory. The generated .assets, .generated, .astro and dist folders and node_modules are disposable.

## Notes and bookmarks

The site has no sign-in or progress tracking. Exercises, quizzes, lab inputs and flashcard position are temporary. The old review URL redirects to practice. Notes, STAR drafts, bookmarks, saved advice and the theme are local to this browser profile and origin. Other people using that profile may see them. Avoid sensitive information on shared computers.

Open Notes and bookmarks to download a text copy of saved notes and links before moving to another browser or site address. There is no automatic sync or progress import. Older records are left intact. The /classic/ paths redirect bookmarked links.

## Content checks

Run python -B tests/content-audit.py with Python 3.10+ and Node from the project root. This audit executes local examples and reference solutions. Review contributed code first and use an isolated environment when checking untrusted changes.

## Continuous integration and delivery

GitHub Actions runs on pull requests to main and pushes to main. The Verify lessons and site job checks examples, types, internal references, a production preview in Chrome, mobile layouts and a project subpath build. Run npm run verify locally for the type, build and link checks.

The intended delivery path is Vercel’s Git integration. Once connected, Vercel can create branch previews and deploy main to production. Vercel runs npm run verify as a build gate. GitHub CI runs separately. To require the full suite before merging, configure a main branch ruleset requiring pull requests and the Verify lessons and site status check. Review untrusted contributions before approving preview builds.

## Hosting

The site is static. Both targets use Node 24, the committed npm lockfile and the dist directory. Keep the repository root at the folder containing package.json. No secrets, backend or account system are required. Leave SITE_BASE unset for root hosting.

### Vercel

When ready, import the repository as an Astro project. The included vercel.json selects npm ci and runs type checks, the production build and the internal link check. Leave the dashboard build overrides unset. Avoid an SPA fallback because each route has its own HTML file and missing routes should return 404. Connecting a Git repository can start deployments automatically.

### GitHub Pages

Keep .github/workflows/pages.yml when copying the project. After choosing GitHub Actions as the Pages source, manually run the Publish Tech Hub to Pages workflow from the default branch when ready to go live. This workflow has no push trigger. It obtains the base path from the Pages configuration, builds the project and uploads only dist.

To reproduce project hosting locally in PowerShell, use a second terminal with the same environment for browser tests.

    $env:SITE_BASE = '/tech-hub/'
    npm run build
    npm run test:dist
    npm run preview

    $env:PREVIEW_URL = 'http://127.0.0.1:4390/tech-hub/'
    npm test

Use a fresh terminal and rebuild for root hosting. A subpath build and a root build have different asset URLs. After any future deployment, check a direct lesson URL, the Python and SQLite exercises, downloads and a missing URL on the actual host. Local browser data stays on the original origin. Export notes before changing hosts.

The SVGO build dependency uses scoped overrides for css-select and css-what. Recheck npm audit, SVG optimization and both builds when updating Astro or SVGO.

## License

Original project material is available under the [MIT license](LICENSE). Bundled third-party software retains its own terms. See the [Python runtime notices](runtime/python-notices.txt) and [Mermaid license](runtime/vendor/mermaid-11.17.2/LICENSE).
