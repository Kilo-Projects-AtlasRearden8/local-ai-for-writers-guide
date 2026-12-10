# Local AI for Writers

Write your book's blurbs, emails, and marketing copy with AI that runs on your own laptop — no accounts, no subscriptions, and nothing ever leaves your computer.

Published by **Asdale Dynamics, LLC**.

## Who this is for

You're an indie author — maybe self-published on KDP, maybe selling on Amazon or eBay — and you need a book blurb, a newsletter email, or some marketing copy. Today you probably paste your drafts into a public chatbot to polish them. That means your unpublished manuscript leaves your computer, you pay a monthly fee, you need an account, and you can't work without internet.

This guide is for you if you want a private, free, offline alternative. It's written for beginners, plain English, step by step, never condescending — the way Asdale Dynamics, LLC explains AI "like a friend would."

## What's inside

- `docs/01-ollama-setup.md` — Install Ollama on Mac, Windows, or Linux and run your first model.
- `docs/02-private-drafting.md` — Copy-paste prompt templates for KDP blurbs, newsletter emails, taglines, social posts, and Amazon ad copy, plus a before-and-after example.
- `docs/03-prompt-card.md` — A one-page printable prompt card to tape to your monitor.
- `site/` — A static HTML version of the same guides with working local links. Open `site/index.html` in your browser and it works fully offline.
- `test/` — Automated tests that verify the docs, links, and license. Run with `npm test`.

## Usage

Read the guides in order, or jump to what you need:

```bash
# 1. Install Ollama from https://ollama.com (Mac, Windows, or Linux installer)

# 2. Verify the install
ollama --version

# 3. Download your first model (about 2 GB, one-time download)
ollama pull llama3.2

# 4. Start a private writing session
ollama run llama3.2

# 5. Paste a prompt from docs/02-private-drafting.md, then type /bye to exit

# 6. Print the prompt card for quick reference
# Open docs/03-prompt-card.md and print it
```

Or browse the static HTML site by opening `site/index.html` in your browser. Every link inside the site points to a local file, so it works fully offline — no internet needed after you install Ollama and download a model.

## Requirements

- A computer (Mac, Windows, or Linux)
- About 4 GB of free disk space for the first model
- No account, no credit card, no subscription, and no internet after the first model download

## Privacy

Ollama runs models on your own computer. Downloaded models live in `~/.ollama/models` (macOS/Linux) or `C:\Users\<you>\.ollama\models` (Windows). Nothing you type is sent to a third party, and you can draft completely offline after the initial download. Your unpublished blurbs and emails stay yours.

## Tests

This project includes automated tests that run offline with Node.js:

```bash
npm test
```

The tests verify that all docs exist, the total word count is over 3,000 words, every local link in the site resolves to an existing file, the README has a Usage section, and the LICENSE contains the correct copyright line.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See [LICENSE](LICENSE).

## About

Created for Dylan Asdale, registered nurse turned AI author and founder of Asdale Dynamics, LLC (Indiana, formed October 2026). Asdale Dynamics publishes beginner-friendly AI education, books, and practical tools. His book *The Massive AI Manual* and hub site dylanasdale.github.io explain AI "like a friend would": plain English, step by step, never condescending.

Credit: Asdale Dynamics, LLC.
