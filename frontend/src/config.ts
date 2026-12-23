// update on every release

export const SITE_NAME = 'Pipkite';
export const VERSION = '1.1.4';
export const CONTENT_UPDATED = '2026-12-21';

// empty = hidden
export const CONTACT_EMAIL = 'support@pipkite.com';
export const GITHUB_URL = 'https://github.com/ImMrHak/Pipkite';
export const TELEGRAM_URL = 'https://t.me/pipkite';
export const YOUTUBE_URL = 'https://www.youtube.com/@Pipkite-Trade';
// ideas and improvement requests arrive as GitHub issues
export const IDEAS_URL = `${GITHUB_URL}/issues/new`;
// official profiles for schema.org sameAs
export const SAME_AS: string[] = [GITHUB_URL, TELEGRAM_URL, YOUTUBE_URL, 'https://www.wikidata.org/wiki/Q142830925'];
export const RELEASE_DATE = '2026-12-21';
// every release, newest first: the changelog page lists them with the notes in i18n changelog.releases
export const RELEASES = [
  { version: '1.1.4', date: '2026-12-21' },
  { version: '1.1.3', date: '2026-12-20' },
  { version: '1.1.2', date: '2026-12-06' },
  { version: '1.1.1', date: '2026-12-05' },
  { version: '1.1.0', date: '2026-12-04' },
  { version: '1.0.9', date: '2026-12-02' },
  { version: '1.0.8', date: '2026-11-30' },
  { version: '1.0.7', date: '2026-11-27' },
  { version: '1.0.6', date: '2026-11-27' },
  { version: '1.0.5', date: '2026-11-05' },
  { version: '1.0.4', date: '2026-11-04' },
  { version: '1.0.3', date: '2026-11-04' },
  { version: '1.0.2', date: '2026-11-01' },
  { version: '1.0.1', date: '2026-11-01' },
  { version: '1.0.0', date: '2026-09-30' },
] as const;

// "{version}" becomes VERSION, so a GitHub base like .../releases/download/v{version} follows every release
const downloadBase = (import.meta.env.PUBLIC_DOWNLOAD_BASE ?? '/downloads').replace(/\{version\}/g, VERSION).replace(/\/$/, '');
export const API_BASE = (import.meta.env.PUBLIC_API_BASE || '/api/v1').replace(/\/$/, '');

// hide the public download counter until it reaches this (0 = always show)
export const DOWNLOADS_PUBLIC_MIN = Number(import.meta.env.PUBLIC_DOWNLOADS_MIN ?? 0);

export const DOWNLOADS = {
  installer: {
    name: `Pipkite-${VERSION}-setup.exe`,
    url: `${downloadBase}/Pipkite-${VERSION}-setup.exe`,
    size: '29.6 MB',
    sha256: '541424343a923b6d08fb39d5d8c7b8c3146c8c5a9a2fb42acd5052eebac05938',
  },
  portable: {
    name: `Pipkite-${VERSION}-win-x64.zip`,
    url: `${downloadBase}/Pipkite-${VERSION}-win-x64.zip`,
    size: '33.6 MB',
    sha256: '2249ea2b9c89d49fe1ee3ecb8fcb6fa104269e18de203321f651ce4380a8e996',
  },
} as const;

// Ryzen 5 7600X, Win 11, Release x64, journal on
export const BENCH = {
  ownOverheadP50Ms: 2.9,
  ownOverheadP95Ms: 3.9,
  ownOverheadBeforeP50Ms: 15.5,
  parseP50Us: 1.6,
  parseP95Us: 5.5,
  parseThroughput: 445_702,
  decisionP95Ms: 1.07,
  pipeRoundTripUs: 18.8,
  flushesPerOrder: 1,
  flushesBefore: 4,
  machine: 'AMD Ryzen 5 7600X · Windows 11 · NVMe SSD',
};

// our own measurements of other copiers (telegram msg -> order sent), same machine/broker.
// empty = section hidden. these end up public, so only real numbers.
export const COMPARISON: { label: string; p50Ms: number }[] = [
  // { label: 'Copier A', p50Ms: 0 },
  // { label: 'Copier B', p50Ms: 0 },
];
export const COMPARISON_METHOD = '';

// /vps: the company whose servers Pipkite VPS resells, named in the "Powered by" badge. The plans and prices come
// from the backend at runtime, so the page never shows a price the store wouldn't charge.
export const VPS_PROVIDER = 'GoVPSFX';
// the date the VPS terms last changed (not CONTENT_UPDATED: terms date from when their text changes)
export const VPS_TERMS_UPDATED = '2026-12-23';

// /security-thanks: people who privately reported a real security problem, newest first, added with their OK
// once it's fixed. url is optional (their site or GitHub profile). findings names a list in i18n
// securityThanks.findings: only what was patched, shown with the version that fixed it.
export const SECURITY_THANKS: { name: string; url?: string; date: string; fixedIn?: string; findings?: 'audit-2026-12' }[] = [
  { name: 'Amine Jeait', url: 'https://github.com/AmineJeait', date: '2026-12-06', fixedIn: '1.1.2', findings: 'audit-2026-12' },
];
