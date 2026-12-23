// Shared by the store (/vps) and My servers (/vps/servers).
import { verifyVisitor } from '../support/turnstile';

export type Price = { months: number; discountPercent: number; total: string };
export type Start = { reference: string; token: string; payUrl: string };
export type StoredOrder = Start & { at: number };

// Order tokens stay in this browser so the buyer can follow the order after paying. The token shows the server's
// login for a day after delivery, so it never goes in a URL.
const ORDERS = 'pipkite.vps-orders.v1';
const KEEP_FOR = 30 * 24 * 3600_000;
const MAX_ORDERS = 10;
const REFERENCE = /^VPS-[A-Z2-9]{10}$/;
const TOKEN = /^[0-9a-f]{64}$/;

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
  ) {
    super(code);
  }
}

type Options = { method?: string; body?: unknown; headers?: Record<string, string>; credentials?: RequestCredentials };

export async function call<T>(url: string, options: Options = {}): Promise<T> {
  const response = await fetch(url, {
    method: options.method ?? 'GET',
    headers: { ...(options.body === undefined ? {} : { 'Content-Type': 'application/json' }), ...options.headers },
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
    credentials: options.credentials ?? 'same-origin',
    referrerPolicy: 'no-referrer',
    cache: 'no-store',
    signal: AbortSignal.timeout(30_000),
  });
  const data = response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) {
    const code = response.status === 429 ? 'too_many_requests' : typeof data?.code === 'string' ? data.code : 'unavailable';
    throw new ApiError(response.status, code);
  }
  return data as T;
}

// Posts once without a token; if the backend asks for the Turnstile check, shows it and posts again.
export async function withVerification<T>(
  send: (verification?: string) => Promise<T>,
  container: HTMLElement,
  sitekey: string | undefined,
  lang: string,
  action: string,
): Promise<T> {
  try {
    return await send();
  } catch (error) {
    if (!(error instanceof ApiError) || error.code !== 'verification_required' || !sitekey) throw error;
    return await send(await verifyVisitor(container, sitekey, lang, action));
  }
}

export const fill = (template: string, values: Record<string, string>) =>
  template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);

// a left-to-right isolate, so an amount looks the same inside Arabic text as on its own ("17.99 US$", not "$US 17.99")
export const money = (locale: string, amount: string | number) =>
  `\u2066${Number(amount).toLocaleString(locale, { style: 'currency', currency: 'USD' }).replace(/[\u200e\u200f\u061c]/g, '')}\u2069`;

// " · " between parts that each keep their own direction, so Latin and Arabic parts stay in order in Arabic text
export const joinParts = (...parts: string[]) => parts.map((part) => `\u2068${part}\u2069`).join(' · ');

export const isPrice = (p: unknown): p is Price => {
  const price = p as Price | null;
  return (
    !!price &&
    Number.isInteger(price.months) &&
    price.months >= 1 &&
    price.months <= 12 &&
    Number.isInteger(price.discountPercent) &&
    typeof price.total === 'string' &&
    /^\d{1,7}\.\d{2}$/.test(price.total)
  );
};

function safePayUrl(value: unknown) {
  if (typeof value !== 'string') return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || (url.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(url.hostname));
  } catch {
    return false;
  }
}

export function readOrders(): StoredOrder[] {
  try {
    const list: unknown = JSON.parse(localStorage.getItem(ORDERS) ?? '[]');
    if (!Array.isArray(list)) return [];
    const now = Date.now();
    return list
      .filter(
        (o: StoredOrder) =>
          o &&
          REFERENCE.test(o.reference) &&
          TOKEN.test(o.token) &&
          safePayUrl(o.payUrl) &&
          typeof o.at === 'number' &&
          o.at <= now &&
          now - o.at < KEEP_FOR,
      )
      .slice(0, MAX_ORDERS);
  } catch {
    return [];
  }
}

function writeOrders(list: StoredOrder[]) {
  try {
    if (list.length) localStorage.setItem(ORDERS, JSON.stringify(list));
    else localStorage.removeItem(ORDERS);
  } catch {
    /* Storage is optional: the emails and My servers still work. */
  }
}

export function forgetOrder(token: string) {
  writeOrders(readOrders().filter((o) => o.token !== token));
}

// Remembers the order, then leaves for the payment page. False if the answer doesn't look right.
export function startPayment(start: Start) {
  if (!start || !REFERENCE.test(start.reference) || !TOKEN.test(start.token) || !safePayUrl(start.payUrl)) return false;
  const order = { reference: start.reference, token: start.token, payUrl: start.payUrl, at: Date.now() };
  writeOrders([order, ...readOrders().filter((o) => o.token !== order.token)].slice(0, MAX_ORDERS));
  location.assign(start.payUrl);
  return true;
}
