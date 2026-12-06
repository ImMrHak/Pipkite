// update on every release

export const SITE_NAME = 'Pipkite';
export const VERSION = '1.1.1';
export const CONTENT_UPDATED = '2026-12-05';

// empty = hidden
export const CONTACT_EMAIL = 'support@pipkite.com';
export const GITHUB_URL = 'https://github.com/ImMrHak/Pipkite';
export const TELEGRAM_URL = 'https://t.me/pipkite';
export const YOUTUBE_URL = 'https://www.youtube.com/@Pipkite-Trade';
// ideas and improvement requests arrive as GitHub issues
export const IDEAS_URL = `${GITHUB_URL}/issues/new`;
// official profiles for schema.org sameAs
export const SAME_AS: string[] = [GITHUB_URL, TELEGRAM_URL, YOUTUBE_URL];
export const RELEASE_DATE = '2026-12-05';
// every release, newest first: the changelog page lists them with the notes in i18n changelog.releases
export const RELEASES = [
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
    size: '29.3 MB',
    sha256: '543a04e8495f3e831a6c7f8e236d9c4eac92d28a0f49a5995366a61b93c088c9',
  },
  portable: {
    name: `Pipkite-${VERSION}-win-x64.zip`,
    url: `${downloadBase}/Pipkite-${VERSION}-win-x64.zip`,
    size: '33.1 MB',
    sha256: 'c71dfdb12e1a6370653b0e73dd43d50120dc401334d056627197d53e7b3bdb79',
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

// /security-thanks: people who privately reported a real security problem, newest first, added with their OK
// once it's fixed. url is optional (their site or GitHub profile).
export const SECURITY_THANKS: { name: string; url?: string; date: string }[] = [
  // { name: 'Jane Doe', url: 'https://github.com/janedoe', date: '2027-01-15' },
];
