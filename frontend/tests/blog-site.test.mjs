import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { BLOG_DATES } from '../src/blog/dates.ts';

const dist = new URL('../dist/', import.meta.url);
const read = (file) => readFile(new URL(file, dist), 'utf8');
const pages = ['blog', ...Object.keys(BLOG_DATES).map((slug) => `blog/${slug}`)];

for (const prefix of ['', 'fr/']) {
  for (const page of pages) {
    test(`publishes /${prefix}${page}`, async () => {
      const html = await read(`${prefix}${page}.html`);
      assert.match(html, new RegExp(`rel="canonical" href="https://[^/"]+/${prefix}${page}"`));
      const langs = [...html.matchAll(/rel="alternate" hreflang="([^"]+)"/g)].map((m) => m[1]);
      assert.deepEqual(langs, ['en', 'fr', 'x-default']);
      assert.equal(html.match(/<h1/g)?.length, 1);
      assert.doesNotMatch(html, /"@type":"Person"/); // written by Pipkite, never by a named person
      if (page !== 'blog') {
        assert.match(html, /(?:By|Par) Pipkite · /);
        assert.match(html, /"@type":"BlogPosting"[^]*?"author":\{"@id":"[^"]+#organization"\}/);
        assert.match(html, /<h2 id="faq">/);
        const faq = html.match(/"@type":"FAQPage".*?"mainEntity":(\[.*?\])\}/)?.[1];
        assert.ok(faq, 'FAQPage data');
        const questions = [...faq.matchAll(/"@type":"Question","name":"([^"]+)"/g)].map((m) => m[1]);
        assert.ok(questions.length >= 4, `${questions.length} questions`);
        for (const q of questions) assert.ok(html.includes(`<h3>${q.replace(/'/g, '&#39;')}</h3>`) || html.includes(`<h3>${q}</h3>`), `question shown: ${q}`);
      }

      const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
      for (const [, href] of html.matchAll(/<a\b[^>]*?href="([/#][^"]*)"/g)) {
        const [path, hash] = href.split('#');
        if (!path) assert.ok(ids.has(hash), `${href} has no target`);
        else if (!path.startsWith('/downloads/')) {
          assert.ok(existsSync(new URL(path === '/' ? 'index.html' : `${path.slice(1)}.html`, dist)), `${href} is broken`);
        }
      }
    });
  }
}

test('lists every blog page in the sitemap', async () => {
  const sitemap = await read('sitemap-0.xml');
  for (const prefix of ['', 'fr/']) for (const page of pages) assert.ok(sitemap.includes(`/${prefix}${page}</loc>`), `${prefix}${page}`);
  assert.ok(!sitemap.includes('/es/blog'));
});
