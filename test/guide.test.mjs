import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();

function read(p) {
  return readFileSync(join(ROOT, p), 'utf8');
}

function words(text) {
  return text.split(/\s+/).filter((t) => t.length > 0).length;
}

test('README has a Usage section', () => {
  const readme = read('README.md');
  assert.ok(/^#+\s*Usage$/m.test(readme), 'README.md must contain a Usage heading');
});

test('README credits Asdale Dynamics, LLC', () => {
  const readme = read('README.md');
  assert.ok(readme.includes('Asdale Dynamics, LLC'), 'README must credit Asdale Dynamics, LLC');
});

test('LICENSE exists with exact copyright line', () => {
  const license = read('LICENSE');
  assert.ok(license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'), 'LICENSE must have exact copyright line');
});

test('three docs exist', () => {
  const docs = ['docs/01-ollama-setup.md', 'docs/02-private-drafting.md', 'docs/03-prompt-card.md'];
  for (const d of docs) {
    assert.ok(readFileSync(join(ROOT, d), 'utf8').length > 0, `${d} must exist and be non-empty`);
  }
});

test('docs total at least 3000 words', () => {
  const docs = ['docs/01-ollama-setup.md', 'docs/02-private-drafting.md', 'docs/03-prompt-card.md'];
  const total = docs.reduce((sum, d) => sum + words(read(d)), 0);
  assert.ok(total >= 3000, `docs must total at least 3000 words, got ${total}`);
});

test('site pages exist with working local links', () => {
  const pages = ['site/index.html', 'site/ollama-setup.html', 'site/private-drafting.html', 'site/prompt-card.html'];
  for (const p of pages) {
    const html = read(p);
    assert.ok(html.length > 0, `${p} must exist and be non-empty`);
    // every href to a local .html or .md file must resolve to an existing file
    const links = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
    for (const link of links) {
      if (link.startsWith('http') || link.startsWith('#') || link.startsWith('mailto:')) continue;
      let target = join(ROOT, 'site', link);
      assert.ok(readFileSync(target, 'utf8').length > 0, `broken local link: ${link} in ${p}`);
    }
  }
});

test('site links to docs markdown files exist', () => {
  const html = read('site/index.html');
  const mdLinks = [...html.matchAll(/href="([^"]+\.md)"/g)].map((m) => m[1]);
  for (const link of mdLinks) {
    const target = join(ROOT, link.startsWith('../') ? link.slice(3) : link);
    assert.ok(readFileSync(target, 'utf8').length > 0, `doc link missing: ${link}`);
  }
});

test('no TODO or placeholder stubs in docs', () => {
  const docs = ['docs/01-ollama-setup.md', 'docs/02-private-drafting.md', 'docs/03-prompt-card.md'];
  for (const d of docs) {
    const text = read(d);
    assert.ok(!/\bTODO\b|\bFIXME\b|lorem ipsum|placeholder content/gi.test(text), `${d} must not contain stubs or placeholder content`);
  }
});
