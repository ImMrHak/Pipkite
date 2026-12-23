// the other languages are typed against this one.
// *Html strings can contain markup; href="/..." links get localized when rendered.
import { BENCH, DOWNLOADS, VERSION } from '../config';
import { num } from './format';

const L = 'en' as const;
const ms = num(L, BENCH.ownOverheadP50Ms, 1);
const p95 = num(L, BENCH.ownOverheadP95Ms, 1);

export const en = {
  meta: {
    homeTitle: 'Pipkite: Free Telegram to MT5 Signal Copier',
    homeDesc:
      'Pipkite is a free Windows app that copies Telegram signals to MetaTrader 5 in about 3 ms. Reads most signal formats, with AI review and one-click pause.',
    downloadTitle: `Download Pipkite ${VERSION} – Free Telegram MT5 Copier`,
    downloadDesc: `Download Pipkite ${VERSION} for Windows 10/11: a free Telegram to MetaTrader 5 signal copier. Installer or portable zip, with SHA-256 checksums.`,
    licenseTitle: 'Get a Free Pipkite License Key (No Card, Never Expires)',
    licenseDesc:
      'Generate a free Pipkite license key in seconds. It never expires and unlocks the AI review, shared formats, custom parsers and signed automatic updates.',
    guideTitle: 'How to Copy Telegram Signals to MT5 Automatically (2026)',
    guideDesc:
      'Step-by-step guide to copy Telegram trading signals to MetaTrader 5 automatically: connect Telegram and MT5, pick each channel’s format, set risk rules, test safely.',
    vpsTitle: 'Pipkite VPS – Windows VPS for MT5 and Telegram Copying',
    vpsDesc:
      'A Windows VPS from Pipkite to copy Telegram signals to MetaTrader 5 around the clock. Pay in crypto, get it set up automatically and manage it on pipkite.com.',
    vpsServersTitle: 'My servers – Pipkite VPS',
    vpsServersDesc: 'Sign in to see your Pipkite VPS servers, their login and end date, and to restart or renew them.',
    vpsTermsTitle: 'Pipkite VPS Terms',
    vpsTermsDesc:
      'The terms for buying and using a Pipkite VPS server: crypto payment, delivery, renewal, refunds and acceptable use.',
    changelogTitle: `Pipkite Changelog – What's New in ${VERSION}`,
    changelogDesc: `Release notes for Pipkite, the free Telegram to MT5 copier. Latest: version ${VERSION}: pending orders from trade ideas in English and Arabic, and market signals without an entry price.`,
    securityThanksTitle: 'Security Thanks – People Who Made Pipkite Safer',
    securityThanksDesc:
      'The people who found and privately reported security problems in Pipkite, the free Telegram to MT5 copier, and how to report one yourself.',
    contactTitle: 'Contact Pipkite Support',
    contactDesc: 'Contact Pipkite support for help installing Pipkite, connecting Telegram or MetaTrader 5, or troubleshooting an issue.',
    privacyTitle: 'Privacy – What Pipkite Collects and Why',
    privacyDesc:
      'What Pipkite keeps on your PC, what the license, AI review and custom parser services receive, and what is never collected. Plain language.',
    notFoundTitle: 'Page not found | Pipkite',
    notFoundDesc: "This page doesn't exist. Head back to Pipkite, the free Telegram to MT5 signal copier.",
    ogAlt: `Pipkite: Telegram signals to MetaTrader 5 in ${ms} ms`,
    appDescription:
      'Free Windows app that copies trading signals from Telegram channels and groups to MetaTrader 5. It reads most signal formats out of the box and learns new ones from one example; signals are checked against your risk rules and placed in about 3 ms.',
    featureList: [
      'Copies Telegram channel and group signals to MetaTrader 5 automatically',
      `About ${ms} ms from Telegram message to order sent (median, measured)`,
      'Built-in signal formats in many languages, plus formats taught from one example or suggested by AI',
      'Advisory AI review of every signal with Good, Bad or Uncertain verdict and reasons',
      'Fixed-lot or risk-percent position sizing, spread and slippage caps, trading hours',
      'Waits for entry ranges and can force-enter trades that slip just past them',
      'Multiple take-profits, split targets',
      'One-click pause and resume of copying',
      'Crash-safe order journal with reconciliation',
      'Live profit and latency dashboard',
    ],
  },

  common: {
    skip: 'Skip to content',
    home: 'Home',
    download: 'Download',
    freeKey: 'Free key',
    downloadWindows: 'Download for Windows',
    getFreeKey: 'Get a free license key',
    getYourFreeKey: 'Get your free key',
    sourceCode: 'Source code on GitHub',
    copy: 'Copy',
    copied: 'Copied',
    themeToggle: 'Switch color theme',
    openMenu: 'Open menu',
    language: 'Language',
    mainNav: 'Main',
    mobileNav: 'Mobile',
    breadcrumb: 'Breadcrumb',
    onThisPage: 'On this page',
    illustration: 'Illustration',
    homeAria: 'Pipkite home',
  },

  nav: { how: 'How it works', guide: 'Setup guide', vps: 'VPS', faq: 'FAQ', contact: 'Contact Us' },

  footer: {
    tagline: 'Free Telegram-to-MetaTrader 5 signal copier for Windows. Reads most signal formats, learns the rest.',
    versionLine: (v: string) => `Version ${v} · Windows 10 / 11, 64-bit`,
    product: 'Product',
    help: 'Help',
    features: 'Features',
    performance: 'Performance',
    changelog: 'Changelog',
    guide: 'How to copy Telegram signals to MT5',
    vps: 'Pipkite VPS',
    myServers: 'My servers',
    faq: 'FAQ',
    privacy: 'Privacy',
    security: 'Security policy',
    securityThanks: 'Security thanks',
    riskTitle: 'Risk notice.',
    risk: 'Trading leveraged products such as forex and CFDs carries a high risk of loss. Pipkite copies signals; it cannot guarantee fills or profits, and AI reviews are an early version that can be wrong. Test on a demo account first.',
    legal: (year: number) =>
      `© ${year} Pipkite. MetaTrader is a trademark of MetaQuotes Ltd. Telegram is a trademark of Telegram FZ-LLC. Pipkite is not affiliated with either.`,
  },

  hero: {
    badgeNew: 'New',
    badge: (v: string) => `Version ${v} is out. Free for Windows`,
    title: 'Pipkite copies Telegram signals to MetaTrader 5 in',
    unit: 'ms',
    lead: 'Pipkite reads the channels you choose, understands every signal, checks it against your rules, and places the order in MT5 before you could even unlock your phone.',
    leadStrong: '100% free.',
    checks: ['Free forever, no card', 'Reads most signal formats', 'No admin rights needed', 'Windows 10 / 11'],
    shotAlt: 'The Pipkite dashboard: connections, account and profit, live feed and latency',
    cardNow: 'now',
    aiReview: 'AI review',
    good: 'Good',
    rr: 'TP1 chance 68%',
    orderSent: 'Order sent to MT5',
    downloadsCount: '{n} downloads',
  },

  how: {
    eyebrow: 'How it works',
    title: 'From message to order without lifting a finger',
    lead: "No copy-pasting prices, no missed entries while you sleep. Here's what happens when a signal arrives.",
    step1: '1 · Message arrives',
    step2: '2 · Understood and checked',
    step3: '3 · Order in MetaTrader 5',
    fields: { symbol: 'Symbol', side: 'Side', entry: 'Entry', entryNote: 'wait for range', sl: 'Stop-loss', tps: 'Take-profits' },
    aiGood: 'AI: Good',
    checksOk: 'Spread OK · Risk OK',
    volume: 'Volume',
    sent: 'Sent',
    illustration: 'Illustration. Sizing, targets and entry handling follow your own rules.',
    setupTitle: 'Set up once, with a guided wizard',
    steps: [
      { title: 'Connect Telegram', text: 'Sign in with your own Telegram account and tick the channels or groups to copy. Login codes are never stored.' },
      { title: 'Connect MetaTrader 5', text: 'Click "Start MetaTrader". Pipkite installs its Expert Advisor, opens your terminal and pairs with it.' },
      { title: 'Check each channel’s signals', text: 'Pipkite tries every format on the channel’s latest messages and shows its signals as it reads them. If they’re right, click Start copying. If not, pick another format or teach Pipkite with one signal.' },
      { title: 'Set your rules', text: 'Lot size or risk %, max spread, trading hours, entry ranges. Copying runs once MT5 is paired; pause or resume in one click.' },
    ],
  },

  features: {
    eyebrow: 'Features',
    title: 'Everything a serious copier needs',
    lead: 'Native C++ on Windows. No browser extension, no cloud relay between you and your broker, no monthly bill.',
    parserTitle: 'Understands messy signals',
    parserText:
      'Emojis, Markdown, Arabic-Indic or superscript digits, odd dashes, several take-profits, many languages. Pipkite maps every value back to the original text and refuses to guess on commentary, edits or "TP1 hit".',
    legend: { symbol: 'symbol', side: 'side', label: 'label', ignored: 'ignored' },
    entry: 'entry',
    valid: 'Valid',
    rangeTitle: 'Waits for your entry',
    rangeText: 'For "buy 4299–4295" it waits until price enters the range, reacting on every quote. Force-enter can catch trades that slip just past it.',
    filled: 'filled',
    small: [
      { title: 'Executes on your terms', text: 'Fixed lots or risk-percent sizing (always rounded down), spread and slippage caps, trading hours, account limits, split take-profits.' },
      { title: 'Crash-safe by design', text: 'Every order is journaled to disk before it leaves. After a crash or power cut, unknown orders are reconciled, never blindly re-sent.' },
      { title: 'Pause and resume in one click', text: 'Copying runs as soon as MT5 is paired. One click stops new trades instantly and resumes them just as fast. Pausing never closes open trades.' },
      { title: 'Learns new formats', text: 'No format fits a channel? Mark the parts of one signal, or let the AI suggest a format, and check it on recent messages. Or ask our team for a custom parser.' },
    ],
    dashTitle: 'A live dashboard that tells the truth',
    dashText:
      'Balance, equity, floating and realized P/L net of fees, a live feed of the signals being copied, and latency percentiles measured on your own PC. Broker data is authoritative.',
    equity: 'Equity',
    floating: 'Floating P/L',
    latency: 'Latency p95',
  },

  speed: {
    eyebrow: 'Speed',
    title: 'Measured, not promised.',
    leadHtml: `In copy trading, milliseconds are price. Pipkite's whole path from the Telegram message to the order leaving for your broker runs in native code with a single durable write, and it takes about <strong>${ms} ms</strong>.`,
    proof: "You don't have to take our word for it: the Dashboard shows live latency percentiles measured on your own PC.",
    stats: [
      { label: 'Telegram → MT5 send', note: `Pipkite's own time, median (p95 ${p95} ms)` },
      { label: 'To read a signal', note: `median parse time, p95 ${num(L, BENCH.parseP95Us, 1)} µs` },
      { label: 'Signals per second', note: 'offline parser throughput' },
      { label: 'Disk flush per order', note: `down from ${BENCH.flushesBefore}, still crash-safe` },
    ],
    chartTitle: 'Telegram message → order sent to MT5',
    chartSub: 'Median, milliseconds. Shorter is better.',
    fastest: 'Fastest tested',
    rowUs: 'Pipkite 1.0',
    rowBefore: 'Before optimisation',
    improvementStrong: '3.6× faster than our own first build.',
    improvement: 'One disk flush per order instead of four, critical writes jump the queue, and entry ranges react on every quote instead of on a 100 ms timer.',
    reference: `Reference machine: ${BENCH.machine}, Release build, durable journal on. Telegram delivery, your broker and your network add their own time on top.`,
  },

  ai: {
    exampleLabel: 'Example AI review',
    reasons: ['About 68% chance to reach TP1 before the stop-loss', 'Trend agrees with this BUY (H4, H1 and M15 up)', 'Stop-loss and targets on the right side, in order'],
    good: 'Good',
    eyebrow: 'AI included',
    title: 'A second opinion on every single signal, free',
    lead: "Pipkite's AI backend is already running. Nothing to set up and no API key to buy: add your free license key and every signal gets a second opinion.",
    points: [
      { title: 'Clear verdicts with reasons', text: 'The estimated chance that price reaches TP1 before the stop-loss: Good from 60%, Bad at 40% or less, with the reasons behind it.' },
      { title: 'Advice, not orders', text: 'The verdict appears next to each signal in the live feed to help you judge a provider. Turn it on or off in Execution policy.' },
      { title: 'Only the signal and market prices', text: 'Symbol, side, entry, SL and TPs, plus recent price candles of that symbol. Never your account, balance, broker login, chat or message text. Signals are kept to help the AI learn.' },
    ],
    warnStrong: 'Early days: the AI can be wrong.',
    warn: 'It’s an estimate from the signal’s distances and the market, so it can be wrong, and its score is a chance, not a promise of profit. We’re improving it with every release; treat it as a second opinion, never as a guarantee.',
  },

  screens: {
    eyebrow: 'Take a look',
    title: 'Clean, calm and easy to read',
    lead: "Dark and light themes (switch this site's theme to see both), a tooltip on every button, and a full user guide built in.",
    tablist: 'App screens',
    screenAlt: (label: string, text: string) => `Pipkite ${label} screen. ${text}`,
    items: {
      dashboard: { label: 'Dashboard', text: 'Connections, account and profit, the live feed and latency, all on one screen.' },
      history: { label: 'History', text: 'Every message, how it was read and what was done, with the reason. Export to CSV or JSON.' },
      metatrader: { label: 'MetaTrader', text: 'Start MT5 with the EA attached, approve the pairing and pick each channel’s symbol.' },
      'execution-policy': { label: 'Execution policy', text: 'Sizing, take-profit handling, timing and limits. Every option has a "?" that explains it.' },
      'signal-rules': { label: 'Signal rules', text: 'What Pipkite reads in each channel, and Start copying in one click. Pick another format or teach one when it isn’t right.' },
    },
    note: 'The screens show the English interface; the app is also in French, Spanish, German and Russian.',
  },

  free: {
    eyebrow: 'Pricing',
    title: 'Free. Not a trial, not freemium.',
    lead: 'No subscription, no card, no "pro" tier hiding the good parts. Download it, get your free key, and use everything.',
    price: '$0',
    forever: 'forever',
    included: [
      'The full desktop app, no feature limits',
      'Unlimited Telegram channels and signals',
      'Formats for all your channels',
      'AI review on every signal',
      'Signed automatic updates',
      'Live profit and latency dashboard',
    ],
    privacyEyebrow: 'Privacy and safety',
    privacyTitle: "Free doesn't mean you're the product",
    privacy: [
      { title: 'Your data stays on your PC', text: 'History, settings and journals live in a local database. Secrets are encrypted with Windows DPAPI.' },
      { title: 'No broker passwords, ever', text: 'Your broker login stays inside MetaTrader. Pipkite never asks for it.' },
      { title: 'Signed modules and updates', text: 'Every parser module and release is ECDSA-signed and verified before it loads.' },
    ],
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Questions, answered',
    leadHtml:
      'New to copying signals? Read the <a href="/telegram-to-mt5-copier">step-by-step guide</a>. The app also ships with a full user guide with screenshots of every screen.',
    items: [
      {
        q: 'What is Pipkite?',
        a: `Pipkite is a free Windows app that copies trading signals from Telegram channels and groups to MetaTrader 5. It reads each new message, finds the symbol, direction, entry, stop-loss and take-profits, checks them against your risk rules, and places the order in your own MT5 terminal in about ${ms} ms. An optional AI review gives a second opinion on each signal.`,
      },
      {
        q: 'Is Pipkite really free?',
        a: 'Yes. The app, the formats, the AI review and updates are all free, with no subscription, trial or card. The license key is free too; it identifies your install to the online services (AI, shared formats, custom parsers, updates).',
      },
      {
        q: 'How do I copy Telegram signals to MT5 automatically?',
        a: 'Install Pipkite, sign in with your own Telegram account and tick the channels to copy, click "Start MetaTrader" to attach the Pipkite Expert Advisor and approve the pairing, then set your lot size or risk percentage. Each channel shows its latest signals as Pipkite reads them: if they’re right, click Start copying. From then on, new signals are placed in MT5 on their own. Pause or resume copying with one click.',
      },
      {
        q: 'How fast is it, honestly?',
        a: `Pipkite's own part, from Telegram handing over the message to the order being sent to MT5, takes about ${ms} ms (median) on the reference PC. Telegram's delivery, your broker and your internet connection add their own time. The Dashboard shows the latency measured on your machine.`,
      },
      {
        q: 'Does it work with my broker?',
        a: 'Pipkite places orders through an Expert Advisor inside your own MetaTrader 5 desktop terminal on Windows, so it works with brokers you can trade with in MT5. Your broker login stays inside MetaTrader. Map each channel symbol (for example GOLD) to your broker’s name for it (for example XAUUSD).',
      },
      { q: 'Does it work with MetaTrader 4?', a: 'No. Pipkite supports MetaTrader 5 only.' },
      {
        q: 'Can it copy from private channels and groups?',
        a: 'Yes. Pipkite signs in to Telegram as you, so it can read any channel or group your account is a member of, including private ones. Only messages that arrive after you sign in are copied; old history never becomes orders.',
      },
      {
        q: 'Can I try it without risking money?',
        a: 'Yes. Connect a demo MT5 account first: copying works exactly the same with nothing at stake. The setup wizard also has a "Test a sample" step that shows what Pipkite reads from a pasted message without sending anything. Copying is live once MT5 is paired, and Pause stops new trades instantly.',
      },
      {
        q: 'Do I have to set up or write a parser?',
        a: 'No. Pipkite ships with formats that read most signal layouts (several languages, emojis, entry ranges, several TPs). When you tick a channel, Pipkite tries every format on its recent messages, including formats other Pipkite users made for the same channel, and shows its signals as the best one reads them. If none reads them right, mark the parts of one signal to teach Pipkite, or let the AI suggest a format, then check it on the recent messages. You can still request a custom parser from the Pipkite team. A channel is only copied once you’ve checked its first signals and clicked Start copying.',
      },
      {
        q: 'Is the AI review always right?',
        a: 'No. It estimates the chance that price reaches TP1 before the stop-loss: first from the signal’s own distances (a TP1 half as far as the stop is reached first about two times in three), then a little from the trend on H4, H1 and M15; a TP1 and stop close together compared with one-minute price swings bring it nearer 50%. Good means 60% or more, Bad 40% or less. It’s an estimate, not a promise of profit, shown as advice next to each signal, and we’re improving it over time.',
      },
      {
        q: 'Does the AI see my account?',
        a: 'No. Only the signal fields are sent (symbol, side, order type, entry, stop-loss and take-profits), plus recent public price candles of that symbol (M1 to H4) so the review can read the market. Never your account number, balance, broker login, chat or message text. The signal and its verdict are kept with your license key to help the AI learn.',
      },
      {
        q: 'Which languages are supported?',
        a: 'This website is available in English, French, Spanish, German, Russian and Arabic. The Pipkite app is in English, French, Spanish, German and Russian; it follows your Windows language, and you can change it in Settings > Language. Signals can be in many languages: the Universal format reads English, French, German, Italian, Spanish, Portuguese, Arabic, Persian and Russian, another one reads Turkish and Indonesian, and you can teach Pipkite any other.',
      },
      {
        q: 'Does my PC need to stay on?',
        a: 'Yes. Pipkite and MetaTrader run on your Windows PC, so sleep, shutdown or a closed MT5 terminal pause copying. Pipkite can keep Windows awake while copying; for 24/7 copying, run it on a Windows VPS.',
        link: { path: '/vps', text: 'Get a Windows VPS from Pipkite' },
      },
      {
        q: 'Windows shows a SmartScreen warning. Is that normal?',
        a: 'This first release is not signed with a paid code-signing certificate yet, so Windows may warn you. Choose "More info → Run anyway". You can verify the file against the SHA-256 checksum on the download page.',
      },
    ],
  },

  contact: {
    lead: 'Send us a message and we’ll reply by email.',
    troubleshooting: 'Troubleshooting guide',
    name: 'Name',
    optional: '(optional)',
    email: 'Email address',
    category: 'Issue category',
    select: 'Choose a category',
    categories: {
      INSTALLATION: 'Installation', LICENSE: 'License key', CONNECTION: 'Telegram or MetaTrader',
      TECHNICAL: 'Technical issue', OTHER: 'Other',
    },
    message: 'Describe the issue',
    submit: 'Send support request',
    useEmail: 'Use the email address on this page to contact us.',
    received: 'Request received',
    receivedNote: 'Keep this reference. Our support team can reply to the email you provided.',
    reference: 'Reference number',
    sendAnother: 'Send another request',
    status: {
      sending: 'Sending your request…',
      failed: 'We couldn’t confirm your request. Try submitting it again.',
      limited: 'Too many support requests were sent. Please try again later.',
      invalid: 'Check the fields and try again.',
      verification: 'Verification didn’t finish. Try again.',
    },
  },

  ideas: {
    title: 'Help shape Pipkite',
    lead: 'Missing a feature, or have an idea to make Pipkite better? Suggest it on GitHub. We read every request and build the best ones into the next releases.',
    suggest: 'Suggest an idea',
  },
  cta: {
    title: 'Stop missing entries. Start copying in milliseconds.',
    lead: 'Free download, free key, and a guided setup wizard.',
  },

  donate: {
    title: 'Support Pipkite',
    nav: 'Donate',
    lead: 'Help us keep Pipkite free, improve the experience, and build what comes next.',
    optional: ['100% optional', 'Every contribution helps'],
    coins: {
      btc: { name: 'Bitcoin', network: 'Bitcoin mainnet' },
      sol: { name: 'Solana', network: 'Solana mainnet' },
      eth: { name: 'Ethereum', network: 'Ethereum mainnet' },
    },
    send: 'Send the listed coin on the matching network. Check the full address in your wallet before you confirm.',
    address: 'Receiving address',
    copy: 'Copy address',
    copyFailed: 'Clipboard unavailable. Select and copy the address above.',
    openWallet: 'Open in wallet',
    qr: (coin: string) => `QR code for Pipkite’s ${coin} address`,
    scan: 'Show QR code',
    public: 'Transfers are recorded on a public blockchain.',
    comingSoon: 'Wallet address coming soon',
    notYet: 'Not available yet',
    banner: {
      before: 'Every bit of support makes a ',
      accent: 'difference',
      after: '',
      text: 'Your support helps maintain the service and fund future improvements.',
      button: 'Support Pipkite',
      note: ['Optional donation', 'Thank you for supporting independent software'],
    },
  },

  download: {
    breadcrumb: 'Download',
    h1: 'Download the free Telegram to MT5 copier',
    sub: (v: string) => `Pipkite ${v} for Windows 10 and 11. Released`,
    whatsNew: "What's new",
    installer: { title: 'Installer', badge: 'Recommended', text: 'Installs just for you, with no admin rights needed. Adds a Start-menu shortcut and the user guide.' },
    portable: { title: 'Portable zip', text: 'Unzip anywhere you can write and run Pipkite.Launcher.exe. Nothing is installed.' },
    sha: 'SHA-256',
    checkHint: 'Check a download in PowerShell:',
    stepsTitle: 'Up and running in three steps',
    steps: [
      { title: 'Run the installer', text: `Open ${DOWNLOADS.installer.name}. If SmartScreen appears, choose "More info → Run anyway".` },
      { title: 'Add your free key', text: 'The welcome wizard asks for your license key. Paste it and click "Validate & save".' },
      { title: 'Follow the wizard', text: 'Connect Telegram, start MetaTrader, pick your channels and their formats, and test a sample signal.' },
    ],
    noKey: "Don't have a key yet? Get one free",
    reqTitle: 'System requirements',
    req: [
      'Windows 11 or Windows 10 22H2, 64-bit',
      '2+ CPU cores, 4 GB RAM, SSD recommended',
      'MetaTrader 5, logged in to your broker',
      'A Telegram account',
      '.NET Framework 4.8 (built into Windows 10/11)',
    ],
    reqNote: 'Sleep, shutdown or a closed MT5 terminal pause copying. For 24/7 copying, run it on a Windows VPS. The app is in English, French, Spanish, German and Russian.',
    vpsLink: 'Get a Windows VPS from Pipkite',
  },

  license: {
    breadcrumb: 'Free license key',
    h1: 'Your key, free, and it never expires',
    lead: "No payment and no card. The key links your install to Pipkite's online services:",
    unlocks: ['AI review on every signal', 'Formats shared by other users, and AI help with formats', 'Custom parsers and signed automatic updates'],
    skipHtml: 'The app opens without a key and reads signals with its built-in formats, but the AI review, shared formats, custom parsers and updates need one. Add it in the welcome wizard or later under <strong>Settings → AI and licensing</strong>.',
    name: 'Your name',
    namePh: 'Jane Trader',
    email: 'Email',
    nameOpt: "(optional)",
    emailPh: 'you@example.com',
    submit: "Email me my free key",
    generating: "Sending…",
    detailsUse: "We use your email only to send your key and, if you tick the box, news about new versions.",
    privacy: 'Privacy',
    ready: "Check your inbox",
    updates: "Email me when a new version of Pipkite is out",
    updatesHint: "A few emails a year at most. Unsubscribe in one click.",
    emailSentHtml: "We sent your free license key to <strong></strong>. If it isn’t there in a few minutes, check your spam folder.",
    done: 'Done',
    afterHtml: [
      "Open the email from Pipkite and copy your key.",
      'Open Pipkite (or <a href="/download">download it</a>).',
      'Paste the key in the welcome wizard, or in Settings → AI and licensing.',
      'Click <strong>Validate &amp; save</strong>. The status turns green.',
    ],
    errors: {
      name: 'Please enter your name.',
      email: "Please enter a valid email address. We send your key there.",
      bad: 'Please check your details and try again.',
      rate: 'Too many requests. Please wait a minute and try again.',
      server: 'The license service is having trouble. Please try again in a moment.',
      mail: "We couldn’t send the email. Check the address and try again.",
      unexpected: 'The license service returned an unexpected answer.',
      network: 'Couldn’t reach the license service. Check your connection and try again.',
    },
  },

  guide: {
    breadcrumb: 'Telegram to MT5 guide',
    h1: 'How to copy Telegram signals to MetaTrader 5 automatically',
    lead: 'A complete, practical guide: from a signal posted in a Telegram channel to an order in your MT5 terminal, without copying prices by hand.',
    updated: 'Updated',
    by: 'By the Pipkite team',
    readTime: '7 min read',
    shortTitle: 'Short answer',
    short: `To copy Telegram signals to MT5 automatically, install a Telegram-to-MT5 copier such as Pipkite, sign in with your Telegram account, choose the channels to copy, attach the copier's Expert Advisor to your MetaTrader 5 terminal, pick each channel's signal format and set your lot size or risk percentage. Each new signal is then read and placed as an order on its own, in about ${ms} ms. One click pauses or resumes copying.`,
    figures: {
      metatrader: { alt: 'Pipkite MetaTrader screen with the terminal list, Start MetaTrader button and pairing status', caption: 'The MetaTrader screen: start the terminal, approve the pairing, map symbols.' },
      'signal-rules': { alt: 'Pipkite Signal rules screen with the channels and the latest signals of the selected one as Pipkite reads them', caption: 'Signal rules: what Pipkite reads in each channel.' },
      'execution-policy': { alt: 'Pipkite Execution policy screen with position sizing, take-profit and timing settings', caption: 'Execution policy: how big, which targets, and when not to trade.' },
    },
    sections: [
      {
        id: 'what-is',
        title: 'What is a Telegram to MT5 copier?',
        html: `<p>A Telegram to MT5 copier is software that watches Telegram channels or groups for trading signals and turns each one into an order in MetaTrader 5. A signal such as "GOLD BUY 4299–4295, SL 4282, TP 4307" is read, the symbol, direction, entry, stop-loss and take-profits are extracted, your own rules decide the size, and the order is sent to your broker through MT5.</p>
<p>Copying by hand is slow and error-prone: by the time you've unlocked your phone, read the message and typed the order, the price has often moved. A copier removes that delay and the typos, and keeps working while you sleep.</p>
<p>Pipkite is a free Telegram to MT5 copier for Windows 10 and 11. This guide sets it up from start to finish.</p>`,
      },
      {
        id: 'need',
        title: 'What you need',
        html: `<ul>
<li>A Windows 10 (22H2) or Windows 11 PC, 64-bit, with 4 GB of RAM. A <a href="/vps">Windows VPS</a> works for 24/7 copying.</li>
<li>MetaTrader 5 (desktop) logged in to your broker. A demo account is best for the first run.</li>
<li>Your Telegram account, and membership of the channels or groups you want to copy.</li>
<li>A free Telegram API ID and hash from <code>my.telegram.org</code> (takes a minute).</li>
<li>Pipkite and a <a href="/license">free license key</a> for the AI review, shared formats, custom parsers and updates.</li>
</ul>`,
      },
      {
        id: 'step-1',
        title: 'Step 1: Install Pipkite',
        html: `<p><a href="/download">Download the installer</a> and run it. It installs just for your Windows user, with no admin rights needed. If Windows SmartScreen appears, choose <strong>More info → Run anyway</strong>; you can check the file against the SHA-256 checksum on the download page. On first launch a short wizard walks you through every step below, with a live status line for each. The app follows your Windows language (English, French, Spanish, German or Russian).</p>`,
      },
      {
        id: 'step-2',
        title: 'Step 2: Connect Telegram',
        html: `<ol>
<li>Go to <code>my.telegram.org</code>, open <strong>API development tools</strong> and copy the API ID and API hash.</li>
<li>Paste both into Pipkite and click <strong>Save credentials</strong>. They're encrypted on your PC with Windows DPAPI and never logged.</li>
<li>Enter your phone number, click <strong>Send code</strong> and type the code Telegram sends you (and your two-step password if you use one).</li>
<li>Tick the channels and groups to copy; each one is added as you tick it. Private channels work too, as long as your account is a member.</li>
</ol>
<p>Only messages that arrive after you sign in are copied. Old history never becomes orders.</p>`,
      },
      {
        id: 'step-3',
        title: 'Step 3: Connect MetaTrader 5',
        figure: 'metatrader',
        html: `<ol>
<li>On the <strong>MetaTrader</strong> screen, pick your terminal and click <strong>Start MetaTrader</strong>. Pipkite installs its Expert Advisor, opens MT5 with it on one chart and enables the settings it needs. It asks first.</li>
<li>Log in to your broker inside MetaTrader as usual. Pipkite never asks for your broker password.</li>
<li>Back in Pipkite, click <strong>Approve pairing</strong> and type your account number to confirm. Pair a <strong>demo account</strong> first: once an account is paired, copying is live.</li>
<li>Map each channel's symbol to your broker's name for it, for example a channel's "GOLD" to your broker's "XAUUSD".</li>
</ol>`,
      },
      {
        id: 'step-4',
        title: 'Step 4: Pick the format of each channel',
        figure: 'signal-rules',
        html: `<p>Every provider writes signals differently. Pipkite needs to know each channel's <em>format</em> before it can copy it.</p>
<ol>
<li>Tick a channel in <strong>Telegram sources</strong>, or select it in <strong>Signal rules</strong>. Pipkite tries every format on the channel's latest messages, including formats other Pipkite users made for the same channel, and shows its signals as the best one reads them: side, symbol, entry, SL and TPs.</li>
<li>If they read right, click <strong>Start copying</strong>.</li>
<li>Not right? Click <strong>Not right?</strong> to see what every format reads and pick another, mark the symbol, side, entry, SL and TPs in one signal to teach Pipkite, or click <strong>Ask AI for a format</strong>. Check the result on the recent messages before you use it.</li>
<li>Still stuck? Tick <strong>Show advanced tools</strong> and click <strong>Request a custom parser</strong>: the Pipkite team builds one, and it installs by itself without a restart.</li>
</ol>
<p>Nothing is copied before you click <strong>Start copying</strong>. A format you pick or teach in the format window waits for it too; until then, the channel's signals appear in History with what Pipkite would have done.</p>`,
      },
      {
        id: 'how-it-reads',
        title: 'How Pipkite reads a signal',
        html: `<p>Pipkite never guesses. Each new message goes through the same four steps, and only a message where every part is clear can become a trade. Here is a typical signal and what Pipkite reads from it:</p>
<div class="sig-demo"><p class="sig-msg" dir="ltr"><span class="sig-symbol">GOLD</span> <span class="sig-side">BUY</span> <span class="sig-price">4299 – 4295</span><br><span class="sig-label">🛑 SL</span> <span class="sig-price">4282</span><br><span class="sig-label">🎯 TP1</span> <span class="sig-price">4307</span> <span class="sig-label">TP2</span> <span class="sig-price">4320</span><br><span class="sig-skip">Good luck traders 🚀</span></p><p class="sig-legend">Blue: symbol · Green: Buy or Sell · Orange: labels · Grey: prices · Crossed out: ignored</p><dl class="sig-read"><dt>Symbol</dt><dd>XAUUSD (the channel wrote GOLD)</dd><dt>Side</dt><dd>Buy</dd><dt>Entry</dt><dd>between 4295 and 4299 (Pipkite waits for the price to get there)</dd><dt>Stop-loss</dt><dd>4282</dd><dt>Take-profits</dt><dd>4307 and 4320</dd><dt>Ignored</dt><dd>“Good luck traders 🚀”</dd></dl></div>
<ol>
<li><strong>Clean up.</strong> Emojis, bold text, styled letters like 𝐆𝐎𝐋𝐃, unusual dashes and digits like ٤٢٩٩ or ⁴²⁹⁹ become plain text. Pipkite remembers where each value came from, so you can always see which words it read.</li>
<li><strong>Find the parts.</strong> The channel’s <em>format</em> says which words mean what: Buy and Sell (also ACHAT, COMPRA, شراء and more), labels like SL, TP or 🎯, and names like GOLD for XAUUSD. The entry is a price or a range; NOW / market can be added to enter at once.</li>
<li><strong>Check it makes sense.</strong>
<ul>
<li>The symbol, Buy or Sell, an entry price, the stop-loss and a take-profit must all be there. BUY NOW without a price is not a setup. Only the stop-loss can be left out, if you allow it in Execution policy: Pipkite then places it at your max stop distance.</li>
<li>Two different values for the same thing is never a guess: the message goes to Review.</li>
<li>Prices must fit: for a Buy, the stop-loss is below the entry and the targets above it; for a Sell, the other way round. A pending price far from today’s market (like 23.50 for 2350) is refused as misread, and so is a stop-loss or target less than half or more than double the entry (a stop written in pips, like “SL 30 pips”, is not a price either).</li>
<li>Questions, chat and results like “TP1 hit” are not signals. An edited message never opens a second trade.</li>
</ul></li>
<li><strong>Decide.</strong> <strong>Signal</strong>: everything is clear, the trade goes on to your rules. <strong>Review</strong>: something is missing or unclear, it’s shown in History and never traded. <strong>Ignored</strong>: not a trade at all.</li>
</ol>
<p><strong>Where a channel’s format comes from.</strong> Pick one of the formats that come with Pipkite, teach one by marking the parts of one message, let the AI suggest one, use one another Pipkite user made for the same channel, or ask the Pipkite team for a custom parser. Whatever you choose, you check it on the channel’s own messages first, and a new format only trades after you click <strong>Start copying</strong>.</p>
<p><strong>After reading.</strong> A Signal then goes through your rules (lot size, spread, trading hours and the rest), its symbol is matched to your broker’s name for it, and the order is sent to MetaTrader 5.</p>`,
      },
      {
        id: 'step-5',
        title: 'Step 5: Set your risk rules',
        figure: 'execution-policy',
        html: `<ul>
<li><strong>Position size:</strong> a fixed lot size, or a percentage of equity risked at the stop-loss. Risk sizing always rounds down to your broker's lot step; if even the minimum lot is too much, the trade is skipped rather than forced.</li>
<li><strong>Take-profits:</strong> use one target, or split the position across several. Targets the price has already passed when the trade opens (a take-profit inside the entry zone) are left out, and the next one is used.</li>
<li><strong>Symbol limits:</strong> at the top of the page, pick each symbol you trade from your broker's list and set its maximum spread, entry deviation and lot size. A symbol without a max spread is never traded. Gold, silver and the main currency pairs come with suggested limits: click <em>Use suggested limits</em>, check them, then save.</li>
<li><strong>Other limits:</strong> maximum signal age, open positions, daily loss and trading hours.</li>
<li><strong>Entry ranges:</strong> for "buy 4299–4295" signals, Pipkite waits for price to enter the range. Optional <em>force-enter</em> takes the trade if price slipped just past it by a few pips you choose. With <em>Market orders</em>, for channels that never write NOW, every signal enters right away if price is within your entry deviation.</li>
<li><strong>AI review:</strong> turn on "review every signal" to see a Good / Uncertain / Bad opinion next to each signal in the live feed.</li>
</ul>`,
      },
      {
        id: 'step-6',
        title: 'Step 6: Test, then let it copy',
        html: `<p>There's no separate preview mode: once MT5 is paired and you've clicked Start copying for a channel, its valid signals are copied. So test before risking money:</p>
<ul>
<li>In the setup wizard's <strong>Test a sample</strong> step, paste a real message from the channel to see exactly what Pipkite reads from it. Nothing is sent.</li>
<li>Run on a <strong>demo account</strong> first and watch a few real signals. The Dashboard shows the ones being copied; History shows every message with its decision, so a rejected signal tells you why (no stop-loss, symbol not mapped, spread too wide and so on).</li>
<li>Use <strong>Pause copying</strong> in the top bar (or the tray icon) to stop new trades instantly, and <strong>Resume copying</strong> to start again. Pausing never closes open trades.</li>
</ul>`,
      },
      {
        id: 'formats',
        title: 'Which signal formats work?',
        html: `<p>Most formats a provider uses consistently. The built-in formats read many languages, emojis, Markdown, unusual dashes, Arabic-Indic and superscript digits, comma decimals and several take-profits, and ignore commentary like "TP1 hit" instead of guessing. For anything else, teach Pipkite from one signal or let the AI suggest a format. If a provider changes how they post, Pipkite warns you when it can't read their signals any more: select the channel in Signal rules and pick or teach a new format.</p>`,
      },
      {
        id: 'ai',
        title: 'What does the AI review do?',
        html: `<p>The AI review gives a second opinion on each signal: <strong>Good</strong>, <strong>Uncertain</strong> or <strong>Bad</strong>, from the estimated chance that price reaches TP1 before the stop-loss (Good from 60%, Bad at 40% or less). The reasons show the distances, the trend and the spread. Only the signal’s fields are sent, never your account or messages.</p>
<p><strong>It can be wrong.</strong> Its score is an estimate, not a promise of profit. Treat it as advice; it’s being improved with each release.</p>`,
      },
      {
        id: 'speed',
        title: 'How fast is the copy?',
        html: `<p>Pipkite's own processing, from Telegram handing over the message to the order being sent to MT5, takes about <strong>${ms} ms</strong> (median, ${p95} ms at the 95th percentile) on the reference PC (${BENCH.machine}), with a crash-safe journal write before every order. Reading a signal takes about ${num(L, BENCH.parseP50Us, 1)} µs. Telegram's delivery, your broker and your network add their own time on top, and the Dashboard shows the latency measured on your own machine. Learn more on the <a href="/#speed">performance section</a>.</p>`,
      },
      {
        id: 'safety',
        title: 'Staying safe',
        html: `<ul>
<li>Pair a demo account first; move to a real account only when the results match what you expect.</li>
<li>Always keep a stop-loss rule and per-symbol spread limits. Symbols without limits don't trade.</li>
<li>Keep your PC awake (Pipkite can do this) or use a <a href="/vps">VPS</a>: sleep and shutdown pause copying.</li>
<li>Remember no copier can guarantee fills or profits, and the AI review can be wrong.</li>
</ul>`,
      },
      {
        id: 'troubleshooting',
        title: 'Troubleshooting',
        html: `<dl>
<dt>"Telegram: Not set up"</dt><dd>Enter your API ID and hash, then sign in with your phone number.</dd>
<dt>"MT5 offline"</dt><dd>MetaTrader isn't open or the Expert Advisor isn't on a chart. Click Start MetaTrader; if MT5 is already open, close it and click Start again.</dd>
<dt>A signal shows "Unsupported"</dt><dd>That channel has no format yet. Select it on the Signal rules screen: if Pipkite reads it right, click Start copying.</dd>
<dt>A signal shows Rejected or Review</dt><dd>Open the row in History to see why. Nothing was sent.</dd>
<dt>The pairing request never appears</dt><dd>Start MetaTrader and log in to your broker first, then approve the pairing.</dd>
</dl>`,
      },
      {
        id: 'words',
        title: 'Words you’ll see',
        html: `<dl>
<dt>Signal</dt><dd>A trade idea posted in a channel: what to buy or sell, at what price, with a stop-loss and take-profits.</dd>
<dt>Symbol</dt><dd>What is traded, like XAUUSD (gold) or EURUSD. Brokers sometimes name it differently.</dd>
<dt>Entry</dt><dd>The price to open the trade at. A range like 4299–4295 means anywhere in between.</dd>
<dt>Stop-loss (SL)</dt><dd>The price where the trade closes to limit a loss.</dd>
<dt>Take-profit (TP)</dt><dd>The price where the trade closes in profit. A signal can have several.</dd>
<dt>Lot</dt><dd>The size of a trade in MetaTrader.</dd>
<dt>Spread</dt><dd>The gap between the buy and sell price. A wide spread makes a trade cost more.</dd>
<dt>Format</dt><dd>How Pipkite reads one channel’s way of writing signals.</dd>
<dt>Expert Advisor (EA)</dt><dd>A small add-on inside MetaTrader. Pipkite’s EA places the orders.</dd>
<dt>Demo account</dt><dd>A practice account with fake money. Test there first.</dd>
</dl>`,
      },
    ],
    ctaTitle: 'Ready to copy your first signal?',
    ctaText: 'Free download, free key, and a setup wizard that does the heavy lifting.',
    ctaButton: 'Download free',
  },

  vps: {
    breadcrumb: 'Pipkite VPS',
    eyebrow: 'Pipkite VPS',
    h1: 'A Windows VPS for Pipkite and MetaTrader 5',
    lead: 'Keep copying signals around the clock while your PC is off. Pay in crypto, get your server minutes after the payment confirms, and manage it here.',
    poweredBy: 'Powered by',
    points: ['Ready minutes after the payment confirms', 'Remote Desktop file and login on My servers', 'Reminders before it ends, renewal in one click'],
    seePlans: 'See plans',
    myServers: 'My servers',
    plansTitle: 'Choose a plan',
    plansLead: 'Prices are in US dollars. You pay in crypto through NOWPayments.',
    period: 'Period',
    months: (n: number) => (n === 1 ? '1 month' : `${n} months`),
    save: 'Save {n}%',
    perMonth: '{price} a month',
    total: '{total} for {period}',
    recommended: 'Recommended',
    recommendedNote: 'The size we recommend for Pipkite and MT5',
    cpu: '{n} vCPU',
    ram: '{n} GB RAM',
    disk: '{n} GB disk',
    order: 'Order',
    loading: 'Loading plans…',
    noScript: 'Turn on JavaScript to see the plans and order.',
    closedTitle: "Pipkite VPS isn't available right now",
    closedText: 'Please check back soon. You can also run Pipkite on a Windows VPS from another host: the guide is below.',
    closedButton: 'Read the guide',
    dialog: {
      title: 'Order {plan}',
      email: 'Email',
      emailHint: 'Your server details and sign-in links go to this address.',
      total: 'Total',
      termsHtml: 'I accept the <a href="/vps/terms" target="_blank">Pipkite VPS terms</a> and want my server set up right away.',
      pay: 'Pay with crypto',
      payNote: 'On the next page you pay with USDT, BTC, ETH or another coin.',
      cancel: 'Cancel',
    },
    status: {
      sending: 'Creating your order…',
      opening: 'Opening the payment page…',
      email: 'Enter a valid email address.',
      terms: 'Please accept the terms.',
      verification: "We couldn't check that you're not a robot. Please try again.",
      limited: 'Too many tries. Please wait a few minutes and try again.',
      closed: "Pipkite VPS isn't available right now.",
      payment: "The payment page couldn't be opened. Please try again in a few minutes.",
      failed: 'Something went wrong. Please try again, or contact us.',
    },
    howTitle: 'How it works',
    how: [
      { title: 'Order and pay', text: 'Pick a plan and a period, enter your email and pay in crypto.' },
      { title: 'We set it up', text: 'Your Windows server is usually ready a few minutes after the payment is confirmed. We email you when it is.' },
      { title: 'Connect', text: 'Open My servers, download the Remote Desktop file and sign in. Then install MetaTrader 5 and Pipkite.' },
      { title: 'Keep it running', text: 'We email you 7, 3 and 1 day before the end date. Renew in one click on My servers.' },
    ],
    guideTitle: 'Set up Pipkite on a VPS',
    guideLead: 'These steps work on Pipkite VPS and on a Windows VPS from any other host.',
    sections: [
      {
        id: 'why',
        title: 'Why a VPS',
        html: `<p>Sleep, shutdown, a lost internet connection or a closed MetaTrader pause copying. A VPS (virtual private server) is a Windows computer you rent in a data center. It stays on and online, so Pipkite and MetaTrader keep running while your PC is off.</p>
<p>You use it from your PC with Remote Desktop, and you install Pipkite and MetaTrader on it the same way as on a PC.</p>`,
      },
      {
        id: 'need',
        title: 'What you need',
        html: `<ul>
<li>A Windows VPS, 64-bit: Windows Server 2019 or later, or Windows 10 (22H2) or 11. On Windows Server 2019, setup may ask you to install the .NET Framework 4.8 from Microsoft first.</li>
<li>2 or more CPU cores and 4 GB of RAM, the same as for a PC.</li>
<li>Your broker login for MetaTrader 5, your Telegram account and a <a href="/license">free Pipkite license key</a>.</li>
</ul>`,
      },
      {
        id: 'setup',
        title: 'Set it up',
        html: `<ol>
<li>Get a Windows VPS: order one above, or rent one from another host. If you can choose its location, pick one close to your broker's servers.</li>
<li>Connect with Remote Desktop. On Pipkite VPS, download the Remote Desktop file from <a href="/vps/servers">My servers</a>; with another host, use the address, user name and password it gives you.</li>
<li>Use a long password that only you know. On Pipkite VPS, <strong>New password</strong> on My servers makes one for you.</li>
<li>On the VPS, download Pipkite only from <a href="/download">pipkite.com</a> or our GitHub page, and install it.</li>
<li>Install MetaTrader 5 from your broker and log in.</li>
<li>Follow the Pipkite wizard as on a PC. The <a href="/telegram-to-mt5-copier">setup guide</a> shows each step.</li>
<li>Try it with a demo account first.</li>
</ol>`,
      },
      {
        id: 'running',
        title: 'Keep it running',
        html: `<ul>
<li>To leave, close the Remote Desktop window: Pipkite and MetaTrader keep running. Don't choose <strong>Sign out</strong> in the Start menu: that closes them.</li>
<li>In Pipkite, turn on <strong>Start Pipkite when I sign in to Windows</strong> (Settings) and <strong>Start MetaTrader automatically when Pipkite starts</strong> (MetaTrader page).</li>
<li>After the VPS restarts, for example for Windows updates, connect once with Remote Desktop. Signing in starts Pipkite, and Pipkite starts MetaTrader.</li>
<li>While Pipkite is off, open trades stay at your broker with their stop loss and take profit, but no new signals are copied.</li>
</ul>`,
      },
      {
        id: 'limits',
        title: "What a VPS doesn't change",
        html: `<ul>
<li>A VPS keeps copying on. It doesn't make signals better or trades more profitable.</li>
<li>How fast orders reach your broker depends on where the VPS and your broker's servers are.</li>
<li>Your Pipkite data, Telegram session and MetaTrader login live on the VPS, and the hosting company runs that server. Choose a host you trust.</li>
</ul>`,
      },
      {
        id: 'safety',
        title: 'Staying safe',
        html: `<ul>
<li>Use a long, unique password for the VPS and never share it. Pipkite support never asks for it.</li>
<li>Let Windows install its updates, and don't share the VPS with other people.</li>
<li>Install only software you trust: the VPS holds your Telegram session and MetaTrader login.</li>
</ul>`,
      },
    ],
    faqTitle: 'Questions',
    faq: [
      {
        q: 'Who runs the servers?',
        a: 'GoVPSFX, a VPS host for traders, runs them in its data centers. Pipkite sells the service, takes the payment and answers your questions about it.',
      },
      {
        q: 'Which coins can I pay with?',
        a: 'USDT, BTC, ETH and many more, through NOWPayments. Prices are in US dollars, and you pay the same value in the coin you choose.',
      },
      {
        q: 'How soon is my server ready?',
        a: "Usually a few minutes after the payment is confirmed on the blockchain. If it takes longer, we email you. If it isn't ready within 24 hours, we refund you in full.",
      },
      {
        q: 'How do I connect to it?',
        a: 'With Remote Desktop, which is part of Windows; Microsoft also has free apps for Mac, iPhone and Android. My servers shows the address, user name and password, and gives you a Remote Desktop file.',
      },
      {
        q: 'What happens when the period ends?',
        a: "We email you 7, 3 and 1 day before. If you don't renew, the server is stopped and kept for a short time, then deleted with everything on it. Renewing before that brings it back as it was.",
      },
      {
        q: 'Can I get a refund?',
        a: "Yes. Ask within 3 days of delivery and we refund you in full. Renewals can't be refunded. The terms have the details.",
      },
      {
        q: 'Can I choose where the server is?',
        a: 'Not when ordering. If you need a particular country, contact us before you order.',
      },
      {
        q: 'Can I run other software on it?',
        a: "Yes, it's your Windows server. Anything illegal or abusive, such as spam, attacks or crypto mining, isn't allowed and gets the server stopped.",
      },
    ],
    termsLink: 'Pipkite VPS terms',
  },

  vpsServers: {
    breadcrumb: 'My servers',
    h1: 'My servers',
    lead: 'Your Pipkite VPS servers: their login, their end date and what you can do with them.',
    signInTitle: 'Sign in',
    signInLead: "Enter the email you ordered with. We'll send you a sign-in link, no password needed.",
    email: 'Email',
    sendLink: 'Email me a sign-in link',
    linkSent: 'If this email has a Pipkite VPS, a sign-in link is on its way. It works once, for 15 minutes.',
    signingIn: 'Signing you in…',
    linkExpired: 'This sign-in link has expired or was already used. Ask for a new one below.',
    signOut: 'Sign out',
    signedInAs: 'Signed in as',
    noServers: 'No servers for this email yet.',
    orderOne: 'Order a server',
    loading: 'Loading…',
    signInAgain: 'You were signed out. Please sign in again.',
    orderTitle: 'Order',
    renewalTitle: 'Renewal',
    orderStates: {
      awaiting_payment: { title: 'Waiting for your payment', text: 'Finish paying on the payment page. This page updates by itself.' },
      confirming: { title: 'Payment received', text: 'Waiting for the blockchain to confirm it. This can take a few minutes.' },
      partially_paid: { title: 'Part of the payment is missing', text: 'Only part of the amount arrived. Pay the rest on the same payment page, or contact us with your order number.' },
      payment_failed: { title: 'The payment expired or failed', text: 'If you sent coins anyway, contact us with your order number. Otherwise, you can order again.' },
      preparing: { title: 'Payment confirmed', text: 'Setting up your server. This usually takes a few minutes.' },
      ready: { title: 'Your server is ready', text: 'Here is its login. You also find it here whenever you sign in with your email.' },
      readyNoLogin: { title: 'Your server is ready', text: 'Sign in with your email to see its login.' },
      renewed: { title: 'Your server is renewed', text: 'Its new end date shows with the server below.' },
      delayed: { title: 'This is taking longer than usual', text: "We know and we're on it. We'll email you as soon as your server is ready. If it isn't ready within 24 hours, we refund you in full." },
      refunded: { title: 'This order was refunded', text: 'Contact us if you have a question about it.' },
    },
    openPayment: 'Open the payment page',
    forget: 'Hide this order',
    status: { active: 'Active', on_hold: 'Ended', deleted: 'Deleted' },
    power: { running: 'Running', stopped: 'Stopped' },
    paidUntil: 'Paid until {date}',
    endedHold: 'Ended. Renew it by {date} to keep it.',
    ended: 'Ended. Renew it soon to keep it.',
    deletedNote: 'This server was deleted after its end date.',
    address: 'Address',
    user: 'User name',
    password: 'Password',
    show: 'Show',
    hide: 'Hide',
    rdp: 'Remote Desktop file',
    rdpNote: 'Open the file, then paste the password when Windows asks for it.',
    restart: 'Restart',
    start: 'Start',
    shutdown: 'Shut down',
    newPassword: 'New password',
    renew: 'Renew',
    renewFor: 'Renew for',
    confirm: {
      reboot: 'Restart this server? Programs on it close, and open again only if they start with Windows.',
      shutdown: 'Shut down this server? Pipkite and MetaTrader stop until you start it again.',
      password: 'Make a new password? The old one stops working.',
    },
    done: {
      reboot: 'Restarting. It takes a minute or two.',
      start: 'Starting. It takes a minute or two.',
      shutdown: 'Shutting down.',
      password: 'New password set.',
    },
    errors: {
      email: 'Enter a valid email address.',
      limited: 'Too many tries. Please wait a few minutes and try again.',
      verification: "We couldn't check that you're not a robot. Please try again.",
      unavailable: "This isn't available right now. Please try again in a few minutes.",
      provider: "The server didn't respond. Please try again in a few minutes, or contact us.",
      onHold: 'Renew this server first.',
      noPassword: "We don't have this password. Use New password to make one.",
      payment: "The payment page couldn't be opened. Please try again in a few minutes.",
      failed: 'Something went wrong. Please try again, or contact us.',
    },
    nextTitle: 'Next steps',
    nextHtml: `<ol>
<li>Open the Remote Desktop file and sign in with the password above.</li>
<li>On the server, install MetaTrader 5 from your broker and <a href="/download">Pipkite</a>, then follow the <a href="/telegram-to-mt5-copier">setup guide</a>.</li>
<li>In Pipkite, turn on <strong>Start Pipkite when I sign in to Windows</strong> and <strong>Start MetaTrader automatically when Pipkite starts</strong>.</li>
<li>To leave, close the Remote Desktop window. Don't sign out: that closes Pipkite and MetaTrader.</li>
</ol>`,
  },

  vpsTerms: {
    breadcrumb: 'Terms',
    h1: 'Pipkite VPS terms',
    lead: 'The rules for buying and using a Pipkite VPS server, in plain language.',
    sections: [
      {
        h: 'Who you deal with',
        html: '<p>Pipkite sells Pipkite VPS and is your contact for it. GoVPSFX, our hosting partner, runs the servers in its data centers. You pay Pipkite, and GoVPSFX gets none of your personal details from us.</p>',
      },
      {
        h: 'What you get',
        html: "<p>A Windows virtual server with the resources of the plan you chose, for the period you paid for, that you use with Remote Desktop. We set it up once your payment is confirmed, usually within minutes. If it isn't ready within 24 hours, we refund you in full.</p>",
      },
      {
        h: 'Prices and payment',
        html: '<p>Prices are in US dollars and shown before you pay. You pay in crypto through NOWPayments, on its own page. We start setting up your server only when the full amount has arrived; if only part of it arrives, pay the rest on the same page or contact us. Network fees for sending crypto are yours.</p>',
      },
      {
        h: 'End of the period',
        html: "<p>We email you 7, 3 and 1 day before the end date, and you can renew on My servers. If you don't renew, the server is stopped at the end date, kept for a short time, then deleted with everything on it. A deleted server can't be recovered.</p>",
      },
      {
        h: 'Refunds',
        html: "<p>Ask within 3 days of delivery and we refund the full US dollar price you paid, in USDT or in the coin you paid with, to an address you give us. The server then stops being yours. Renewals can't be refunded.</p>",
      },
      {
        h: 'Using the server',
        html: `<ul>
<li>The server is yours to use. Keep its password private, and keep your own copies of anything important: we don't back up your data.</li>
<li>Don't use it for anything illegal or abusive, such as spam, attacks, scanning, phishing, malware, copyright infringement or crypto mining. We stop servers used that way, without a refund.</li>
<li>We or GoVPSFX may restart a server for maintenance or security.</li>
</ul>`,
      },
      {
        h: 'No guarantees',
        html: "<p>We work to keep servers running, but we can't promise uninterrupted service. A server doesn't make trading safer or more profitable: trading carries a high risk of loss. As far as the law allows, our liability is limited to what you paid for the current period.</p>",
      },
      {
        h: 'Changes',
        html: '<p>We may update these terms. The version shown when you order or renew applies to that order.</p>',
      },
      {
        h: 'Contact',
        html: '<p>For a question or a refund, <a href="/contact">contact us</a> with your order number.</p>',
      },
    ],
  },

  changelog: {
    breadcrumb: 'Changelog',
    h1: 'Changelog',
    lead: "What's new in each Pipkite release.",
    version: (v: string) => `Version ${v}`,
    firstRelease: 'First release',
    downloadButton: (v: string) => `Download ${v}`,
    latest: "Latest",
    releases: {
      '1.1.4': [
        {
          h: "New",
          items: [
            "Market signals without an entry price can be traded, if you allow it: tick \"Enter market signals that give no entry price at the current price\" in Execution policy. The signal is then entered at the current price, with its stop loss and take profit. Off by default.",
            "Spanish market signals (\"Compra por mercado en GainX 1200\") and the PainX / GainX synthetic indices are read.",
            "Trade ideas like \"[Sell Limit] XAUUSD … We look to Sell at …\", in English and in Arabic, become pending orders. Their \"[Live Trade]\" updates never open the same trade a second time.",
          ],
        },
        {
          h: "Fixed",
          items: [
            "An expiry written as a date (\"Expires: 2026-12-22 06:00\") no longer sets a wrong order expiry: your own pending-order expiry is used.",
            "\"Limit Sell\", with the order type written first, is a limit order.",
          ],
        },
        {
          h: "Read this after updating",
          items: [
            "Channels that use a built-in format ask for your OK again: select each one in Signal rules and click Start copying.",
          ],
        },
      ],
      '1.1.3': [
        {
          h: 'New',
          items: [
            'Pipkite’s window now speaks French, Spanish, German and Russian. It follows your Windows language; change it in Settings > Language.',
            'This website is now also in German and Russian.',
            'A more accurate AI review: a TP1 and stop-loss close together compared with one-minute price swings now get a chance nearer 50%, as such tight setups were rated too high. The new model was also checked on five more years of gold prices.',
          ],
        },
        {
          h: 'Parsers',
          items: [
            'New parser signing key: update to this version to receive new custom parsers. Parsers you already have keep working.',
          ],
        },
      ],
      '1.1.2': [
        {
          h: 'Read this after updating',
          items: [
            'After restoring a full backup, enter your license key again in Settings: backups no longer contain it.',
          ],
        },
        {
          h: 'Security',
          items: [
            'Text from a channel, or a malformed reply from the AI review or the update service, can no longer stop the engine, and a crafted format rule can no longer freeze it while loading.',
            'Your license key, Telegram API ID and hash, and phone number are now stored encrypted for your Windows account, as Settings already said.',
            'Backups no longer contain your license key.',
            'Pipkite talks to servers over https only (plain http only to a server on this PC), and never passes your license key on when a server sends it to another address.',
            'Pipkite only starts MetaTrader 5 itself, never another program a setting names.',
            'CSV export: a channel name or symbol starting with = + - or @ stays plain text in a spreadsheet.',
            'E-mail addresses are fully removed from text sent for format help or support, and your own AI provider’s address can no longer hide another server after an @.',
            'Found and reported privately by Amine Jeait. Thank you!',
          ],
        },
      ],
      '1.1.1': [
        {
          h: 'Read this after updating',
          items: [
            'The built-in formats now read one more layout, so each channel that uses one shows Not copying yet on Signal rules. Select it there to see its latest signals as Pipkite reads them, and if they’re right, press Start copying. Its settings are kept.',
          ],
        },
        {
          h: 'Fixed',
          items: [
            'An entry in brackets after its label is read: “Enter <3765-3755>” is an entry at 3755–3765.',
          ],
        },
      ],
      '1.1.0': [
        {
          h: 'New',
          items: [
            'Automatic entry: each message decides how it enters. A message that says NOW enters right away, BUY LIMIT or SELL STOP at one price becomes a pending order, and any other signal, a price or a zone like “BUY 3622-3627”, waits until the price is inside it. It’s the default for a new channel; a channel you already had keeps its choice, and you can switch it to Automatic in Signal rules → Channel settings → How it enters.',
            'Market orders, for channels that never write NOW but mean every signal to be taken at once: each signal enters right away if the price is within the symbol’s Entry deviation of its entry (set it in Symbol limits, for example 3.00 for gold) and the message is no older than Max signal age. Further away, it’s skipped rather than chased. LIMIT or STOP at one price still becomes a pending order.',
          ],
        },
      ],
      '1.0.9': [
        {
          h: 'Read this after updating',
          items: [
            'The built-in formats now read two more layouts, so each channel that uses one shows Not copying yet on Signal rules. Select it there to see its latest signals as Pipkite reads them, and if they’re right, press Start copying. Its settings are kept.',
          ],
        },
        {
          h: 'New and fixed',
          items: [
            'An entry on the line under BUY or SELL is read: “XAUUSD BUY (ZONE)” with “3624-3614” alone on the next line is a buy at 3614–3624. Only a line with one or two prices and nothing else counts.',
            '“BUY LIMITS” and “SELL LIMITS” are read like BUY LIMIT and SELL LIMIT.',
            'Teach Pipkite takes an entry range: highlighting “3624 - 3614” as the entry no longer says it isn’t a number.',
            'A more accurate AI review: its chance of TP1 before the stop-loss is now weighed on a year of real gold prices. An overbought or oversold entry and targets beyond the recent range no longer change that chance.',
          ],
        },
      ],
      '1.0.8': [
        {
          h: 'Read this after updating',
          items: [
            'The built-in formats now read short entry ranges, so each channel that uses one shows Not copying yet on Signal rules. Select it there to see its latest signals as Pipkite reads them, and if they’re right, press Start copying. Its settings are kept.',
          ],
        },
        {
          h: 'New and fixed',
          items: [
            'Short entry ranges are read: “BUY 3630/25” is 3625–3630 and “SELL 3630-34” is 3630–3634. Before, these signals were refused as too wide.',
            'Unticking a channel on the Telegram page works again. A paused channel kept showing its tick, so it looked stuck; now only channels that are copying are ticked.',
            'Website: a Contact Us page to send a support request and get a reference number, and a simpler menu.',
          ],
        },
      ],
      '1.0.7': [
        {
          h: 'Read this after updating',
          items: [
            'The built-in formats now read a take profit inside the entry zone, so each channel that uses one shows Not copying yet on Signal rules. Select it there to see its latest signals as Pipkite reads them, and if they’re right, press Start copying. Its settings are kept.',
          ],
        },
        {
          h: 'Fixes',
          items: [
            'Signals are no longer refused as “Market is closed” after the market reopens. When MetaTrader connected while the market was closed (a weekend, the daily break, a holiday), Pipkite kept that until MetaTrader reconnected; now it sees the market open again as soon as prices move.',
            'A take profit inside the entry zone is used: Pipkite compares the targets with the price it really buys at, leaves out the ones already passed and uses the next. With no target beyond the price, nothing is traded.',
          ],
        },
      ],
      '1.0.6': [
        {
          h: 'Read this after updating',
          items: [
            'The built-in formats read a few messages differently now, so each channel that uses one shows Not copying yet on Signal rules. Select it there to see its latest signals as Pipkite reads them, and if they’re right, press Start copying. Its settings are kept.',
          ],
        },
        {
          h: 'Stop loss',
          items: [
            'Max stop distance per symbol: if a message’s stop is further from the entry, Pipkite uses the closer one. A published stop is never widened. For gold, 20.00 is suggested.',
            'Off by default: trade signals that have no stop loss, with the stop placed at the symbol’s max stop distance, only when everything else is clear.',
          ],
        },
        {
          h: 'Reading signals',
          items: [
            'A trade needs a real setup: an entry price, a stop loss and a take profit. BUY NOW or SELL NOW without a price goes to Review and is never traded.',
            'Sell signals with a footer like “Money management is key to long term success” are read correctly again.',
          ],
        },
        {
          h: 'Channels',
          items: [
            'Setting up a channel is one click: Pipkite shows its latest signals as it reads them, and Start copying uses that format. Not right? opens the format window. Detect format and parser requests are under Show advanced tools.',
            'Channel settings on Signal rules: a channel’s own broker symbol, how it enters (wait for the price, right away, or pending orders) and its own sizing or take-profit.',
            'Broker names like XAUUSD.m, GOLD# or US30.cash in Symbol limits now receive the matching signals, also from channels that post several symbols.',
            'A channel set to one symbol never trades a message for another instrument.',
            'Unticking a chat pauses it and keeps its settings.',
          ],
        },
        {
          h: 'MetaTrader and settings',
          items: [
            'A symbol added to Symbol limits gets its prices at once, without reconnecting MetaTrader.',
            'Close Pipkite positions and Cancel Pipkite pending orders buttons, for what Pipkite placed only.',
            'Trading hours can run overnight, e.g. 22:00 to 06:00.',
            'Settings show only what applies to your choices, and the pages fit a small window without sideways scrolling.',
          ],
        },
        {
          h: 'AI review',
          items: [
            'The verdict now says how likely a signal is to work: the score is the estimated chance that price reaches TP1 before the stop-loss, measured from where Pipkite enters. Good from 60%, Bad at 40% or less. A far TP1 pays more but is reached first less often, so it can be Bad.',
            'Without MetaTrader prices a signal is Uncertain at best. Buy stop and sell stop orders are no longer marked Bad while price is still on the far side of the stop, before the breakout.',
          ],
        },
        {
          h: 'Troubleshooting',
          items: [
            'A detailed log, off by default: tick Keep a detailed log for troubleshooting in Settings and Pipkite writes each message it receives, what it read, why it traded or not, the orders and MetaTrader’s replies to a file on your PC, for support when something goes wrong. Passwords, login codes and keys are never written.',
          ],
        },
      ],
      '1.0.5': [
        {
          h: 'Execution policy',
          items: [
            'Symbol limits are at the top of the page: pick a symbol from your broker’s list and set its max spread, entry deviation and max lots.',
            'Suggested limits for gold, silver and the main currency pairs: click Use suggested limits, check the numbers, then save. Nothing trades until you save.',
          ],
        },
        {
          h: 'Dashboard and help',
          items: [
            'The live feed shows only signals that were accepted or are still running. Rejected, ignored and held signals are in History.',
            'A short tour on each page, the first time you open it, explains every button. Settings has Show page tours again.',
            'The Dashboard cards explain themselves when you hover over them.',
          ],
        },
        {
          h: 'AI review',
          items: [
            'One review per signal: when a channel edits or reposts a signal without changing it, Pipkite shows the first verdict again instead of asking twice.',
          ],
        },
      ],
      '1.0.4': [
        {
          h: "Updates",
          items: [
            "Pipkite tells you when a new version is out: a bar slides in at the top of the window. It checks at every start and every few hours.",
            "Update now downloads the new version, checks it is signed by Pipkite, installs it and opens Pipkite again. Your settings and history are kept, and open trades are not touched.",
            "Portable copies get a Download button that opens the release page.",
            "Install this version by hand once: 1.0.3 and older can’t update themselves. Later versions update from inside the app.",
          ],
        },
        {
          h: "Guide",
          items: [
            "The website guide explains how Pipkite reads a signal, step by step, with an example.",
          ],
        },
      ],
      '1.0.3': [
        {
          h: "Signal formats",
          items: [
            "Detect format: see what every format reads from your own example and from the channel’s recent messages, then pick one.",
            "Six formats come with the app: Universal (9 languages; gold, forex, indices, crypto), Emoji labels, Comma decimals, Thousands separators, Turkish & Indonesian, and Strict labels only.",
            "Teach Pipkite: mark the symbol, side, entry, SL and TPs in one message, test it on recent messages, then use it.",
            "Ask AI for a format: the AI suggests words to add and you check the result first. Uses Pipkite’s AI or your own OpenAI, DeepSeek or compatible key.",
            "Formats other Pipkite users made for the same channel are listed, and you can share yours. This can be turned off in Settings.",
            "Reads more layouts: EUR/USD and BTC/USDT, “Stop: 151.90” as the stop-loss, leverage like “LONG 20x”, TP lists split by / or commas.",
          ],
        },
        {
          h: "Safety",
          items: [
            "A new or changed format doesn’t trade right away: its signals show in History until you click Start copying.",
            "Pending orders at a price far from the market (like 23.50 for 2350) are refused as misread.",
            "A warning when Pipkite can’t read a channel’s recent signals any more: it may have changed its layout.",
          ],
        },
        {
          h: "Guides",
          items: [
            "A simpler user guide with a setup checklist, a troubleshooting table and a glossary of trading words.",
          ],
        },
      ],
      '1.0.2': [
        {
          h: "AI review",
          items: [
            "The AI review now reads the market: MetaTrader sends the latest M1, M5, M15, H1 and H4 candles with each signal.",
            "It checks the trend on H4, H1 and M15, where price is against the entry, the SL size against volatility, the spread and the recent H1 highs and lows.",
            "A signal whose price already passed TP1 or the SL is marked Bad.",
            "Clearer reasons, the most important first.",
            "Only prices are added: never your account details, chats or messages.",
          ],
        },
        {
          h: "MetaTrader 5",
          items: [
            "After updating, close MetaTrader and press Start MetaTrader in Pipkite once to install the new EA. Until then the review reads the signal only.",
          ],
        },
        {
          h: "Dashboard and parsers",
          items: [
            "Get started takes one line, and the dashboard scrolls on small screens.",
            "The AI verdict sits next to Side in the live feed.",
            "A parser you requested arrives while Pipkite runs (checked every 30 minutes), no restart needed.",
          ],
        },
      ],
      '1.0.1': [
        {
          h: "MetaTrader 5",
          items: [
            "Finds MetaTrader 5 from any broker (HFM, IC Markets, …), including portable installs and installs never opened yet.",
            "MetaTrader not listed? Choose folder… picks its folder and checks Pipkite can work with it. After Start, Pipkite confirms MetaTrader really connected.",
          ],
        },
        {
          h: "Setup and parsers",
          items: [
            "Once a channel’s parser request is sent you can finish the setup: the parser installs itself when it’s ready.",
            "New parser signing key: install this version to receive new parsers. Parsers you already have keep working.",
          ],
        },
        {
          h: "Licenses and look",
          items: [
            "License keys now start with PK- and are sent to your email.",
            "Optional email when a new version is out.",
            "Pipkite logo on the desktop and Start menu shortcuts and on the installer.",
          ],
        },
      ],
      '1.0.0': [
        {
          h: 'Execution',
          items: [
            'Native C++ engine that never silently drops a signal, even under load.',
            'Entry handling: wait for the range, enter within tolerance, or pending orders only. BUY at ask, SELL at bid.',
            'Fixed-lot or risk-percent sizing that always rounds down, spread and deviation caps, split targets, trading hours and account limits.',
            'Durable journal before every order; unknown outcomes are reconciled, never blindly retried.',
            'Force-enter option for trades that slip just past the entry range.',
            'Copying is live as soon as an MT5 account is paired; Pause / Resume copying in one click (top bar or tray).',
          ],
        },
        {
          h: 'Speed',
          items: [
            `One disk flush per order instead of four: Telegram-to-MT5 overhead down from ${num(L, BENCH.ownOverheadBeforeP50Ms, 1)} ms to ${num(L, 4.3, 1)} ms (median).`,
            'Entry ranges react to every price quote; the EA picks up orders on ticks as well as its 10 ms timer.',
            'Keeps Windows awake while copying (optional).',
          ],
        },
        {
          h: 'Parsers and sources',
          items: [
            'Copy from many channels and groups, each with its own parser, entry policy and sizing overrides.',
            'Parsers are built by the Pipkite team: request one per channel from inside the app and it arrives as a signed update that loads without a restart.',
            'Parsers handle emojis, Markdown, odd dashes, Arabic-Indic and superscript digits, and detect commentary and edits.',
          ],
        },
        {
          h: 'AI review',
          items: [
            'Good / Uncertain / Bad opinion with reasons for every signal, shown as advice in the live feed.',
            'First version: it can be wrong and will improve over time.',
            'Only the signal fields are sent: never account details, chats or message text.',
          ],
        },
        {
          h: 'Dashboard, data and security',
          items: [
            'Live feed, account and copier profit cards, equity and P/L charts, latency percentiles.',
            'Local database with checksummed backups and optional password encryption.',
            'Signed (ECDSA P-256) modules and updates, DPAPI-protected secrets, no credential logging.',
            'Clean dark and light themes, tooltips on every button, built-in user guide.',
          ],
        },
      ],
    },
  },

  securityThanks: {
    h1: 'Security thanks',
    lead:
      'These people found a security problem in Pipkite and reported it to us privately. Thanks to them, everyone who uses it is safer.',
    empty:
      'No one yet. Find a real security problem, report it privately, and your name can be the first one here.',
    howTitle: 'Found something?',
    how: (policy: string, report: string) =>
      `<p>Read the <a href="${policy}">security policy</a>: it says what you may test and the rules. Then report the problem privately on <a href="${report}">GitHub</a>. With your OK, we add your name here once it’s fixed.</p>`,
    fixedIn: (version: string) => `Found in a security audit, fixed in Pipkite ${version}.`,
    showDetails: 'Show what was found',
    findings: {
      'audit-2026-12': [
        'Text from a channel could stop the engine.',
        'A malformed reply from the AI review or the update server could stop the engine.',
        'A setting, for example from a shared backup, could make Pipkite start a program other than MetaTrader 5.',
        'Full backups contained the license key.',
        'The license key could follow a server redirect to another address, and plain http and file addresses were accepted.',
      ],
    },
  },
  privacy: {
    breadcrumb: 'Privacy',
    h1: 'Privacy',
    updated: 'Last updated',
    shortTitle: 'In short',
    short:
      'Your trading data, Telegram session and broker login stay on your PC. The sections below explain what online features receive, including the data you choose to share through website support. We don’t sell data or use third-party analytics.',
    support: {
      title: 'Support requests',
      html: `<p>When you contact us through the website, we use your email address and the details you share to respond and handle your request. Share only what we need to help. Keep passwords, license keys and account details private.</p>`,
    },
    sections: [
      {
        h: 'What stays on your PC',
        html: `<ul>
<li>Signal history, orders, settings and journals, in a local database under your Windows profile.</li>
<li>Your Telegram API ID/hash and session, encrypted with Windows DPAPI. Login codes and two-step passwords are passed to Telegram and never stored.</li>
<li>Your broker login, which stays inside MetaTrader. Pipkite never asks for it.</li>
</ul>`,
      },
      {
        h: 'License keys',
        html: '<p>When you generate a free key on this website we store your name, your email if you give one, a random request ID, the key and when it was issued. We use them to identify your key and, if you gave an email, to email you the key right away (sent from support@pipkite.com through Microsoft 365) and help you recover it.</p>',
      },
      {
        h: 'AI review',
        html: "<p>If AI review is on, the app sends the signal's symbol, side, order type, entry, stop-loss and take-profits with your license key. The key is checked, and the signal and its verdict are kept with your key to help the AI review learn and improve. Your account number, balance, broker login, chats and message text are never sent.</p>",
      },
      {
        h: 'Custom parser requests',
        html: '<p>When you click "Request a custom parser", the app sends the channel\'s ID and title, your optional note and up to 15 recent messages from that channel with links, @handles, phone numbers and emails removed. They\'re stored with your license key so the parser can be built and delivered to you.</p>',
      },
      {
        h: 'Formats shared between users',
        html: '<p>When Pipkite checks a channel (you tick it, select it in Signal rules or open Detect format), the app sends that channel’s ID with your license key to find formats other Pipkite users made for it. You can turn this off in Settings. If you tick “Offer this format to other Pipkite users of this channel”, the app sends the format, the channel’s title and up to 10 example messages with links, @handles, phone numbers and emails removed. We store them with a one-way hash of your license key (not the key), to count how many users use each format. Other users see the format, the channel title and the examples, never who shared them.</p>',
      },
      {
        h: 'AI help with formats',
        html: '<p>When you click “Ask AI for a format”, the app sends up to 15 recent messages from that channel, with links, @handles, phone numbers and emails removed, and the words its format already knows. With Pipkite’s AI they go to our server, which passes them to our AI provider (such as OpenAI or DeepSeek) without storing them; the provider handles them under its own terms. If you use your own AI key, they go straight from your PC to the provider you chose, and the key stays on your PC, encrypted with Windows DPAPI. The AI only suggests words for a format: it never sees your account and never places a trade.</p>',
      },
      { h: 'Updates', html: '<p>The app sends your license key when it checks for and downloads updates, so the right parsers reach you. Each time it starts, and every few hours after, it also asks GitHub which version of Pipkite is the latest; GitHub sees your IP address, as with any website. Nothing else is sent, and the license key is not.</p>' },
      {
        h: 'This website',
        html: '<p>The site counts page views by page, language and day, and download clicks by installer or zip. The page view counter uses your IP address in memory for that day to prevent inflated numbers. Every download click is counted. If your browser sends Global Privacy Control or Do Not Track, page views are skipped. Your theme choice (light or dark) is saved in your browser. Our hosting provider may keep standard server logs.</p>',
      },
      {
        h: 'Pipkite VPS',
        html: '<p>When you order a server we store your email, your order (plan, period, price and payment status) and your server’s address, user name and password, the password encrypted. We use them to set up your server, show it to you on My servers, send you its emails (ready, reminders, renewal) and help you. NOWPayments handles your payment on its own page, under its own privacy policy, and tells us only the amount and whether it was paid. GoVPSFX, which runs the servers, gets no personal details from us. Signing in sets one cookie that keeps you signed in for up to 30 days. Sign-in links and sessions are stored only as one-way hashes and expire on their own, and to stop abuse we briefly keep a keyed hash of your network address.</p>',
      },
      {
        h: 'Your choices',
        html: `<ul>
<li>The app opens without a license key and reads signals with its built-in formats; the AI review, shared formats, custom parsers and updates need a key.</li>
<li>AI review can be turned off in Execution policy.</li>
<li>You can erase local history at any time in Settings.</li>
<li>Looking up and sharing formats can be turned off in Settings, under Signal formats and AI help.</li>
<li>To ask about information we hold from your license or a support ticket, or to request deletion, {contact}</li>
</ul>`,
      },
    ],
    contactEmail: (email: string) => `email <a href="mailto:${email}">${email}</a>.`,
    contactFallback: 'contact us through the app.',
    englishPrevails: '',
  },

  notFound: {
    code: '404',
    title: "This signal didn't parse",
    lead: "The page you're looking for doesn't exist or has moved.",
    home: 'Back to home',
    guide: 'Read the guide',
  },
};

export type Dict = typeof en;
