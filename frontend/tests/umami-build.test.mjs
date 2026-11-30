import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { analyticsWebsiteId } from '../src/analytics/payload.ts';

const dist = process.env.PIPKITE_TEST_DIST || fileURLToPath(new URL('../dist/', import.meta.url));
const read = (page) => readFile(join(dist, page), 'utf8');

test('public HTML exposes the configured public site ID and keeps first-party scripts permitted', async () => {
  const page = await read('index.html');
  const id = page.match(/\bdata-analytics-website="([^"]+)"/)?.[1];
  if (process.env.PUBLIC_UMAMI_WEBSITE_ID !== undefined) {
    assert.equal(id, analyticsWebsiteId(process.env.PUBLIC_UMAMI_WEBSITE_ID));
  }
  if (id) {
    assert.equal(analyticsWebsiteId(id), id);
    const origin = page.match(/\bdata-analytics-origin="([^"]+)"/)?.[1];
    const site = page.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    assert.ok(site);
    assert.equal(origin, new URL(site).origin);
  } else {
    assert.doesNotMatch(page, /data-analytics-origin=/);
  }

  const csp = page.match(/<meta http-equiv="content-security-policy" content="([^"]+)"/i)?.[1];
  const scriptSources = csp?.match(/\bscript-src ([^;]+)/)?.[1];
  assert.match(scriptSources ?? '', /(?:^|\s)'self'(?:\s|$)/);
});

test('404 pages omit analytics configuration in every language', async () => {
  for (const locale of ['', 'fr/', 'es/', 'ar/']) {
    assert.doesNotMatch(await read(`${locale}404.html`), /data-analytics-(?:website|origin)=/);
  }
});
