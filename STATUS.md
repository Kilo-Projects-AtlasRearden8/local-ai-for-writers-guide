# STATUS

## What was built

A beginner manual for indie authors who want to draft blurbs, emails, and marketing copy with AI running locally on their own laptop — no accounts, no subscriptions, and nothing ever leaves their computer. Published by **Asdale Dynamics, LLC**.

Files:
- `idea.md` — idea record with VERDICT: BUILD (concrete problem: indie authors pasting unpublished drafts into public chatbots)
- `README.md` — project overview, warm beginner-friendly tone, Usage section with copy-paste commands, credit to Asdale Dynamics, LLC
- `LICENSE` — MIT License, copyright line exactly `Copyright (c) 2026 Asdale Dynamics, LLC`
- `docs/01-ollama-setup.md` — Ollama install and first-model guide for Mac, Windows, Linux (~1,283 words)
- `docs/02-private-drafting.md` — copy-paste prompt templates for KDP blurbs, newsletter emails, taglines, social posts, Amazon ad copy, plus a before-and-after example and privacy checklist (~1,466 words)
- `docs/03-prompt-card.md` — one-page printable prompt card and quick command reference (~457 words)
- `site/` — static HTML version of the guides (index.html, ollama-setup.html, private-drafting.html, prompt-card.html, assets/style.css) with working local links and print styles
- `package.json` — test script `node --test`
- `test/guide.test.mjs` — 8 automated offline tests
- `STATUS.md` — this file

Total docs word count: ~3,206 words (exceeds the 3,000-word requirement).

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

- `npm test` (node --test, Node v20.19.2): 8 tests, 8 pass, 0 fail. Verifies README Usage section, Asdale Dynamics credit in README, LICENSE copyright line, three docs exist, docs total >= 3,000 words, all site local links resolve, site links to docs markdown resolve, and no stubs/TODOs/placeholder content in docs.
- No `.github/workflows` directory present.
- No secrets, API keys, or personal data in any file.
- Initialized git and committed once as `2c5cf6f32d` on `main`; not pushed, no remote created.

## Known gaps

- Ollama and the model files are not bundled; the user must install Ollama and download a model (one-time, ~2 GB).
- HTML site pages link to the Markdown source files (`docs/*.md`) as "Source" references; the HTML pages themselves contain the guide content inline.
- No automated spell-check or prose linting beyond the test suite.
- Ollama must be running to try the prompts; the guides work offline only after the initial model download.
- Scope is intentionally small (one manual) to finish properly; future Asdale Dynamics manuals can cover agents/MCP, free AI coding, GitHub, automation, privacy, and more.
