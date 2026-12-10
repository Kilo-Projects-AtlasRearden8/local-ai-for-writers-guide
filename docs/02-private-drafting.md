# Private Drafting: Blurbs, Emails, and Marketing Copy

## What this guide is for

You have Ollama installed and a model running. Now you want to actually write something: a KDP book blurb, a newsletter email to your readers, a social media post, or back-cover copy. This guide shows you how to do all of it privately on your own computer, without pasting your unpublished drafts into a public chatbot. It is written for indie authors by Asdale Dynamics, LLC.

## The private drafting workflow

Use this four-step loop every time you want AI help with a draft:

1. Write a rough draft yourself in a plain text file or your favorite writing app. Do not paste it anywhere online.
2. Copy the draft into Ollama with a specific instruction.
3. Read the model's reply and pick the parts you like.
4. Paste the result back into your document, revise it in your own voice, and repeat as needed.

The model is a writing partner, not an author. You make the final decisions. Its job is to give you options; your job is to choose and polish.

## Tooling you need

- Ollama installed and running (see the Ollama setup guide).
- A model downloaded (`ollama pull llama3.2`).
- A plain text editor. Any will do: Notepad, TextEdit, VS Code, Obsidian, or even a paper notebook where you type drafts into Ollama manually.
- A folder on your computer for your book's marketing drafts. Call it something like `my-book-marketing`.

That is all. No accounts, no subscriptions, no cloud.

## Drafting a book blurb

A blurb is the short description on your book's Amazon/KDP page and back cover. It needs to hook a stranger in the first sentence, tell them what the story is about, and make them want to buy it.

### Copy-paste prompt template

Start Ollama:

```
ollama run llama3.2
```

Then paste this, replacing the bracketed parts:

```
You are a helpful, encouraging writing coach who specializes in book blurbs. I am an indie author. I will give you a rough draft of a book blurb. Your job is to suggest two or three rewritten versions that:

1. Hook the reader in the first sentence.
2. Clarify the protagonist, the setting, and the central conflict.
3. End with a clear reason to read the book.
4. Stay under 200 words each.
5. Sound warm and human, not hypey.

Do not invent plot details that are not in my draft. If something is unclear, say so and ask one question instead of guessing.

Here is my rough draft:
[PASTE YOUR BLURB DRAFT HERE]
```

### Example rough draft

Here is what an author might paste:

```
A woman moves to a small town to open a bookstore. There is a grumpy widower who runs the hardware store. They meet and do not like each other at first. Then they work together to save the town festival. Romance.
```

### What the model might return

The model might reply with three options:

1. A warm, small-town version emphasizing community.
2. A version that leads with the grumpy widower and the "enemies to lovers" dynamic.
3. A shorter, punchy version under 100 words for newsletter promos.

You choose the one closest to your voice, then edit it yourself. Maybe you change the protagonist's name, add the town name, or adjust the tone. The model gave you raw material; you made it a real blurb.

## Drafting a newsletter email

Your email list is your most direct line to readers. A good newsletter email has a subject line, a friendly opening, a short update, and one clear ask (preorder, review, or reply).

### Copy-paste prompt template

```
You are a kind, plain-spoken writing assistant who helps indie authors write newsletter emails. I will give you a few bullet points about my book or my writing life. Your job is to draft:

1. Three subject line options, each under 50 characters.
2. A short email (under 250 words) that opens warmly, shares the update in plain English, and ends with one clear call to action.
3. A "P.S." line that feels personal, like a note from a friend.

Tone: warm, humble, never condescending, never hypey. Do not use exclamation points unless I do.

Here are my notes:
[PASTE YOUR NOTES HERE]
```

### Example notes

```
- New cozy mystery out next week, set in a lighthouse
- Main character is a retired librarian
- Preorder link: mybooklink.example
- Ask readers to leave a review on launch day
```

Again, take what works, throw away what does not, and rewrite it in your voice. Your readers subscribed to hear from *you*, not from an AI.

## Drafting marketing copy

Marketing copy includes social media posts, Amazon ad text, website copy, and back-cover taglines. These are short, so they are easy to draft quickly with local AI.

### Tagline prompt

```
Write five one-sentence taglines for my book. Each tagline must be under twelve words, sound like a real person said it, and avoid cliches like "gripping" or "rollercoaster." My book is about: [ONE SENTENCE ABOUT YOUR BOOK]
```

### Social post prompt

```
Write three short social media posts announcing my book launch. Each post should be under 100 words, sound friendly and low-pressure, and include a placeholder for my purchase link. Do not use all caps or emoji spam.
```

### Amazon ad text prompt

```
Write four Amazon ad headlines and four ad descriptions for my book. Each headline under ten words, each description under fifty words. Tone: helpful, not salesy. My book: [BLURB SENTENCE]
```

## Keeping it private: a checklist

Before you start a session, confirm:

- [ ] Ollama is running locally on your computer.
- [ ] You downloaded the model with `ollama pull`; it lives in `~/.ollama/models` (or the Windows equivalent).
- [ ] You are not copying drafts into a web browser chat interface.
- [ ] You are not logged into any AI account while drafting.
- [ ] You can turn off Wi-Fi and still run `ollama run llama3.2`.

If you can check every box, your drafts are private.

## Before and after: a real example

Rough draft (author's words):

```
My book is about a nurse who moves to a small town and meets a vet. They both work hard. There is a storm. They fall in love.
```

Model suggestion:

```
When ER nurse Harper Cole moves to Willow Creek to run the local clinic, she expects quiet nights and early mornings. She does not expect Tom Reed, the town's stubborn veterinarian, to show up at her door with a sick cat and a grudge against newcomers. A summer storm traps them together at the clinic, and what starts as rivalry turns into something neither of them planned. A small-town romance about second chances, found family, and the courage to stay.
```

Final version (author's edit):

```
ER nurse Harper Cole moves to Willow Creek for quiet nights and early mornings. Instead she gets Tom Reed, the town's grumpy veterinarian, who shows up at her clinic with a sick cat and a chip on his shoulder. A summer storm traps them together, and rivalry turns into something neither planned. A small-town romance about second chances.
```

The author kept the plot and names, cut the fluff, and gave it a voice that sounds like her. That is the whole point.

## Troubleshooting

**The model's reply is generic:** Your prompt may be too vague. Add details about genre, tone, length, and what you do and do not want.

**The model invents plot points:** Add "Do not invent plot details that are not in my draft" to your prompt, as shown in the templates above.

**The reply is too long:** Add "Stay under X words" to your prompt and ask for a shorter version.

**Ollama is slow:** Close other apps to free up RAM, or switch to a smaller model like `phi3`.

**I do not like any of the suggestions:** That is fine. Try again with a different prompt, or write it yourself. The model is optional; you are the author.

## Quick start checklist

- [ ] Write a rough draft in a local text file.
- [ ] Start Ollama: `ollama run llama3.2`
- [ ] Paste a prompt template from this guide, filling in your draft.
- [ ] Choose the suggestion you like, revise it in your own voice, and save it locally.
- [ ] Turn off Wi-Fi and confirm you can still run the model.

You now have a private drafting pipeline for blurbs, emails, and marketing copy. Nothing you write here ever leaves your computer. The next guide is a printable prompt card you can tape to your monitor for quick reference.
