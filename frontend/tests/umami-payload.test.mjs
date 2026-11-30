import assert from 'node:assert/strict';
import test from 'node:test';
import { analyticsOptedOut, analyticsWebsiteId, sanitizeAnalyticsPayload } from '../src/analytics/payload.ts';

const context = {
  websiteId: '10000000-0000-4000-8000-000000000001',
  hostname: 'pipkite.example',
  path: '/ar/contact',
  language: 'ar',
  referrer: 'https://search.example/private?email=visitor%40example.invalid#fragment',
};

test('requires a public website UUID before configuring analytics', () => {
  assert.equal(analyticsWebsiteId(` ${context.websiteId} `), context.websiteId);
  for (const value of [undefined, '', 'not-a-website-id', `${context.websiteId}?private=secret`]) {
    assert.equal(analyticsWebsiteId(value), undefined);
  }
});

test('honors Global Privacy Control and Do Not Track', () => {
  assert.equal(analyticsOptedOut({}), false);
  assert.equal(analyticsOptedOut({ globalPrivacyControl: false, doNotTrack: '0' }), false);
  assert.equal(analyticsOptedOut({ globalPrivacyControl: true, doNotTrack: '0' }), true);
  for (const doNotTrack of ['1', 'yes', 1]) {
    assert.equal(analyticsOptedOut({ doNotTrack }), true);
  }
});

test('builds pageviews from the localized route and referral origin', () => {
  const payload = sanitizeAnalyticsPayload('event', {
    url: '/account?email=visitor@example.invalid',
    title: 'visitor@example.invalid',
    hostname: 'wrong.example',
    referrer: 'https://wrong.example/',
    screen: '1920x1080',
    id: 'private-id',
    data: { email: 'visitor@example.invalid' },
  }, context);
  assert.ok(payload);
  assert.equal(payload.url, '/ar/contact');
  assert.equal(payload.hostname, context.hostname);
  assert.equal(payload.website, context.websiteId);
  assert.equal(payload.language, 'ar');
  const referrer = new URL(payload.referrer);
  assert.equal(referrer.origin, 'https://search.example');
  assert.equal(referrer.pathname + referrer.search + referrer.hash, '/');
  assert.doesNotMatch(JSON.stringify(payload), /private-id|visitor|wrong\.example/);
});

test('keeps only the approved download kind', () => {
  const raw = { name: 'download_click', data: { kind: 'zip', license: 'private-key' } };
  const path = { ...context, path: '/ar/download' };
  const payload = sanitizeAnalyticsPayload('event', raw, path);
  assert.equal(payload?.name, 'download_click');
  assert.deepEqual(payload?.data, { kind: 'zip' });
  assert.equal(sanitizeAnalyticsPayload('event', { ...raw, data: { kind: 'unknown' } }, path), null);
});

test('form events contain no customer or request data', () => {
  for (const [name, path] of [
    ['support_request_accepted', '/ar/contact'],
    ['license_request_succeeded', '/ar/license'],
  ]) {
    const payload = sanitizeAnalyticsPayload('event', {
      name,
      data: { name: 'Private name', email: 'visitor@example.invalid', reference: 'private-reference' },
    }, { ...context, path });
    assert.equal(payload?.name, name);
    assert.equal(payload?.data, undefined);
    assert.doesNotMatch(JSON.stringify(payload), /private-reference|visitor@example\.invalid|Private name/);
  }
});

test('rejects unknown events, tracking types, and unexpected paths', () => {
  assert.equal(sanitizeAnalyticsPayload('event', { name: 'unknown' }, context), null);
  assert.equal(sanitizeAnalyticsPayload('identify', { id: 'private-id' }, context), null);
  for (const path of ['/ar/admin', '/ar/contact?token=private', '/ar/contact#contact']) {
    assert.equal(sanitizeAnalyticsPayload('event', {}, { ...context, path }), null);
  }
});
