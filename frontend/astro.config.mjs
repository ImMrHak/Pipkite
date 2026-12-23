// @ts-check
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { createHash } from 'node:crypto';
import { THEME_SCRIPT } from './src/theme-script.mjs';
import { CONTENT_UPDATED } from './src/config';
import { BLOG_DATES } from './src/blog/dates';

const env = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');

// must be the real domain in prod (canonicals, sitemap, og)
const site = (env.SITE_URL || 'https://pipkite.com').replace(/\/$/, '');

// only needed when the API lives on another origin
const apiOrigin = /^https?:\/\//.test(env.PUBLIC_API_BASE ?? '') ? new URL(env.PUBLIC_API_BASE).origin : null;
const turnstileOrigin = env.PUBLIC_SUPPORT_TURNSTILE_SITE_KEY?.trim() ? 'https://challenges.cloudflare.com' : null;
const donationsEnabled = ['BTC', 'SOL', 'ETH'].some((coin) => env[`PUBLIC_DONATION_${coin}_ADDRESS`]?.trim());

// astro hashes its own scripts, this one is ours
const themeScriptHash = `sha256-${createHash('sha256').update(THEME_SCRIPT).digest('base64')}`;

const LOCALES = { en: 'en', fr: 'fr', es: 'es', de: 'de', ru: 'ru', ar: 'ar' };

export default defineConfig({
  site,
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
  compressHTML: true,

  // the desktop app links to /get-license
  redirects: {
    '/get-license': '/license',
  },

  security: {
    // CSP as a <meta> tag. frame-ancestors/HSTS can't go in a meta, see deploy/
    csp: {
      algorithm: 'SHA-256',
      scriptDirective: {
        hashes: [/** @type {`sha256-${string}`} */ (themeScriptHash)],
        resources: turnstileOrigin ? ["'self'", turnstileOrigin] : undefined,
      },
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        `connect-src 'self' ${[apiOrigin, turnstileOrigin].filter(Boolean).join(' ')}`,
        "manifest-src 'self'",
        "media-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        `form-action 'self'${apiOrigin ? ` ${apiOrigin}` : ''}`,
        `frame-src ${turnstileOrigin ?? "'none'"}`,
        'upgrade-insecure-requests',
      ],
    },
  },

  vite: {
    plugins: [tailwindcss()],
    build: {
      assetsInlineLimit: 0,
    },
    server: {
      // dev: proxy to the local backend
      proxy: {
        '/api': 'http://localhost:8080',
      },
    },
  },

  integrations: [
    sitemap({
      filter: (page) => !page.includes('/get-license') && !/\/404$/.test(page) && (donationsEnabled || !/\/donate\/?$/.test(page)),
      // the real content date, google ignores lastmod that changes on every build
      lastmod: new Date(CONTENT_UPDATED),
      i18n: { defaultLocale: 'en', locales: LOCALES },
      serialize(item) {
        const path = new URL(item.url).pathname.replace(/^\/(fr|es|de|ru|ar)(?=\/|$)/, '') || '/';
        item.priority = path === '/' ? 1.0 : ['/download', '/telegram-to-mt5-copier'].includes(path) ? 0.9 : 0.7;
        const slug = path.match(/^\/blog\/(.+)$/)?.[1];
        const dates = Object.values(BLOG_DATES).map((d) => d.updated).sort();
        const blogDate = slug ? BLOG_DATES[/** @type {keyof typeof BLOG_DATES} */ (slug)]?.updated : path === '/blog' ? dates.at(-1) : null;
        if (blogDate) item.lastmod = new Date(blogDate).toISOString();
        const en = item.links?.find((l) => l.lang === 'en');
        // links is shared by all languages of a page, so copy it instead of pushing
        if (en) item.links = [...(item.links ?? []), { lang: 'x-default', url: en.url }];
        return item;
      },
    }),
  ],
});
