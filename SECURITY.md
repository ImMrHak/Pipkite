# Security policy

Pipkite places real orders with real money, so we want to hear about every security problem. This page is our
permission to test Pipkite, and the rules that come with it.

## You have our permission

If you test in good faith and follow the rules below, we consider your research **authorized**. We won't take legal
action against you or report you to anyone for it, and we'll work with you to understand and fix what you find. If
someone else complains about your testing, we'll make clear that you had our permission.

This permission covers only what Pipkite owns (listed under "In scope"). We can't give permission for other
companies' services, such as Cloudflare, GitHub, Telegram, Microsoft or your broker.

## In scope

| Target | Notes |
|---|---|
| `https://pipkite.com` | The website and every page on it |
| `https://pipkite.com/api/...` | The public API used by the website and the app (licenses, updates, support, AI review) |
| The Windows app | The [latest release](https://github.com/ImMrHak/Pipkite/releases/latest) and the source in this repository, including the updater, parser and update signing, and the MetaTrader EA |
| `https://admin.pipkite.com` | **Without logging in only.** No password guessing, no attempts on our accounts |

Trades only happen inside each user's own Pipkite, on their own PC: our servers never connect to anyone's
MetaTrader. So the way to reach someone's trades is to get their app to accept something we didn't send. Most
wanted: a fake update, parser or EA that installed apps accept (signature bypass), anything that makes the app run
code it shouldn't, reading other people's data (license keys, emails, support tickets), getting into the admin
panel, or taking over the server.

## Rules

1. **Only your own data.** Use your own email address, license key, Telegram account and MetaTrader account.
   If you reach anyone else's data, stop, don't keep or share it, and tell us.
2. **Use a demo account.** The app places real orders, so test it with a MetaTrader **demo** account to protect
   your own money.
3. **Nothing reaches real users.** Never publish or send a modified update, parser or EA to anyone. Prove a signing
   or update problem on your own PC.
4. **Keep it gentle.** No denial of service and no load tests. Keep automated tools under 5 requests per second.
   Cloudflare may block you; that isn't a finding.
5. **No spam.** License requests, the contact form and support tickets send real emails to real people. Send only
   a few, to addresses you own.
6. **No social engineering or phishing** of our team or our users, and no physical attacks.
7. **Show, don't exploit.** Do the least needed to prove the problem. Don't change or delete data, and don't keep
   access longer than needed.
8. **Give us time.** Don't publish details until we've fixed the problem, or 90 days after your report, whichever
   comes first. If we need longer, we'll say why.

## Not in scope

- Reports from automated scanners without a working proof
- Missing security headers or cookie flags with no real impact
- Clickjacking on pages that have no action to click
- Email setup (SPF, DKIM, DMARC), software version numbers shown, self-XSS
- Rate limits on pages that don't matter for security
- Problems that need a hacked PC, or a user's own Windows account, to begin with
- Problems in Cloudflare, GitHub, Telegram, MetaTrader or a broker: report those to them

## How to report

- **Best:** [report a vulnerability privately on GitHub](https://github.com/ImMrHak/Pipkite/security/advisories/new)
- **Or email** support@pipkite.com with "Security" in the subject

Please don't open a public issue for a security problem.

Tell us what's affected, the steps to reproduce it, and what an attacker could do with it.

## What we do

- We reply within **3 working days**, and keep you updated at least every **10 days** until it's fixed.
- We fix serious problems first and release the fix as soon as it's tested.
- With your OK, we add your name to our [security thanks page](https://pipkite.com/security-thanks).

Pipkite is free and has no paid bug bounty right now.
