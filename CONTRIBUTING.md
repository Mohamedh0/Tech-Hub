# Contributing to Tech Hub

A useful first contribution can be as small as correcting an example, explaining an unfamiliar word or making a lab usable with the keyboard.

## Start with a focused change

1. Search [existing issues](https://github.com/Mohamedh0/Tech-Hub/issues). For a new course or a major redesign, open a proposal so maintainers can discuss scope first.
2. Fork the repository, clone your fork and create a branch with `git switch -c fix/lesson-example`.
3. Use Node 24 and Python 3.12. Run `npm ci` and `npm run dev`.
4. Make the smallest change that solves the problem. Open a pull request against `main` and explain how you checked it.

## Editing a lesson

Find the title or stable ID in `content/data`. Check `content/manifest.json` for module load order. Update the relevant example, quiz, solution and explanation together. Keep IDs stable because learners use them for saved notes and links. Review `content/reading-steps.json` when changing a reading path.

Introduce prerequisites, explain the idea in plain language and work through a small example before showing the code. Explain expected output and at least one likely mistake. State assumptions for performance claims. Cite a primary reference and version for changing APIs. Write original explanations and preserve third-party attribution.

## Verify your change

Run these in the project root.

```sh
npm run verify
python -B tests/content-audit.py
npm run preview
```

In another terminal run `npm test` and `npm run test:mobile`. The browser tests use Edge by default. Set `BROWSER_CHANNEL=chrome` for Chrome. Check keyboard focus, narrow screens and light and dark themes when changing the interface.

Build and audit scripts execute lesson code. Inspect unfamiliar contributions first and test them in an isolated environment without credentials. Never commit real learner data, environment files, generated builds or dependency directories.

## Review and licensing

Be specific and respectful when reviewing someone’s work. Explain the learner impact of requested changes. Contributions you own are submitted under the [MIT license](LICENSE). Identify external dependencies and include their license notices. Do not paste material that you lack permission to distribute.
