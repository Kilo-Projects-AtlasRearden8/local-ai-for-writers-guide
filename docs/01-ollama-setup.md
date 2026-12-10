# Setting Up Ollama for Private AI Writing

## What this guide is for

You are an indie author. You write blurbs, newsletter emails, and marketing copy for your books. You want help from AI, but you do not want your unpublished manuscript excerpts sent to a public chatbot, you do not want to pay a monthly subscription, and you do not want to create yet another account just to polish a paragraph.

This guide walks you through installing Ollama, a free program that runs AI models entirely on your own computer. Once a model is downloaded, you never need an internet connection again, no company reads your drafts, and nothing you write leaves your machine. It is published by Asdale Dynamics, LLC as part of its beginner-friendly AI education line.

## What Ollama is

Ollama is open-source software that lets you download and run large language models (LLMs) locally. Think of it like a music player, but instead of playing songs it runs AI models. You download a model once—say, a small, fast model like `llama3.2`—and then you can chat with it, ask it to rewrite a blurb, or have it draft a newsletter email, all from your terminal or from any app that connects to Ollama.

Key facts:
- Ollama is free to download and use.
- Models run on your computer, not on someone else's server.
- After the initial model download, you can work completely offline.
- You do not need to create an account, enter a credit card, or subscribe to anything.

## Why local AI matters for authors

When you paste an unpublished scene or a draft blurb into a public web chatbot, that text typically travels to the company's servers. Depending on that service's terms, it may be used to train future models, reviewed by human contractors, or stored in logs you cannot delete. For an author, that means an unreleased plot twist or an unannounced book title could surface in someone else's AI-generated output before you ever publish it.

Running Ollama locally removes that risk. Your drafts stay on your hard drive. There is no training-data opt-out to hunt through, no privacy policy to decipher, and no account to delete if you change your mind. You also avoid subscription fees. A single model file is a one-time download, and you can use it for as many books as you write.

## Step 1: Check whether you already have Ollama

Open your terminal. On macOS, open Terminal. On Windows, open PowerShell or Command Prompt. On Linux, open your terminal emulator.

Type:

```
ollama --version
```

If you see something like `ollama version is 0.5.7`, Ollama is already installed and you can skip to Step 3. If you see an error like `command not found: ollama`, continue to Step 2.

## Step 2: Install Ollama

### macOS

Go to ollama.com and download Ollama for macOS, or install it with Homebrew:

```
brew install ollama
```

After installation, start the Ollama app from your Applications folder. You will see a small icon in your menu bar, which means Ollama is running in the background.

### Windows

Go to ollama.com and download the Windows installer. Run it and follow the prompts. Ollama will run as a background service, so you do not need to keep a window open.

### Linux

Run this in your terminal:

```
curl -fsSL https://ollama.com/install.sh | sh
```

This downloads and installs Ollama. After it finishes, start the service:

```
systemctl start ollama
systemctl enable ollama
```

If you do not have `curl`, you can download the tarball from ollama.com and follow the instructions on the website.

## Step 3: Verify Ollama is running

In your terminal, run:

```
ollama --version
```

You should see a version number. Then run:

```
ollama list
```

This shows the models you have downloaded. The first time, the list will probably be empty. That is normal.

## Step 4: Download your first model

For beginner writing work, a small, fast model is plenty. Run:

```
ollama run llama3.2
```

Ollama will download the `llama3.2` model (about 2 GB) and then start a chat session. You will see a prompt like `>>>`. Type a short test:

```
Say hello in one sentence.
```

The model should reply. Type `/bye` to exit the chat.

Other good starter models for writing:
- `llama3.2` — general purpose, small and fast
- `phi3` — tiny, quick, good for simple rewrites
- `gemma2` — strong on instruction following

To download a model without starting a chat, use:

```
ollama pull phi3
```

## Step 5: Run a model for writing

Start a model and paste a draft:

```
ollama run llama3.2
```

Then paste:

```
Rewrite this book blurb to sound warmer and hook the reader in the first sentence: [paste your blurb here]
```

Press Enter, wait for the reply, and copy the result into your manuscript or email draft. Type `/bye` when you are done.

If you want to run the same model again later, just run `ollama run llama3.2` again. The model is already on your computer, so it starts immediately, even offline.

## Step 6: Managing models

List your downloaded models:

```
ollama list
```

Remove a model you no longer need to free up disk space:

```
ollama rm llama3.2
```

See all available models on Ollama's model library at ollama.com/library. You do not need an account to browse it.

## Choosing the right model size

Models come in different sizes, usually measured in billions of parameters (shown as `1b`, `3b`, `7b`, etc.). Bigger models are smarter but slower and use more memory.

- `1b` to `3b`: Fast, runs on most laptops, good for simple rewrites and short blurbs.
- `7b`: Stronger writing, needs about 8 GB of RAM free, good for emails and marketing copy.
- `13b` and up: Best quality, needs 16 GB or more of RAM, slower.

If you are not sure, start with `llama3.2` (3 billion parameters). It runs well on a typical laptop and is enough for beginner author tasks.

## Where your data lives

Ollama stores downloaded models in a folder on your computer:
- macOS/Linux: `~/.ollama/models`
- Windows: `C:\Users\<yourname>\.ollama\models`

Your chat history is not saved automatically unless an app you use saves it. When you exit `ollama run`, that conversation is gone. This means your drafts are not sitting on a server somewhere—they exist only while you are working on them, and only on your machine.

## Troubleshooting

**Ollama command not found after install:** Restart your terminal so it picks up the new PATH, or reinstall and make sure you checked "Add to PATH" on Windows.

**Model download is slow:** The first model is a few gigabytes. Once downloaded, you will not need to download it again. You can pause and resume downloads with Ollama.

**"Model not found" error:** You probably typed the model name incorrectly. Run `ollama list` to see the exact names, or run `ollama pull llama3.2` to download it first.

**Ollama will not start on Linux:** Make sure the `ollama` service is running with `systemctl status ollama`.

## Quick start checklist

- [ ] Install Ollama from ollama.com (or via Homebrew / the install script).
- [ ] Run `ollama --version` to confirm it is installed.
- [ ] Run `ollama run llama3.2` to download your first model.
- [ ] Type a writing request, try the reply, then type `/bye`.
- [ ] Disconnect your internet and try again—it should still work.

That is it. You now have a private, free, offline writing assistant. The next guide shows how to use it to draft blurbs, emails, and marketing copy without ever pasting your manuscript into a public chatbot.
