import {
  ApiError,
  call,
  fill,
  forgetOrder,
  isPrice,
  joinParts,
  money,
  readOrders,
  startPayment,
  withVerification,
  type Price,
  type Start,
  type StoredOrder,
} from './common';

type OrderState = 'awaiting_payment' | 'confirming' | 'partially_paid' | 'payment_failed' | 'preparing' | 'ready' | 'delayed' | 'refunded';
type Login = { ip: string | null; port: number; username: string | null };
type OrderView = {
  kind: string;
  status: OrderState;
  plan: string;
  months: number;
  amount: string;
  server: (Login & { password: string | null }) | null;
};
type Server = Login & {
  id: string;
  plan: string;
  hasPassword: boolean;
  status: 'active' | 'on_hold' | 'deleted';
  power: string;
  paidTo: string | null;
  holdTo: string | null;
  renewal: Price[];
};
type Account = { email: string; servers: Server[] };
type Action = 'start' | 'reboot' | 'shutdown' | 'password';
type Words = { title: string; text: string };
type Text = {
  locale: string;
  months: Record<string, string>;
  loading: string;
  orderTitle: string;
  renewalTitle: string;
  states: Record<OrderState | 'renewed' | 'readyNoLogin', Words>;
  status: Record<Server['status'], string>;
  power: Record<'running' | 'stopped', string>;
  paidUntil: string;
  endedHold: string;
  ended: string;
  deletedNote: string;
  show: string;
  hide: string;
  confirm: Record<'reboot' | 'shutdown' | 'password', string>;
  done: Record<Action, string>;
  errors: Record<'email' | 'limited' | 'verification' | 'unavailable' | 'provider' | 'onHold' | 'noPassword' | 'payment' | 'failed', string>;
  linkSent: string;
  linkExpired: string;
  signingIn: string;
  signInAgain: string;
};

const LOOK: Record<OrderState, { icon: string; tone: string }> = {
  awaiting_payment: { icon: 'clock', tone: '' },
  confirming: { icon: 'clock', tone: '' },
  partially_paid: { icon: 'alert', tone: 'warn' },
  payment_failed: { icon: 'alert', tone: 'bad' },
  preparing: { icon: 'refresh', tone: '' },
  ready: { icon: 'check', tone: 'good' },
  delayed: { icon: 'alert', tone: 'warn' },
  refunded: { icon: 'info', tone: '' },
};
const POLL_FOR = 2 * 3600_000;
const SERVER_ID = /^[0-9a-f]{24}$/;
// what goes into the .rdp file: one line each, so no line breaks or spaces can sneak in
const RDP_HOST = /^[0-9A-Za-z.-]{1,253}$/;
const RDP_USER = /^[\x21-\x7e]{1,64}$/;

function powerOf(raw: string): 'running' | 'stopped' | 'unknown' {
  if (raw === 'running') return 'running';
  return ['stopped', 'shutdown', 'shutoff'].includes(raw) ? 'stopped' : 'unknown';
}

function downloadRdp(host: string, port: number, user: string) {
  const lines = [`full address:s:${host}:${port}`, `username:s:${user}`];
  const url = URL.createObjectURL(new Blob([lines.join('\r\n') + '\r\n'], { type: 'application/x-rdp' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `pipkite-vps-${host.replace(/[^0-9A-Za-z]+/g, '-')}.rdp`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

export function mountServers(root: HTMLElement) {
  const text = JSON.parse(root.dataset.text!) as Text;
  const api = root.dataset.api!;
  const lang = root.dataset.lang!;
  const one = <T extends Element = HTMLElement>(selector: string, from: ParentNode = root) => from.querySelector<T>(selector)!;
  const make = (name: string) =>
    document.querySelector<HTMLTemplateElement>(`[data-${name}-template]`)!.content.firstElementChild!.cloneNode(true) as HTMLElement;
  const icons = document.querySelector<HTMLTemplateElement>('[data-icon-templates]')!.content;

  const ordersBox = one('[data-orders]');
  const loading = one('[data-loading]');
  const account = one('[data-account]');
  const list = one('[data-server-list]');
  const noServers = one('[data-no-servers]');
  const signIn = one('[data-sign-in]');
  const loginForm = one<HTMLFormElement>('[data-login-form]');
  const loginEmail = one<HTMLInputElement>('[name=email]', loginForm);
  const loginButton = one<HTMLButtonElement>('button[type=submit]', loginForm);
  const loginStatus = one('[data-login-status]', loginForm);

  const monthsLabel = (n: number) => text.months[String(n)] ?? String(n);
  const when = (iso: string) => new Date(iso).toLocaleString(text.locale, { dateStyle: 'long', timeStyle: 'short' });
  let signedIn = false;

  function say(target: HTMLElement, message: string, isError = false) {
    target.textContent = message;
    target.toggleAttribute('data-error', isError);
    if (isError && message) target.focus();
  }

  function errorText(error: unknown) {
    const code = error instanceof Error ? error.message : '';
    if (code.startsWith('verification')) return text.errors.verification;
    if (code === 'too_many_requests') return text.errors.limited;
    if (code === 'invalid_email') return text.errors.email;
    if (code === 'server_on_hold') return text.errors.onHold;
    if (code === 'server_gone') return text.deletedNote;
    if (code === 'no_password') return text.errors.noPassword;
    if (code.startsWith('provider_')) return text.errors.provider;
    if (code === 'payment_unavailable') return text.errors.payment;
    if (['store_closed', 'email_unavailable', 'email_failed'].includes(code)) return text.errors.unavailable;
    return text.errors.failed;
  }

  // the login of a server: address, user, password on request, and a Remote Desktop file
  function loginBlock(login: Login, password: (() => Promise<string>) | null, report: (message: string, isError?: boolean) => void) {
    const block = make('login');
    const host = login.ip ?? '';
    const address = login.port > 0 ? `${host}:${login.port}` : host;
    one('[data-address]', block).textContent = address;
    one('[data-copy-address]', block).dataset.copy = address;
    one('[data-user]', block).textContent = login.username ?? '';
    one('[data-copy-user]', block).dataset.copy = login.username ?? '';

    const out = one('[data-password]', block);
    const show = one<HTMLButtonElement>('[data-show-password]', block);
    const copy = one<HTMLButtonElement>('[data-copy-password]', block);
    const masked = out.textContent;
    let known: string | undefined;
    const reveal = (value: string) => {
      known = value;
      out.textContent = value;
      copy.dataset.copy = value;
      copy.hidden = false;
      show.textContent = text.hide;
    };
    if (!password) {
      out.textContent = '—';
      show.hidden = true;
    }
    show.addEventListener('click', async () => {
      if (!copy.hidden) {
        out.textContent = masked;
        copy.hidden = true;
        show.textContent = text.show;
        return;
      }
      if (known) return reveal(known);
      show.disabled = true;
      try {
        reveal(await password!());
      } catch (error) {
        if (!signedOut(error)) report(errorText(error), true);
      } finally {
        show.disabled = false;
      }
    });

    const rdp = one<HTMLButtonElement>('[data-rdp]', block);
    const port = login.port > 0 ? login.port : 3389;
    if (RDP_HOST.test(host) && port < 65536 && RDP_USER.test(login.username ?? '')) {
      rdp.addEventListener('click', () => downloadRdp(host, port, login.username!));
    } else {
      rdp.parentElement!.hidden = true;
    }
    return { block, reveal };
  }

  // ---- orders this browser paid for ----

  const orders = new Map<string, { order: StoredOrder; card: HTMLElement; timer?: number }>();
  const waiting = new Set<string>();
  const openedAt = Date.now();

  function dropOrder(token: string) {
    const entry = orders.get(token);
    if (entry) {
      window.clearTimeout(entry.timer);
      entry.card.remove();
    }
    orders.delete(token);
    forgetOrder(token);
    ordersBox.hidden = orders.size === 0;
  }

  function addOrder(order: StoredOrder) {
    const card = make('order');
    one('[data-kind]', card).textContent = text.orderTitle;
    one('[data-reference]', card).textContent = order.reference;
    one('[data-title]', card).textContent = text.loading;
    one('[data-forget]', card).addEventListener('click', () => dropOrder(order.token));
    ordersBox.append(card);
    ordersBox.hidden = false;
    orders.set(order.token, { order, card });
    void poll(order.token);
  }

  function later(token: string, ms: number) {
    const entry = orders.get(token);
    if (!entry || Date.now() - openedAt > POLL_FOR) return;
    window.clearTimeout(entry.timer);
    entry.timer = window.setTimeout(() => {
      if (document.hidden) waiting.add(token);
      else void poll(token);
    }, ms);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) return;
    for (const token of waiting) void poll(token);
    waiting.clear();
  });

  async function poll(token: string) {
    const entry = orders.get(token);
    if (!entry) return;
    let view: OrderView;
    try {
      view = await call<OrderView>(`${api}/vps/orders/current`, { headers: { 'X-Pipkite-Order': token }, credentials: 'omit' });
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) dropOrder(token);
      else later(token, 30_000);
      return;
    }
    const before = entry.card.dataset.state;
    showOrder(entry.card, entry.order, view);
    if (view.status === 'ready' && before && before !== 'ready' && signedIn) void loadAccount();
    if (view.status === 'ready' || view.status === 'refunded') return;
    const fast = view.status === 'confirming' || view.status === 'preparing';
    later(token, fast ? 5_000 : view.status === 'awaiting_payment' || view.status === 'partially_paid' ? 15_000 : 60_000);
  }

  function showOrder(card: HTMLElement, order: StoredOrder, view: OrderView) {
    const state: OrderState = view.status in LOOK ? view.status : 'preparing';
    const renewal = view.kind === 'renewal';
    const login = !renewal && state === 'ready' ? view.server : null;
    const words =
      state === 'ready' ? (renewal ? text.states.renewed : login ? text.states.ready : text.states.readyNoLogin) : text.states[state];
    card.dataset.state = state;
    one('[data-kind]', card).textContent = renewal ? text.renewalTitle : text.orderTitle;
    one('[data-summary]', card).textContent = joinParts(view.plan, monthsLabel(view.months), money(text.locale, view.amount));
    one('[data-title]', card).textContent = words.title;
    one('[data-text]', card).textContent = words.text;

    const icon = one('[data-icon]', card);
    icon.dataset.tone = LOOK[state].tone;
    icon.replaceChildren(icons.querySelector(`[data-icon-name="${LOOK[state].icon}"]`)!.cloneNode(true));

    const actions = one('[data-actions]', card);
    actions.replaceChildren();
    if (state === 'awaiting_payment' || state === 'partially_paid') {
      const pay = make('pay') as HTMLAnchorElement;
      pay.href = order.payUrl;
      actions.append(pay);
    } else if (state === 'payment_failed' && !renewal) {
      actions.append(make('reorder'));
    }

    const ready = one('[data-ready]', card);
    if (login && !ready.dataset.filled) {
      const secret = login.password;
      const block = loginBlock(login, secret ? async () => secret : null, () => {});
      one('[data-login-slot]', card).replaceChildren(block.block);
      ready.dataset.filled = '';
      ready.hidden = false;
    }
  }

  // ---- signed in: the servers of this email ----

  function signedOut(error: unknown) {
    if (!(error instanceof ApiError) || error.status !== 401) return false;
    showSignIn(text.signInAgain);
    return true;
  }

  function showSignIn(message = '', isError = false) {
    signedIn = false;
    account.hidden = true;
    list.replaceChildren();
    signIn.hidden = false;
    say(loginStatus, message, isError);
  }

  function serverCard(server: Server) {
    const card = make('server');
    const status = one('[data-server-status]', card);
    const report = (message: string, isError = false) => say(status, message, isError);
    const base = `${api}/vps/servers/${server.id}`;
    one('[data-plan]', card).textContent = server.plan;

    const badge = one('[data-status]', card);
    badge.textContent = text.status[server.status] ?? '';
    badge.dataset.tone = server.status === 'active' ? 'good' : server.status === 'on_hold' ? 'warn' : '';
    one('[data-dates]', card).textContent =
      server.status === 'active'
        ? server.paidTo
          ? fill(text.paidUntil, { date: when(server.paidTo) })
          : ''
        : server.status === 'on_hold'
          ? server.holdTo
            ? fill(text.endedHold, { date: when(server.holdTo) })
            : text.ended
          : text.deletedNote;

    if (server.status === 'active') {
      const login = loginBlock(
        server,
        server.hasPassword ? () => call<{ password: string }>(`${base}/password`).then((r) => r.password) : null,
        report,
      );
      const slot = one('[data-login-slot]', card);
      slot.append(login.block);
      slot.hidden = false;

      let power = powerOf(server.power);
      const powerBadge = one('[data-power]', card);
      const actions = one('[data-power-actions]', card);
      const buttons = [...actions.querySelectorAll<HTMLButtonElement>('[data-action]')];
      const showPower = () => {
        powerBadge.hidden = power === 'unknown';
        if (power !== 'unknown') powerBadge.textContent = text.power[power];
        powerBadge.dataset.tone = power === 'running' ? 'good' : '';
        one('[data-action=start]', actions).hidden = power === 'running';
        one('[data-action=reboot]', actions).hidden = power === 'stopped';
        one('[data-action=shutdown]', actions).hidden = power === 'stopped';
      };
      showPower();
      actions.hidden = false;

      for (const button of buttons) {
        button.addEventListener('click', async () => {
          const action = button.dataset.action as Action;
          const question = action === 'start' ? '' : text.confirm[action];
          if (question && !window.confirm(question)) return;
          buttons.forEach((b) => (b.disabled = true));
          report('');
          try {
            if (action === 'password') {
              login.reveal((await call<{ password: string }>(`${base}/password`, { method: 'POST' })).password);
            } else {
              await call(`${base}/${action}`, { method: 'POST' });
              if (action !== 'reboot') power = action === 'start' ? 'running' : 'stopped';
              showPower();
            }
            report(text.done[action]);
          } catch (error) {
            if (!signedOut(error)) report(errorText(error), true);
          } finally {
            buttons.forEach((b) => (b.disabled = false));
          }
        });
      }
    }

    const prices = server.status === 'deleted' || !Array.isArray(server.renewal) ? [] : server.renewal.filter(isPrice);
    if (prices.length) {
      const renew = one<HTMLFormElement>('[data-renew]', card);
      const select = one<HTMLSelectElement>('select', renew);
      const submit = one<HTMLButtonElement>('button[type=submit]', renew);
      select.replaceChildren(...prices.map((p) => new Option(joinParts(monthsLabel(p.months), money(text.locale, p.total)), String(p.months))));
      renew.hidden = false;
      renew.addEventListener('submit', async (event) => {
        event.preventDefault();
        submit.disabled = true;
        report('');
        try {
          const start = await call<Start>(`${base}/renew`, { method: 'POST', body: { months: Number(select.value), lang } });
          if (startPayment(start)) return; // leaving for the payment page
          report(text.errors.failed, true);
        } catch (error) {
          if (!signedOut(error)) report(errorText(error), true);
        }
        submit.disabled = false;
      });
    }
    return card;
  }

  async function loadAccount() {
    try {
      const data = await call<Account>(`${api}/vps/servers`);
      const servers = Array.isArray(data?.servers) ? data.servers.filter((s) => s && SERVER_ID.test(s.id)) : [];
      signedIn = true;
      signIn.hidden = true;
      one('[data-email]').textContent = data.email;
      list.replaceChildren(...servers.map(serverCard));
      noServers.hidden = servers.length > 0;
      account.hidden = false;
      loading.hidden = true;
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        loading.hidden = true;
        if (signIn.hidden) showSignIn();
      } else {
        loading.textContent = text.errors.unavailable;
        loading.hidden = false;
      }
    }
  }

  one('[data-sign-out]').addEventListener('click', async () => {
    try {
      await call(`${api}/vps/session`, { method: 'DELETE' });
      showSignIn();
    } catch {
      loading.textContent = text.errors.unavailable;
      loading.hidden = false;
    }
  });

  let sending = false;
  loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending) return;
    const email = loginEmail.value.trim();
    if (!email || !loginEmail.checkValidity()) {
      say(loginStatus, text.errors.email, true);
      return;
    }
    sending = true;
    loginButton.disabled = true;
    say(loginStatus, '');
    try {
      await withVerification(
        (verification) => call(`${api}/vps/login`, { method: 'POST', body: { email, lang, verification }, credentials: 'omit' }),
        one('[data-verification]', loginForm),
        root.dataset.sitekey,
        lang,
        'vps_login',
      );
      say(loginStatus, text.linkSent);
    } catch (error) {
      say(loginStatus, errorText(error), true);
    } finally {
      sending = false;
      loginButton.disabled = false;
    }
  });

  async function start() {
    // the emailed link: /vps/servers#login=<token>. The hash never reaches a server log; drop it from the address
    let problem = '';
    if (location.hash.startsWith('#login=')) {
      const token = location.hash.slice('#login='.length);
      history.replaceState(null, '', location.pathname + location.search);
      loading.textContent = text.signingIn;
      try {
        if (!/^[0-9a-f]{64}$/.test(token)) throw new ApiError(400, 'link_expired');
        await call(`${api}/vps/session`, { method: 'POST', body: { token } });
      } catch (error) {
        problem = error instanceof ApiError && error.code === 'link_expired' ? text.linkExpired : errorText(error);
      }
    }
    readOrders().forEach(addOrder);
    await loadAccount();
    if (problem && !signedIn) showSignIn(problem, true);
  }

  void start();
}
