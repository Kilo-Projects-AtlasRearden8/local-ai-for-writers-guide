# STATUS

## What was built

A beginner manual for indie authors who want to draft blurbs, emails, and marketing copy with AI running locally on their own laptop — no accounts, no subscriptions, and nothing leaves their computer. Published by Asdale Dynamics, LLC.

Files:
- `idea.md` — idea record with VERDICT: BUILD
- `README.md` — project overview, Usage section with copy-paste commands, credit to Asdale Dynamics, LLC
- `LICENSE` — MIT License, copyright line exactly `Copyright (c) 2026 Asdale Dynamics, LLC`
- `docs/01-ollama-setup.md` — Ollama install and first-model guide for Mac, Windows, Linux
- `docs/02-private-drafting.md` — copy-paste prompt templates for blurbs, newsletter emails, taglines, social posts, Amazon ad copy, plus a before-and-after example and privacy checklist
- `docs/03-prompt-card.md` — one-page printable prompt card and quick command reference
- `site/` — static HTML version of the guides (index.html, ollama-setup.html, private-drafting.html, prompt-card.html, assets/style.css) with working local links
- `package.json` — test script `node --test`
- `test/guide.test.mjs` — 8 automated offline tests
- `STATUS.md` — this file

## How to run it

```bash
# Read the guides in docs/ or open site/index.html in a browser (works offline)

# Install Ollama from https://ollama.com, then:
ollama --version
ollama pull llama3.2
ollama run llama3.2

# Run the automated verification suite:
npm test
```

No build step is required for the guide itself; it is Markdown and static HTML.

## Verification results

- `npm test` (node --test): 8 tests, 8 pass, 0 fail. Verifies README Usage section, Asdale Dynamics credit, LICENSE copyright line, three docs exist, docs total >= 3000 words, all site local links resolve, site links to docs resolve, and no stubs/TODOs/placeholder content in docs.
- `node --version`: v20.19.2
- No secrets, API keys, or personal data in any file.
- No `.github/workflows` directory created.

## Known gaps

- Ollama and the model files are not bundled; the user must install Ollama and download a model (one-time, ~2 GB).
- Docs are Markdown; the HTML site links to the Markdown source files rather than rendered HTML copies of each guide.
- No automated spell-check or prose linting.
- Ollama must be running to try the prompts; the guides work offline only after the initial model download.
