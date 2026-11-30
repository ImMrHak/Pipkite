import type { Lang } from '../i18n/config';

export const ANALYTICS_SCRIPT_PATH = '/_analytics/script.js';

const PAGE_PATH = /^(?:\/|\/(?:fr|es|ar)|(?:\/(?:fr|es|ar))?\/(?:download|license|telegram-to-mt5-copier|changelog|privacy|contact))$/;
const WEBSITE_ID = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

export type WebsiteAction = 'download_click' | 'license_request_succeeded' | 'support_request_accepted';
type PayloadContext = {
  websiteId: string;
  hostname: string;
  path: string;
  language: Lang;
  referrer: string;
};

export function analyticsWebsiteId(value: string | undefined) {
  const id = value?.trim();
  return id && WEBSITE_ID.test(id) ? id : undefined;
}

export function isAnalyticsPage(path: string) {
  return PAGE_PATH.test(path);
}

export function analyticsOptedOut({ globalPrivacyControl, doNotTrack }: {
  globalPrivacyControl?: boolean;
  doNotTrack?: string | number | null;
}) {
  return globalPrivacyControl === true || doNotTrack === '1' || doNotTrack === 1 || doNotTrack === 'yes';
}

function referringOrigin(referrer: string) {
  try {
    const url = new URL(referrer);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.origin : '';
  } catch {
    return '';
  }
}

export function sanitizeAnalyticsPayload(type: string, payload: unknown, context: PayloadContext) {
  if (type !== 'event' || !payload || typeof payload !== 'object' || !isAnalyticsPage(context.path)) return null;
  const { name, screen, data } = payload as { name?: unknown; screen?: unknown; data?: { kind?: unknown } };
  const page = {
    website: context.websiteId,
    hostname: context.hostname,
    url: context.path,
    language: context.language,
    referrer: referringOrigin(context.referrer),
    ...(typeof screen === 'string' && /^\d{1,5}x\d{1,5}$/.test(screen) ? { screen } : {}),
  };

  if (name === undefined) return page;
  if (name === 'license_request_succeeded' || name === 'support_request_accepted') return { ...page, name };
  if (name === 'download_click' && (data?.kind === 'installer' || data?.kind === 'zip')) {
    return { ...page, name, data: { kind: data.kind } };
  }
  return null;
}
