# Printable Prompt Card for AI-Assisted Authoring

## What this is

This is a printable reference card of copy-paste prompts for drafting blurbs, emails, and marketing copy with Ollama. Print it, tape it to your monitor or keep it in your notebook, and use it whenever you want AI help without opening a web browser or creating an account.

Published by Asdale Dynamics, LLC.

## Before you start

- Ollama installed and running (see `docs/01-ollama-setup.md`).
- A model downloaded: `ollama pull llama3.2`
- Start a session: `ollama run llama3.2`
- Exit a session: `/bye`

## Blurb prompts

Rewrite this book blurb to hook the reader in the first sentence, clarify the protagonist and central conflict, and end with a reason to read. Keep each version under 200 words. Sound warm and human. Do not invent plot details not in my draft:

[PASTE BLURB]

Give me three blurb options: one warm and cozy, one punchy and short under 100 words, and one that leads with the main conflict. My book is about:

[ONE SENTENCE]

## Newsletter email prompts

Write three subject lines under 50 characters. Then write a short email (under 250 words) that opens warmly, shares this update in plain English, and ends with one clear call to action. Add a personal P.S. Tone: humble, not hypey:

[YOUR NOTES]

Draft a launch announcement email for my book. Include a friendly opening, one paragraph about the story, a preorder link placeholder, and an ask for reviews. Keep it under 200 words:

[BOOK DETAILS]

## Marketing copy prompts

Write five one-sentence taglines under twelve words each. Avoid cliches like "gripping" or "rollercoaster." My book:

[ONE SENTENCE]

Write three social media posts under 100 words each, friendly and low-pressure, with a placeholder for my purchase link:

[BOOK TITLE AND GENRE]

Write four Amazon ad headlines under ten words and four descriptions under fifty words. Tone: helpful, not salesy:

[BLURB SENTENCE]

## Privacy checklist

Before you paste anything:

- [ ] Ollama is running locally on my computer
- [ ] The model was downloaded with `ollama pull`
- [ ] I am not using a web chat interface
- [ ] I am not logged into any AI account
- [ ] I can turn off Wi-Fi and still run `ollama run llama3.2`

## Quick commands

Start a model: `ollama run llama3.2`
List models: `ollama list`
Download a model: `ollama pull phi3`
Remove a model: `ollama rm llama3.2`
Check version: `ollama --version`
Exit chat: `/bye`

## How to print

Open this file (`docs/03-prompt-card.md`) in any text editor or Markdown viewer and print it, or copy these prompts into a note on your phone. Fit it to one page if possible.

Remember: the model suggests, you decide. You are the author.
