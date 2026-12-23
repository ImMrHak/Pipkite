import type { PostText } from './types';
import type { Slug } from './index';

export const en: Record<Slug, PostText> = {
  'free-telegram-signal-copier-mt5': {
    title: 'Free Telegram Signal Copier for MT5: What to Check First',
    description:
      'What a free Telegram signal copier for MT5 should do before you trust it with trades: missing stops, risk rules, edited messages, and how to test it on a demo.',
    h1: 'Free Telegram signal copier for MT5: what to check before you trust one',
    lead: 'A copier places real orders on your account. Price matters less than how it behaves when a message is unclear. Here is a checklist you can use on any copier, including ours.',
    short:
      'A good free Telegram to MT5 copier reads your channel’s own signal format, refuses incomplete signals, sizes trades by your rules, never opens the same trade twice, and keeps your broker password inside MetaTrader. Test it on a demo account with real messages before you use money. Pipkite is free, open source and built around these rules.',
    sections: [
      {
        id: 'free',
        title: 'What does “free” really mean?',
        html: `<p>“Free” can mean a demo that stops working, a version limited to a few trades, or a product paid for in some other way. Before you install anything, find out:</p>
<ul>
<li>Is there a time limit, a trade limit or a card to enter?</li>
<li>Who makes it, and can you contact them?</li>
<li>Can anyone read the source code?</li>
<li>Do you have to open an account with a particular broker?</li>
</ul>
<p>For Pipkite: there is no subscription, trial or card, the <a href="/license">license key</a> is free and doesn’t expire, and it works with brokers you can already trade with in MT5. The app is on <a href="https://github.com/ImMrHak/Pipkite" rel="noopener">GitHub</a> under the GPL-3.0 license, so you can read what it does. The online part (license keys and AI review) isn’t in that repository.</p>`,
      },
      {
        id: 'checklist',
        title: 'Seven things to check in any copier',
        html: `<ol>
<li><strong>It reads your channel’s format.</strong> Providers all write differently. Paste real messages from your channel and compare what the copier reads with what you read.</li>
<li><strong>It refuses incomplete signals.</strong> “BUY NOW” with no price and no stop-loss should not become a trade by default. A copier that fills in the gaps is guessing with your money.</li>
<li><strong>It tells signals from chat.</strong> “TP1 hit, +40 pips” mentions a target but isn’t a new trade.</li>
<li><strong>It handles edited messages.</strong> An edit should never open a second position.</li>
<li><strong>You control the size.</strong> Look for fixed lots and risk-percentage sizing, plus a maximum spread and a daily loss limit.</li>
<li><strong>It survives a crash.</strong> After a restart, the same signal must not be sent again.</li>
<li><strong>It explains itself.</strong> When a signal isn’t copied, you should be able to see why.</li>
</ol>`,
      },
      {
        id: 'pipkite',
        title: 'How Pipkite answers that list',
        figure: {
          name: 'signal-rules',
          alt: 'Pipkite Signal rules screen showing a channel’s latest messages and what was read in each',
          caption: 'Signal rules shows what Pipkite reads in a channel before anything is copied.',
        },
        html: `<ul>
<li><strong>Format:</strong> it tries every format on the channel’s latest messages and shows you the result. If none fits, you mark the parts of one signal to teach it.</li>
<li><strong>Incomplete signals:</strong> by default a trade needs a symbol, a side, an entry price, a stop-loss and a take-profit. Anything unclear goes to Review and isn’t traded.</li>
<li><strong>Your OK first:</strong> a channel is only copied after you check its signals and click <strong>Start copying</strong>.</li>
<li><strong>Size and limits:</strong> fixed lots or risk percentage, maximum spread per symbol, trading hours and a daily loss limit.</li>
<li><strong>Crashes:</strong> each order is written to disk before it is sent, so a restart doesn’t send it twice.</li>
<li><strong>Reasons:</strong> History lists every message with the decision and why.</li>
</ul>
<p>It also has limits. Pipkite runs on Windows 10 and 11 only, supports MetaTrader 5 and not MT4, and needs a PC or VPS that stays on. The installer isn’t signed with a paid certificate yet, so Windows may show a SmartScreen warning. If you need MT4 or a phone-only setup, it isn’t the right tool.</p>`,
      },
      {
        id: 'safe-download',
        title: 'How to download a copier safely',
        html: `<p>Trading tools attract fake copies. Download only from the maker’s own site or repository, never from a file someone sends you in a Telegram chat. If the maker publishes a SHA-256 checksum, compare it with your file.</p>
<p>For Pipkite, the only official sources are the <a href="/download">download page</a> and the releases on our GitHub repository. No copier needs your broker password in a chat message, and nobody from Pipkite will ask you for it.</p>`,
      },
      {
        id: 'test',
        title: 'Test it in one evening',
        html: `<ol>
<li>Open a demo account with your broker and log in to it in MetaTrader 5.</li>
<li>Connect one channel only, and check how its recent signals are read.</li>
<li>Set a small fixed lot and a maximum spread for each symbol.</li>
<li>Let it run, then compare each trade with the original message: side, entry, stop-loss and targets.</li>
<li>Look at the signals that were <em>not</em> copied and read the reasons.</li>
</ol>
<p>Move to a real account only when the results match what you expect. The <a href="/telegram-to-mt5-copier">setup guide</a> covers each step with screenshots.</p>
<p><strong>One last thing:</strong> a copier only copies. It can’t turn a losing channel into a winning one, and no software can promise a profit.</p>`,
      },
    ],
    faq: [
      { q: "Is there a free Telegram to MT5 copier?", a: "Yes. Pipkite is a free Telegram to MT5 signal copier for Windows 10 and 11: no subscription, trial or card, and its license key doesn’t expire. It works with any broker that gives you a MetaTrader 5 account." },
      { q: "Does Pipkite work with MetaTrader 4?", a: "No. Pipkite copies Telegram signals to MetaTrader 5 only. Most brokers that offer MT4 also offer MT5 accounts." },
      { q: "Can I copy signals from a private Telegram channel?", a: "Yes, if your own Telegram account is a member of the channel or group. Pipkite reads it through your account, so you don’t need to be an admin or add a bot to the channel." },
      { q: "Is a Telegram signal copier safe to use?", a: "That depends on what it does when a message is unclear. Pipkite only trades a signal whose symbol, direction, entry, stop-loss and take-profit it can read without a conflict, and your broker password stays in MetaTrader. Test any copier on a demo account first: trading always carries risk." },
    ],
  },

  'copy-gold-signals-telegram-mt5': {
    title: 'Copy Gold (XAUUSD) Signals from Telegram to MT5',
    description:
      'How to copy gold (XAUUSD) signals from Telegram to MetaTrader 5: broker symbol names, entry zones, spread limits and lot size, with a worked risk example.',
    h1: 'How to copy gold (XAUUSD) signals from Telegram to MT5',
    lead: 'Gold is one of the most common symbols in signal channels, and one of the easiest to copy badly. These are the four settings that matter most.',
    short:
      'To copy gold signals from Telegram to MT5, match the channel’s “GOLD” to your broker’s exact symbol (such as XAUUSD or XAUUSD.m), set a maximum spread, decide how to handle entry zones, and size each trade from the distance to the stop-loss. Pipkite, a free copier for Windows, does all four.',
    sections: [
      {
        id: 'symbol',
        title: '1. Match GOLD to your broker’s symbol',
        html: `<p>A channel writes GOLD, XAUUSD or XAU. Your broker may call it <code>XAUUSD</code>, <code>XAUUSD.m</code> or <code>GOLD#</code>. If the names don’t match, the order can’t be placed.</p>
<p>In MetaTrader 5, open Market Watch and note the exact name, including any suffix. In Pipkite, open <strong>Execution policy → Symbol limits</strong> and pick gold from your broker’s list. That tells Pipkite where every GOLD signal goes.</p>`,
      },
      {
        id: 'zone',
        title: '2. Decide what to do with entry zones',
        html: `<p>Gold signals often give a zone instead of a single price:</p>
<div class="sig-demo"><p class="sig-msg" dir="ltr"><span class="sig-symbol">GOLD</span> <span class="sig-side">BUY</span> <span class="sig-price">4299 – 4295</span><br><span class="sig-label">SL</span> <span class="sig-price">4282</span><br><span class="sig-label">TP1</span> <span class="sig-price">4307</span> <span class="sig-label">TP2</span> <span class="sig-price">4320</span></p><dl class="sig-read"><dt>Symbol</dt><dd>XAUUSD</dd><dt>Side</dt><dd>Buy</dd><dt>Entry</dt><dd>between 4295 and 4299</dd><dt>Stop-loss</dt><dd>4282</dd><dt>Take-profits</dt><dd>4307 and 4320</dd></dl></div>
<p>If gold is at 4303 when the message arrives, buying at once gives you a worse entry and a wider stop than the provider planned. Pipkite waits until the price is inside the zone. If you’d rather not miss trades that slip just past it, <strong>force-enter</strong> allows a few pips that you choose. It’s off by default.</p>
<p>Some channels expect you to enter at market every time. For those, set that channel to <strong>Market orders</strong>.</p>`,
      },
      {
        id: 'spread',
        title: '3. Cap the spread',
        figure: {
          name: 'execution-policy',
          alt: 'Pipkite Execution policy screen with symbol limits, lot size and take-profit settings',
          caption: 'Execution policy: symbol limits, lot size, targets and trading hours.',
        },
        html: `<p>The spread on gold can widen sharply around major news and at the daily market rollover, which is when many signals are posted. With a wide spread you start the trade further behind, and a tight stop can be hit by the spread alone.</p>
<p>Look at the normal spread on your account during active hours, then set a maximum a little above it. Pipkite doesn’t trade a symbol that has no maximum spread. For gold, <strong>Use suggested limits</strong> fills in a starting point: check it against your broker before you save.</p>`,
      },
      {
        id: 'size',
        title: '4. Size the trade from the stop-loss',
        html: `<p>On many brokers, one lot of gold is 100 ounces, so a $1 move is worth about $100 per lot, or $1 for 0.01 lot. Check the contract size in your symbol’s specification, because it varies.</p>
<p>Take the signal above, entered at 4299 with a stop at 4282. That is a $17 distance:</p>
<ul>
<li>0.01 lot risks about $17</li>
<li>0.05 lot risks about $85</li>
<li>0.10 lot risks about $170</li>
</ul>
<p>On a $1,000 account, 0.10 lot would risk about 17% on one trade. To risk about 2%, you’d use 0.01 lot. That excludes spread, slippage and commission.</p>
<p>A fixed lot risks a different amount each time, because stops vary. With percentage sizing, Pipkite works out the lot from the stop distance and rounds down. If even your broker’s smallest lot is too big, it skips the trade.</p>`,
      },
      {
        id: 'targets',
        title: 'Handling TP1, TP2 and TP3',
        html: `<p>You can use one target, or split the position across several. Splitting needs enough volume: with 0.01 lot at a broker whose minimum is 0.01, there is nothing to split. If the price has already passed a target when the trade opens, Pipkite leaves that target out and uses the next one.</p>`,
      },
      {
        id: 'start',
        title: 'Try it on a demo first',
        html: `<p><a href="/download">Download Pipkite</a>, follow the <a href="/telegram-to-mt5-copier">setup guide</a>, and run your gold channel on a demo account through at least one major news release. That’s when spreads, slippage and fast price moves show up. If signals aren’t being copied, see <a href="/blog/telegram-signal-copier-not-working">why a copier skips signals</a>.</p>
<p>Gold moves quickly, and leverage increases losses as well as gains. Only trade money you can afford to lose.</p>`,
      },
    ],
    faq: [
      { q: "What is the gold symbol in MT5?", a: "Usually XAUUSD, but many brokers add a suffix such as XAUUSD.m or XAUUSDm. Use the exact name from Market Watch in MT5; Pipkite then sends every GOLD or XAUUSD signal from your channel to it." },
      { q: "How much is 0.01 lot of gold worth per dollar move?", a: "With the common 100-ounce contract, a 1 $ move in gold is worth about 1 $ for 0.01 lot and 100 $ for 1 lot. Contract sizes vary, so check the symbol specification at your broker." },
      { q: "Can I copy gold signals with TP1, TP2 and TP3?", a: "Yes. In Pipkite you can use one target (for example TP1 or TP2) or split the lot size across several targets in the Take profit settings." },
      { q: "What if the gold price has already moved past the entry?", a: "By default Pipkite waits for the price to come back into the entry zone and never chases it. The optional force-enter setting still takes the trade if the price slipped only a few pips past the zone." },
    ],
  },

  'telegram-signal-copier-not-working': {
    title: 'Telegram Signal Copier Not Working on MT5? 9 Fixes',
    description:
      'Telegram signals not copying to MT5? Check these nine causes in order: MT5 offline, Algo Trading, symbol names, spread limits, signal format, old messages and more.',
    h1: 'Telegram signal copier not working on MT5? Nine things to check',
    lead: 'When a signal doesn’t become a trade, the cause is nearly always in one of three places: Telegram, the way the message was read, or MetaTrader. Work through them in this order.',
    short:
      'First find out whether the copier received the message at all. If it did, look for the reason it was skipped: unknown format, missing stop-loss, symbol without limits, or spread too wide. If it accepted the signal but no trade opened, check that MetaTrader 5 is open, logged in and allowed to trade. In Pipkite, History shows the reason for each message.',
    sections: [
      {
        id: 'first',
        title: 'Start here: find where it stopped',
        figure: {
          name: 'history',
          alt: 'Pipkite History screen listing messages with the decision and reason for each',
          caption: 'History shows each message, the decision, and the reason.',
        },
        html: `<p>Open your copier’s log or history and look for the message:</p>
<ul>
<li><strong>It isn’t there:</strong> the problem is on the Telegram side. See fixes 1 to 3.</li>
<li><strong>It’s there but was skipped:</strong> the problem is the message or your rules. See fixes 4 to 7.</li>
<li><strong>It was accepted but no trade opened:</strong> the problem is in MetaTrader. See fixes 8 and 9.</li>
</ul>
<p>The button names below are Pipkite’s, but the causes are the same in most copiers.</p>`,
      },
      {
        id: 'telegram',
        title: 'The message never arrived',
        html: `<ol>
<li><strong>Telegram isn’t signed in.</strong> If you ended sessions in Telegram’s Devices list, the copier was signed out too. Sign in again.</li>
<li><strong>The wrong chat is selected.</strong> A channel and its comment group often have the same name. Tick the one that posts the signals.</li>
<li><strong>The PC was asleep or the copier was closed.</strong> Sleep and shutdown stop copying. Keep Windows awake, or <a href="/blog/copy-telegram-signals-mt5-vps">use a VPS</a>.</li>
</ol>`,
      },
      {
        id: 'skipped',
        title: 'The message arrived but was skipped',
        html: `<ol start="4">
<li><strong>The format isn’t known, or it changed.</strong> In Pipkite this shows as <strong>Unsupported</strong>, or as a warning that recent signals couldn’t be read. Select the channel in <strong>Signal rules</strong>. If the reading is right, click <strong>Start copying</strong>. If not, click <strong>Not right?</strong> and pick or teach another format.</li>
<li><strong>Something is missing from the signal.</strong> “BUY GOLD NOW” has no entry price, stop-loss or target. Pipkite sends these to Review on purpose. Two settings can relax this for market signals without an entry price or signals without a stop-loss. Read what they do before you turn them on.</li>
<li><strong>The symbol has no limits.</strong> If you see “Symbol limits are not configured”, open <strong>Execution policy</strong>, pick the symbol under its exact broker name and set a maximum spread.</li>
<li><strong>A rule blocked it.</strong> The spread was too wide, the message too old, the time outside your trading hours, or a daily loss or open-position limit was reached. That is the copier doing its job. Change the rule only if it’s wrong for you.</li>
</ol>`,
      },
      {
        id: 'mt5',
        title: 'The signal was accepted but no trade opened',
        html: `<ol start="8">
<li><strong>MetaTrader is closed, or its Expert Advisor isn’t running.</strong> “MT5 offline” means one of these. Close MT5, then click <strong>Start MetaTrader</strong> in Pipkite so it opens with the Expert Advisor attached. With other copiers, check that the EA is on a chart and that <strong>Algo Trading</strong> is on.</li>
<li><strong>The broker refused or the price hasn’t arrived.</strong> A signal with an entry zone waits until the price gets there, so “no trade yet” can be correct. Otherwise, look at the Trade and Journal tabs in MT5 for messages such as not enough money, market closed, invalid stops or trading disabled. Also make sure you didn’t log in with the read-only investor password.</li>
</ol>`,
      },
      {
        id: 'still',
        title: 'Still stuck?',
        html: `<p>In Pipkite, open Settings and click <strong>Run health check</strong>, which checks everything at once. If that doesn’t find it, tick <strong>Keep a detailed log for troubleshooting</strong>, wait for the problem to happen again, then <a href="/contact">contact us</a> with that day’s log. It contains the messages Pipkite received, but never passwords, login codes or keys.</p>
<p>After any fix, test on a demo account before you go back to real money.</p>`,
      },
    ],
    faq: [
      { q: "Why is my Telegram copier not copying trades to MT5?", a: "The most common causes are MetaTrader 5 being closed or Algo Trading being off, a channel symbol that doesn’t match your broker’s name, a spread above your limit, or a signal skipped as incomplete. In Pipkite, History shows the reason for every message." },
      { q: "Why was a signal sent to Review instead of traded?", a: "A trade needs a symbol, a direction, an entry price, a stop-loss and a take-profit that can be read without a conflict. “BUY NOW” alone isn’t a setup, so it goes to Review. Two optional settings cover market signals without an entry price and signals without a stop-loss." },
      { q: "Do I need to keep my PC on to copy Telegram signals?", a: "Yes. Pipkite and MetaTrader 5 must both be running: sleep or shutdown stops copying. Keep Windows awake while copying, or run both on a Windows VPS for 24/7 copying." },
      { q: "Does pausing Pipkite close my open trades?", a: "No. Pausing only stops new trades. Open positions and their stop-loss and take-profit stay with your broker." },
    ],
  },

  'copy-telegram-signals-mt5-vps': {
    title: 'Copy Telegram Signals to MT5 24/7 with a Windows VPS',
    description:
      'Want Telegram signals copied to MT5 while your PC is off? How to choose and set up a Windows VPS, why MetaTrader’s built-in VPS isn’t enough, and how to stay safe.',
    h1: 'How to copy Telegram signals to MT5 24/7 with a VPS',
    lead: 'A copier only works while it’s running. If your signals arrive at night or while you’re at work, you need a computer that never sleeps.',
    short:
      'To copy Telegram signals to MT5 while your own PC is off, run MetaTrader 5 and your copier on a Windows VPS, a remote computer that stays on. Install both there, disconnect without signing out, and check it regularly. MetaTrader’s built-in virtual hosting runs Expert Advisors only, so it can’t run a separate Windows app such as Pipkite.',
    sections: [
      {
        id: 'need',
        title: 'Do you need a VPS?',
        html: `<p>Maybe not. If your channel posts during hours when your PC is on, keep it plugged in and tick the option that keeps Windows awake while copying. That costs nothing.</p>
<p>A VPS makes sense if signals arrive at any hour, your power or internet often drops, or you use a laptop that you close and carry around.</p>`,
      },
      {
        id: 'types',
        title: 'Windows VPS or MetaTrader’s built-in VPS?',
        html: `<p>These are different things:</p>
<ul>
<li><strong>MetaTrader’s virtual hosting</strong> copies your charts and Expert Advisors to a server. You don’t get a Windows desktop, so you can’t install another program on it.</li>
<li><strong>A Windows VPS</strong> is a full remote PC with a desktop. You can install MetaTrader 5, a copier and anything else.</li>
</ul>
<p>Pipkite is a Windows app that works with an Expert Advisor inside MT5, so it needs the second kind.</p>`,
      },
      {
        id: 'choose',
        title: 'What to look for',
        html: `<ul>
<li><strong>Windows 10 or 11, 64-bit.</strong> That’s what Pipkite is made for. Many plans come with Windows Server instead, so try it on a short plan before you pay for a year.</li>
<li><strong>At least 4 GB of RAM</strong> for MetaTrader and the copier together.</li>
<li><strong>A location near your broker’s server.</strong> Hover over the connection indicator in MT5 to see your ping. The copier itself adds about 3 ms on our test PC, so the network usually matters more.</li>
<li><strong>Monthly billing</strong>, so you can leave if it isn’t reliable.</li>
</ul>
<p>Some brokers offer a VPS to clients who meet certain conditions. Read those conditions first: trading more just to keep a “free” VPS can cost more than renting one.</p>`,
      },
      {
        id: 'setup',
        title: 'Set it up',
        figure: {
          name: 'metatrader',
          alt: 'Pipkite MetaTrader screen with the terminal list, Start MetaTrader button and pairing status',
          caption: 'Start MetaTrader from Pipkite, then approve the pairing.',
        },
        html: `<ol>
<li>Connect to the VPS with Remote Desktop.</li>
<li>Install MetaTrader 5 from your broker and log in to a <strong>demo account</strong>.</li>
<li><a href="/download">Download Pipkite</a> on the VPS and follow the setup wizard: Telegram, channels, then MetaTrader.</li>
<li>In Settings, turn on starting with Windows. On the MetaTrader screen, tick <strong>Start MetaTrader automatically when Pipkite starts</strong>.</li>
<li><strong>Disconnect; don’t sign out.</strong> Closing the Remote Desktop window leaves your programs running. Signing out of Windows closes them.</li>
<li>Reconnect an hour later and check that both are still connected.</li>
</ol>
<p>Don’t leave copying active for the same account on your home PC as well. Two copies running at once can each open the same trade.</p>`,
      },
      {
        id: 'safety',
        title: 'Keep it safe',
        html: `<ul>
<li>Use a long, unique password for the VPS. It holds your Telegram session and your trading terminal.</li>
<li>Turn on two-step verification in Telegram.</li>
<li>Install Windows updates at the weekend, when most markets are closed, and check everything after the restart. Programs that start with Windows only open once someone signs in.</li>
<li>Set a daily loss limit. An unattended copier needs firmer limits than one you’re watching.</li>
<li>Look at it every day. “Always on” doesn’t mean “never needs checking”.</li>
</ul>
<p>If signals stop arriving, go through <a href="/blog/telegram-signal-copier-not-working">the troubleshooting checklist</a>. New to all this? Start with the <a href="/telegram-to-mt5-copier">step-by-step setup guide</a>.</p>`,
      },
    ],
    faq: [
      { q: "Can I run a Telegram to MT5 copier on MetaTrader’s built-in VPS?", a: "Not Pipkite. MetaTrader’s virtual hosting runs charts and Expert Advisors only, without a Windows desktop, so it can’t run a separate app. Use a Windows VPS instead." },
      { q: "What VPS do I need to copy Telegram signals 24/7?", a: "A Windows 10 or 11 (64-bit) VPS with at least 4 GB of RAM, close to your broker’s server, on monthly billing so you can leave if it isn’t reliable." },
      { q: "Will my trades still copy if I close Remote Desktop?", a: "Yes, if you disconnect instead of signing out. Closing the Remote Desktop window keeps Pipkite and MT5 running; signing out of Windows closes them." },
      { q: "Can I run Pipkite on my PC and a VPS at the same time?", a: "Not for the same account and channels. Two copies running at once can each open the same trade, so keep copying active in one place only." },
    ],
  },
};
