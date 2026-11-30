import { isLang, localize } from '../i18n/config';
import {
  ANALYTICS_SCRIPT_PATH, analyticsOptedOut, analyticsWebsiteId, isAnalyticsPage, sanitizeAnalyticsPayload,
  type WebsiteAction,
} from './payload';

type Tracker = { track(name?: WebsiteAction, data?: { kind: string }): Promise<unknown> };
type AnalyticsWindow = Window & {
  umami?: Tracker;
  doNotTrack?: string | null;
  pipkiteAnalyticsBeforeSend?: (type: string, payload: unknown) => ReturnType<typeof sanitizeAnalyticsPayload>;
};

let trackerReady: Promise<Tracker | undefined> | undefined;

function optedOut() {
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean; msDoNotTrack?: string };
  const browser = window as AnalyticsWindow;
  return analyticsOptedOut({
    globalPrivacyControl: nav.globalPrivacyControl,
    doNotTrack: nav.doNotTrack ?? browser.doNotTrack ?? nav.msDoNotTrack,
  });
}

function track(name?: WebsiteAction, kind?: string) {
  if (!trackerReady || optedOut()) return;
  void trackerReady.then((tracker) => {
    if (!tracker || optedOut()) return;
    return name ? tracker.track(name, kind ? { kind } : undefined) : tracker.track();
  }).catch(() => {});
}

export function startWebsiteAnalytics() {
  const { analyticsWebsite, analyticsOrigin, page, lang } = document.body.dataset;
  const websiteId = analyticsWebsiteId(analyticsWebsite);
  if (trackerReady || !websiteId || analyticsOrigin !== location.origin || !page || !isLang(lang) || optedOut()) return;

  const path = localize(lang, page);
  if (!isAnalyticsPage(path)) return;
  const browser = window as AnalyticsWindow;
  const context = { websiteId, hostname: location.hostname, path, language: lang, referrer: document.referrer };
  browser.pipkiteAnalyticsBeforeSend = (type, payload) =>
    optedOut() ? null : sanitizeAnalyticsPayload(type, payload, context);

  trackerReady = new Promise((resolve) => {
    const script = document.createElement('script');
    script.async = true;
    script.src = ANALYTICS_SCRIPT_PATH;
    script.referrerPolicy = 'no-referrer';
    script.dataset.websiteId = websiteId;
    script.dataset.hostUrl = `${location.origin}/_analytics`;
    script.dataset.domains = location.hostname;
    script.dataset.autoTrack = 'false';
    script.dataset.excludeSearch = 'true';
    script.dataset.excludeHash = 'true';
    script.dataset.doNotTrack = 'true';
    script.dataset.fetchCredentials = 'omit';
    script.dataset.beforeSend = 'pipkiteAnalyticsBeforeSend';
    script.addEventListener('load', () => resolve(browser.umami), { once: true });
    script.addEventListener('error', () => resolve(undefined), { once: true });
    document.head.append(script);
  });
  track();
}

export function trackWebsiteAction(name: WebsiteAction, downloadKind?: string) {
  if (name === 'download_click') {
    if (downloadKind === 'installer') track(name, 'installer');
    else if (downloadKind === 'portable') track(name, 'zip');
  } else {
    track(name);
  }
}
