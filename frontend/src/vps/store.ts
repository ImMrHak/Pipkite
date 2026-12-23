import { ApiError, call, fill, isPrice, joinParts, money, startPayment, withVerification, type Price, type Start } from './common';

type Plan = {
  id: string;
  name: string;
  cpu: number;
  ramGb: number;
  diskGb: number;
  windows: string;
  recommended: boolean;
  prices: Price[];
};
type Catalog = { open: boolean; plans: Plan[] };
type Text = {
  locale: string;
  months: Record<string, string>;
  save: string;
  perMonth: string;
  total: string;
  cpu: string;
  ram: string;
  disk: string;
  orderTitle: string;
  status: Record<'sending' | 'opening' | 'email' | 'terms' | 'verification' | 'limited' | 'closed' | 'payment' | 'failed', string>;
};

const isPlan = (p: unknown): p is Plan => {
  const plan = p as Plan | null;
  return (
    !!plan &&
    typeof plan.id === 'string' &&
    typeof plan.name === 'string' &&
    [plan.cpu, plan.ramGb, plan.diskGb].every((n) => Number.isInteger(n) && n > 0) &&
    typeof plan.windows === 'string' &&
    Array.isArray(plan.prices) &&
    plan.prices.length > 0 &&
    plan.prices.every(isPrice)
  );
};

export function mountStore(root: HTMLElement) {
  const text = JSON.parse(root.dataset.text!) as Text;
  const api = root.dataset.api!;
  const lang = root.dataset.lang!;
  const periods = root.querySelector<HTMLFieldSetElement>('[data-periods]')!;
  const grid = root.querySelector<HTMLElement>('[data-plans]')!;
  const loading = root.querySelector<HTMLElement>('[data-plans-loading]')!;
  const closed = root.querySelector<HTMLElement>('[data-closed]')!;
  const periodTemplate = root.querySelector<HTMLTemplateElement>('[data-period-template]')!;
  const planTemplate = root.querySelector<HTMLTemplateElement>('[data-plan-template]')!;
  const dialog = root.querySelector<HTMLDialogElement>('[data-order-dialog]')!;
  const form = dialog.querySelector<HTMLFormElement>('[data-order-form]')!;
  const dialogTitle = dialog.querySelector<HTMLElement>('[data-order-title]')!;
  const dialogSpecs = dialog.querySelector<HTMLElement>('[data-order-specs]')!;
  const monthsSelect = dialog.querySelector<HTMLSelectElement>('[data-order-months]')!;
  const totalOut = dialog.querySelector<HTMLElement>('[data-order-total]')!;
  const email = form.querySelector<HTMLInputElement>('[name=email]')!;
  const terms = form.querySelector<HTMLInputElement>('[name=terms]')!;
  const verification = form.querySelector<HTMLElement>('[data-verification]')!;
  const status = form.querySelector<HTMLElement>('[data-order-status]')!;
  const submit = form.querySelector<HTMLButtonElement>('button[type=submit]')!;

  let plans: Plan[] = [];
  let months = 1;
  let chosen: Plan | undefined;
  let sending = false;

  const monthsLabel = (n: number) => text.months[String(n)] ?? String(n);
  const priceFor = (plan: Plan, n: number) => plan.prices.find((p) => p.months === n);
  const specs = (plan: Plan) =>
    joinParts(fill(text.cpu, { n: String(plan.cpu) }), fill(text.ram, { n: String(plan.ramGb) }), fill(text.disk, { n: String(plan.diskGb) }), plan.windows);

  function showClosed() {
    loading.hidden = true;
    periods.hidden = true;
    grid.replaceChildren();
    closed.hidden = false;
  }

  function renderPeriods() {
    // every plan sells the same periods; the discount is the period's
    const list = plans[0].prices;
    periods.querySelectorAll('label').forEach((l) => l.remove());
    for (const p of list) {
      const node = periodTemplate.content.firstElementChild!.cloneNode(true) as HTMLElement;
      const input = node.querySelector('input')!;
      input.value = String(p.months);
      input.checked = p.months === months;
      input.addEventListener('change', () => {
        months = p.months;
        updatePrices();
      });
      node.querySelector('[data-label]')!.textContent = monthsLabel(p.months);
      const save = node.querySelector<HTMLElement>('[data-save]')!;
      if (p.discountPercent > 0) {
        save.textContent = fill(text.save, { n: String(p.discountPercent) });
        save.hidden = false;
      }
      periods.append(node);
    }
    periods.hidden = list.length < 2;
  }

  function renderPlans() {
    grid.replaceChildren(
      ...plans.map((plan) => {
        const card = planTemplate.content.firstElementChild!.cloneNode(true) as HTMLElement;
        card.dataset.plan = plan.id;
        card.querySelector('[data-name]')!.textContent = plan.name;
        if (plan.recommended) {
          card.dataset.recommended = '';
          card.querySelector<HTMLElement>('[data-badge]')!.hidden = false;
          card.querySelector<HTMLElement>('[data-note]')!.hidden = false;
        }
        card.querySelector('[data-cpu]')!.textContent = fill(text.cpu, { n: String(plan.cpu) });
        card.querySelector('[data-ram]')!.textContent = fill(text.ram, { n: String(plan.ramGb) });
        card.querySelector('[data-disk]')!.textContent = fill(text.disk, { n: String(plan.diskGb) });
        card.querySelector('[data-windows]')!.textContent = plan.windows;
        const order = card.querySelector<HTMLButtonElement>('[data-order]')!;
        order.setAttribute('aria-label', fill(text.orderTitle, { plan: plan.name }));
        order.addEventListener('click', () => openDialog(plan));
        return card;
      }),
    );
    // one or two plans sit in the middle instead of leaving empty columns
    const layout =
      plans.length >= 3 ? ['md:grid-cols-2', 'lg:grid-cols-3', 'max-w-5xl'] : plans.length === 2 ? ['md:grid-cols-2', 'max-w-3xl'] : ['max-w-sm'];
    grid.classList.remove('md:grid-cols-2', 'lg:grid-cols-3', 'max-w-5xl', 'max-w-3xl', 'max-w-sm');
    grid.classList.add(...layout);
    updatePrices();
  }

  function updatePrices() {
    const [before, after] = text.perMonth.split('{price}');
    for (const plan of plans) {
      const card = grid.querySelector<HTMLElement>(`[data-plan="${CSS.escape(plan.id)}"]`);
      const price = priceFor(plan, months) ?? plan.prices[0];
      if (!card) continue;
      card.querySelector('[data-price-before]')!.textContent = (before ?? '').trim();
      card.querySelector('[data-price]')!.textContent = money(text.locale, Number(price.total) / price.months);
      card.querySelector('[data-price-after]')!.textContent = (after ?? '').trim();
      card.querySelector('[data-total]')!.textContent = fill(text.total, {
        total: money(text.locale, price.total),
        period: monthsLabel(price.months),
      });
    }
  }

  function notice(message: string, isError = false) {
    status.textContent = message;
    status.toggleAttribute('data-error', isError);
    if (isError) status.focus();
  }

  function updateTotal() {
    const price = chosen && priceFor(chosen, Number(monthsSelect.value));
    totalOut.textContent = price ? money(text.locale, price.total) : '';
  }

  function openDialog(plan: Plan) {
    chosen = plan;
    dialogTitle.textContent = fill(text.orderTitle, { plan: plan.name });
    dialogSpecs.textContent = specs(plan);
    monthsSelect.replaceChildren(
      ...plan.prices.map((p) => {
        const option = new Option(monthsLabel(p.months), String(p.months), false, p.months === months);
        if (p.discountPercent > 0) option.textContent += ` (${fill(text.save, { n: String(p.discountPercent) })})`;
        return option;
      }),
    );
    updateTotal();
    notice('');
    dialog.showModal();
    document.documentElement.style.overflow = 'hidden';
  }

  monthsSelect.addEventListener('change', updateTotal);
  dialog.addEventListener('close', () => {
    document.documentElement.style.overflow = '';
  });
  // while the order is being created, the dialog stays open
  dialog.addEventListener('cancel', (event) => {
    if (sending) event.preventDefault();
  });
  // a click on the backdrop closes it, but not a text selection that ends there
  let pressedOutside = false;
  dialog.addEventListener('pointerdown', (event) => {
    pressedOutside = event.target === dialog;
  });
  dialog.addEventListener('click', (event) => {
    if (pressedOutside && event.target === dialog && !sending) dialog.close();
  });
  for (const button of dialog.querySelectorAll('[data-order-close], [data-order-cancel]')) {
    button.addEventListener('click', () => {
      if (!sending) dialog.close();
    });
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending || !chosen) return;
    const address = email.value.trim();
    if (!address || !email.checkValidity()) {
      notice(text.status.email, true);
      email.focus();
      return;
    }
    if (!terms.checked) {
      notice(text.status.terms, true);
      terms.focus();
      return;
    }

    sending = true;
    submit.disabled = true;
    notice(text.status.sending);
    const body = { plan: chosen.id, months: Number(monthsSelect.value), email: address, lang, acceptTerms: true };
    try {
      const start = await withVerification(
        (token) => call<Start>(`${api}/vps/orders`, { method: 'POST', body: { ...body, verification: token }, credentials: 'omit' }),
        verification,
        root.dataset.sitekey,
        lang,
        'vps_order',
      );
      notice(text.status.opening);
      if (!startPayment(start)) throw new ApiError(502, 'unavailable');
      return; // leaving for the payment page: the form stays disabled
    } catch (error) {
      const code = error instanceof Error ? error.message : '';
      let message = text.status.failed;
      if (code.startsWith('verification')) message = text.status.verification;
      else if (code === 'too_many_requests') message = text.status.limited;
      else if (code === 'invalid_email') message = text.status.email;
      else if (code === 'terms_required') message = text.status.terms;
      else if (code === 'store_closed') message = text.status.closed;
      else if (code === 'payment_unavailable') message = text.status.payment;
      notice(message, true);
    }
    sending = false;
    submit.disabled = false;
  });

  // back from the payment page through the browser's back button: the page comes back as it was left
  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    sending = false;
    submit.disabled = false;
    notice('');
  });

  call<Catalog>(`${api}/vps/plans`, { credentials: 'omit' })
    .then((catalog) => {
      plans = catalog?.open && Array.isArray(catalog.plans) ? catalog.plans.filter(isPlan) : [];
      if (!plans.length) return showClosed();
      months = plans[0].prices[0].months;
      loading.hidden = true;
      renderPeriods();
      renderPlans();
    })
    .catch(showClosed);
}
