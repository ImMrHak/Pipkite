import { BENCH, DOWNLOADS, VERSION } from '../config';
import type { Dict } from './en';
import { num } from './format';

const L = 'de' as const;
const ms = num(L, BENCH.ownOverheadP50Ms, 1);
const p95 = num(L, BENCH.ownOverheadP95Ms, 1);

export const de: Dict = {
  meta: {
    homeTitle: 'Pipkite: kostenloser Telegram-zu-MT5-Signalkopierer',
    homeDesc:
      'Pipkite ist eine kostenlose Windows-App, die Telegram-Signale in etwa 3 ms nach MetaTrader 5 kopiert. Liest die meisten Signalformate, mit KI-Prüfung und Pause per Klick.',
    downloadTitle: `Pipkite ${VERSION} herunterladen – kostenloser Telegram-MT5-Kopierer`,
    downloadDesc: `Pipkite ${VERSION} für Windows 10/11 herunterladen: ein kostenloser Signalkopierer von Telegram nach MetaTrader 5. Installer oder portables Zip, mit SHA-256-Prüfsummen.`,
    licenseTitle: 'Kostenlosen Pipkite-Lizenzschlüssel holen (ohne Karte, läuft nie ab)',
    licenseDesc:
      'Erstellen Sie in Sekunden einen kostenlosen Pipkite-Lizenzschlüssel. Er läuft nie ab und schaltet die KI-Prüfung, geteilte Formate, eigene Parser und signierte automatische Updates frei.',
    guideTitle: 'Telegram-Signale automatisch nach MT5 kopieren (2026)',
    guideDesc:
      'Schritt-für-Schritt-Anleitung, um Telegram-Tradingsignale automatisch nach MetaTrader 5 zu kopieren: Telegram und MT5 verbinden, das Format jedes Kanals wählen, Risikoregeln festlegen, sicher testen.',
    vpsTitle: 'Pipkite VPS – Windows-VPS für MT5 und Telegram-Kopieren',
    vpsDesc:
      'Ein Windows-VPS von Pipkite, der Telegram-Signale rund um die Uhr in MetaTrader 5 kopiert. Mit Krypto bezahlen, automatisch eingerichtet, verwaltet auf pipkite.com.',
    vpsServersTitle: 'Meine Server – Pipkite VPS',
    vpsServersDesc: 'Melden Sie sich an, um Ihre Pipkite-VPS-Server, ihre Zugangsdaten und ihr Enddatum zu sehen und sie neu zu starten oder zu verlängern.',
    vpsTermsTitle: 'Bedingungen für Pipkite VPS',
    vpsTermsDesc:
      'Die Bedingungen für Kauf und Nutzung eines Pipkite-VPS-Servers: Zahlung mit Krypto, Bereitstellung, Verlängerung, Erstattungen und erlaubte Nutzung.',
    changelogTitle: `Pipkite-Änderungsprotokoll – Neu in ${VERSION}`,
    changelogDesc: `Versionshinweise zu Pipkite, dem kostenlosen Telegram-zu-MT5-Kopierer. Neueste Version ${VERSION}: Pending Orders aus Trade-Ideen auf Englisch und Arabisch und Marktsignale ohne Einstiegspreis.`,
    securityThanksTitle: 'Sicherheitsdank – Menschen, die Pipkite sicherer gemacht haben',
    securityThanksDesc:
      'Die Menschen, die Sicherheitsprobleme in Pipkite, dem kostenlosen Telegram-zu-MT5-Kopierer, gefunden und vertraulich gemeldet haben, und wie Sie selbst eines melden.',
    contactTitle: 'Pipkite-Support kontaktieren',
    contactDesc: 'Kontaktieren Sie den Pipkite-Support für Hilfe bei der Installation, beim Verbinden von Telegram oder MetaTrader 5 oder bei einem Problem.',
    privacyTitle: 'Datenschutz – was Pipkite erfasst und warum',
    privacyDesc:
      'Was Pipkite auf Ihrem PC speichert, was die Lizenz-, KI-Prüfungs- und Parser-Dienste erhalten und was nie erfasst wird. In einfachen Worten.',
    notFoundTitle: 'Seite nicht gefunden | Pipkite',
    notFoundDesc: 'Diese Seite gibt es nicht. Zurück zu Pipkite, dem kostenlosen Telegram-zu-MT5-Signalkopierer.',
    ogAlt: `Pipkite: Telegram-Signale in ${ms} ms nach MetaTrader 5`,
    appDescription:
      'Kostenlose Windows-App, die Tradingsignale aus Telegram-Kanälen und -Gruppen nach MetaTrader 5 kopiert. Sie liest die meisten Signalformate sofort und lernt neue aus einem Beispiel; Signale werden gegen Ihre Risikoregeln geprüft und in etwa 3 ms platziert.',
    featureList: [
      'Kopiert Signale aus Telegram-Kanälen und -Gruppen automatisch nach MetaTrader 5',
      `Etwa ${ms} ms von der Telegram-Nachricht bis zur gesendeten Order (Median, gemessen)`,
      'Eingebaute Signalformate in vielen Sprachen, dazu Formate, die aus einem Beispiel angelernt oder von der KI vorgeschlagen werden',
      'Beratende KI-Prüfung jedes Signals mit dem Urteil Gut, Schlecht oder Unsicher und Begründung',
      'Feste Lots oder Risiko in Prozent, Grenzen für Spread und Slippage, Handelszeiten',
      'Wartet auf Einstiegsbereiche und kann knapp verpasste Trades trotzdem eröffnen',
      'Mehrere Take-Profits, aufgeteilte Ziele',
      'Kopieren mit einem Klick pausieren und fortsetzen',
      'Absturzsicheres Order-Journal mit Abgleich',
      'Live-Übersicht für Gewinn und Latenz',
    ],
  },

  common: {
    skip: 'Zum Inhalt springen',
    home: 'Startseite',
    download: 'Download',
    freeKey: 'Gratis-Schlüssel',
    downloadWindows: 'Für Windows herunterladen',
    getFreeKey: 'Kostenlosen Lizenzschlüssel holen',
    getYourFreeKey: 'Ihren Gratis-Schlüssel holen',
    sourceCode: 'Quellcode auf GitHub',
    copy: 'Kopieren',
    copied: 'Kopiert',
    themeToggle: 'Farbschema wechseln',
    openMenu: 'Menü öffnen',
    language: 'Sprache',
    mainNav: 'Hauptmenü',
    mobileNav: 'Mobil',
    breadcrumb: 'Brotkrumen',
    onThisPage: 'Auf dieser Seite',
    illustration: 'Illustration',
    homeAria: 'Pipkite-Startseite',
  },

  nav: { how: 'So funktioniert’s', guide: 'Einrichtung', vps: 'VPS', faq: 'FAQ', contact: 'Kontakt' },

  footer: {
    tagline: 'Kostenloser Signalkopierer von Telegram nach MetaTrader 5 für Windows. Liest die meisten Signalformate und lernt den Rest.',
    versionLine: (v: string) => `Version ${v} · Windows 10 / 11, 64 Bit`,
    product: 'Produkt',
    help: 'Hilfe',
    features: 'Funktionen',
    performance: 'Leistung',
    changelog: 'Änderungsprotokoll',
    guide: 'Telegram-Signale nach MT5 kopieren',
    vps: 'Pipkite VPS',
    myServers: 'Meine Server',
    faq: 'FAQ',
    privacy: 'Datenschutz',
    security: 'Sicherheitsrichtlinie',
    securityThanks: 'Sicherheitsdank',
    riskTitle: 'Risikohinweis.',
    risk: 'Der Handel mit gehebelten Produkten wie Forex und CFDs birgt ein hohes Verlustrisiko. Pipkite kopiert Signale; es kann weder Ausführungen noch Gewinne garantieren, und die KI-Prüfung ist eine frühe Version, die sich irren kann. Testen Sie zuerst auf einem Demokonto.',
    legal: (year: number) =>
      `© ${year} Pipkite. MetaTrader ist eine Marke der MetaQuotes Ltd. Telegram ist eine Marke der Telegram FZ-LLC. Pipkite ist mit keiner von beiden verbunden.`,
  },

  hero: {
    badgeNew: 'Neu',
    badge: (v: string) => `Version ${v} ist da. Kostenlos für Windows`,
    title: 'Pipkite kopiert Telegram-Signale nach MetaTrader 5 in',
    unit: 'ms',
    lead: 'Pipkite liest die Kanäle Ihrer Wahl, versteht jedes Signal, prüft es gegen Ihre Regeln und platziert die Order in MT5, bevor Sie Ihr Handy entsperrt haben.',
    leadStrong: '100 % kostenlos.',
    checks: ['Für immer kostenlos, ohne Karte', 'Liest die meisten Signalformate', 'Keine Administratorrechte nötig', 'Windows 10 / 11'],
    shotAlt: 'Die Pipkite-Übersicht: Verbindungen, Konto und Gewinn, Live-Feed und Latenz',
    cardNow: 'jetzt',
    aiReview: 'KI-Prüfung',
    good: 'Gut',
    rr: 'TP1-Chance 68 %',
    orderSent: 'Order an MT5 gesendet',
    downloadsCount: '{n} Downloads',
  },

  how: {
    eyebrow: 'So funktioniert’s',
    title: 'Von der Nachricht zur Order, ohne einen Finger zu rühren',
    lead: 'Keine Preise abtippen, keine verpassten Einstiege im Schlaf. Das passiert, wenn ein Signal ankommt.',
    step1: '1 · Nachricht kommt an',
    step2: '2 · Verstanden und geprüft',
    step3: '3 · Order in MetaTrader 5',
    fields: { symbol: 'Symbol', side: 'Richtung', entry: 'Einstieg', entryNote: 'auf Bereich warten', sl: 'Stop-Loss', tps: 'Take-Profits' },
    aiGood: 'KI: Gut',
    checksOk: 'Spread OK · Risiko OK',
    volume: 'Volumen',
    sent: 'Gesendet',
    illustration: 'Illustration. Positionsgröße, Ziele und Einstieg folgen Ihren eigenen Regeln.',
    setupTitle: 'Einmal einrichten, mit einem Assistenten',
    steps: [
      { title: 'Telegram verbinden', text: 'Melden Sie sich mit Ihrem eigenen Telegram-Konto an und haken Sie die Kanäle oder Gruppen an, die kopiert werden sollen. Anmeldecodes werden nie gespeichert.' },
      { title: 'MetaTrader 5 verbinden', text: 'Klicken Sie auf „MetaTrader starten“. Pipkite installiert seinen Expert Advisor, öffnet Ihr Terminal und koppelt sich damit.' },
      { title: 'Die Signale jedes Kanals prüfen', text: 'Pipkite probiert jedes Format an den neuesten Nachrichten des Kanals und zeigt die Signale so, wie es sie liest. Stimmen sie, klicken Sie auf Kopieren starten. Wenn nicht, wählen Sie ein anderes Format oder lernen Sie Pipkite mit einem Signal an.' },
      { title: 'Ihre Regeln festlegen', text: 'Lotgröße oder Risiko in %, maximaler Spread, Handelszeiten, Einstiegsbereiche. Das Kopieren läuft, sobald MT5 gekoppelt ist; pausieren oder fortsetzen mit einem Klick.' },
    ],
  },

  features: {
    eyebrow: 'Funktionen',
    title: 'Alles, was ein ernsthafter Kopierer braucht',
    lead: 'Natives C++ unter Windows. Keine Browser-Erweiterung, kein Cloud-Umweg zwischen Ihnen und Ihrem Broker, keine Monatsrechnung.',
    parserTitle: 'Versteht unordentliche Signale',
    parserText:
      'Emojis, Markdown, arabisch-indische oder hochgestellte Ziffern, seltsame Striche, mehrere Take-Profits, viele Sprachen. Pipkite ordnet jeden Wert dem Originaltext zu und rät nie bei Kommentaren, Bearbeitungen oder „TP1 hit“.',
    legend: { symbol: 'Symbol', side: 'Richtung', label: 'Bezeichnung', ignored: 'ignoriert' },
    entry: 'Einstieg',
    valid: 'Gültig',
    rangeTitle: 'Wartet auf Ihren Einstieg',
    rangeText: 'Bei „buy 4299–4295“ wartet es, bis der Kurs im Bereich ist, und reagiert auf jeden Kurs. Erzwungener Einstieg fängt Trades, die knapp daran vorbeilaufen.',
    filled: 'ausgeführt',
    small: [
      { title: 'Ausführung zu Ihren Bedingungen', text: 'Feste Lots oder Risiko in Prozent (immer abgerundet), Grenzen für Spread und Slippage, Handelszeiten, Kontolimits, aufgeteilte Take-Profits.' },
      { title: 'Absturzsicher gebaut', text: 'Jede Order wird auf die Festplatte geschrieben, bevor sie rausgeht. Nach einem Absturz oder Stromausfall werden unklare Orders abgeglichen, nie blind erneut gesendet.' },
      { title: 'Pausieren und fortsetzen per Klick', text: 'Das Kopieren läuft, sobald MT5 gekoppelt ist. Ein Klick stoppt neue Trades sofort und setzt sie genauso schnell fort. Pausieren schließt nie offene Trades.' },
      { title: 'Lernt neue Formate', text: 'Kein Format passt zu einem Kanal? Markieren Sie die Teile eines Signals oder lassen Sie die KI ein Format vorschlagen und prüfen Sie es an neuen Nachrichten. Oder bitten Sie unser Team um einen eigenen Parser.' },
    ],
    dashTitle: 'Eine Live-Übersicht, die die Wahrheit sagt',
    dashText:
      'Kontostand, Equity, schwebender und realisierter G/V nach Gebühren, ein Live-Feed der kopierten Signale und Latenz-Perzentile, gemessen auf Ihrem eigenen PC. Die Daten des Brokers sind maßgeblich.',
    equity: 'Equity',
    floating: 'Schwebender G/V',
    latency: 'Latenz p95',
  },

  speed: {
    eyebrow: 'Geschwindigkeit',
    title: 'Gemessen, nicht versprochen.',
    leadHtml: `Beim Copy-Trading sind Millisekunden Geld. Der gesamte Weg von der Telegram-Nachricht bis zur Order, die zu Ihrem Broker geht, läuft bei Pipkite in nativem Code mit einem einzigen dauerhaften Schreibvorgang und dauert etwa <strong>${ms} ms</strong>.`,
    proof: 'Sie müssen uns nicht beim Wort nehmen: Die Übersicht zeigt live Latenz-Perzentile, gemessen auf Ihrem eigenen PC.',
    stats: [
      { label: 'Telegram → an MT5 gesendet', note: `Pipkites eigene Zeit, Median (p95 ${p95} ms)` },
      { label: 'Um ein Signal zu lesen', note: `mediane Lesezeit, p95 ${num(L, BENCH.parseP95Us, 1)} µs` },
      { label: 'Signale pro Sekunde', note: 'Parser-Durchsatz offline' },
      { label: 'Festplattenzugriffe pro Order', note: `vorher ${BENCH.flushesBefore}, weiterhin absturzsicher` },
    ],
    chartTitle: 'Telegram-Nachricht → Order an MT5 gesendet',
    chartSub: 'Median, Millisekunden. Kürzer ist besser.',
    fastest: 'Schnellster Test',
    rowUs: 'Pipkite 1.0',
    rowBefore: 'Vor der Optimierung',
    improvementStrong: '3,6× schneller als unsere erste Version.',
    improvement: 'Ein Festplattenzugriff pro Order statt vier, kritische Schreibvorgänge haben Vorrang, und Einstiegsbereiche reagieren auf jeden Kurs statt auf einen 100-ms-Takt.',
    reference: `Referenzrechner: ${BENCH.machine}, Release-Build, dauerhaftes Journal an. Telegram-Zustellung, Ihr Broker und Ihr Netzwerk brauchen zusätzlich ihre eigene Zeit.`,
  },

  ai: {
    exampleLabel: 'Beispiel einer KI-Prüfung',
    reasons: ['Etwa 68 % Chance, TP1 vor dem Stop-Loss zu erreichen', 'Der Trend stimmt mit diesem BUY überein (H4, H1 und M15 steigend)', 'Stop-Loss und Ziele auf der richtigen Seite, in der richtigen Reihenfolge'],
    good: 'Gut',
    eyebrow: 'KI inklusive',
    title: 'Eine zweite Meinung zu jedem einzelnen Signal, kostenlos',
    lead: 'Pipkites KI-Backend läuft bereits. Nichts einzurichten und kein API-Schlüssel zu kaufen: Fügen Sie Ihren kostenlosen Lizenzschlüssel hinzu, und jedes Signal bekommt eine zweite Meinung.',
    points: [
      { title: 'Klare Urteile mit Begründung', text: 'Die geschätzte Chance, dass der Kurs TP1 vor dem Stop-Loss erreicht: Gut ab 60 %, Schlecht bei 40 % oder weniger, mit den Gründen dafür.' },
      { title: 'Rat, keine Orders', text: 'Das Urteil erscheint neben jedem Signal im Live-Feed und hilft Ihnen, einen Anbieter einzuschätzen. Ein- und ausschalten unter Ausführungsregeln.' },
      { title: 'Nur das Signal und Marktpreise', text: 'Symbol, Richtung, Einstieg, SL und TPs sowie aktuelle Kerzen dieses Symbols. Nie Ihr Konto, Ihr Kontostand, Ihre Broker-Anmeldung, Chats oder Nachrichtentext. Signale werden aufbewahrt, damit die KI lernt.' },
    ],
    warnStrong: 'Noch am Anfang: Die KI kann sich irren.',
    warn: 'Sie schätzt aus den Abständen des Signals und dem Markt, kann sich also irren, und ihre Bewertung ist eine Chance, kein Gewinnversprechen. Wir verbessern sie mit jeder Version; sehen Sie sie als zweite Meinung, nie als Garantie.',
  },

  screens: {
    eyebrow: 'Ein Blick hinein',
    title: 'Klar, ruhig und leicht zu lesen',
    lead: 'Dunkles und helles Design (wechseln Sie das Design dieser Seite, um beide zu sehen), ein Tooltip auf jeder Schaltfläche und ein vollständiges eingebautes Benutzerhandbuch.',
    tablist: 'App-Bildschirme',
    screenAlt: (label: string, text: string) => `Pipkite-Bildschirm ${label}. ${text}`,
    items: {
      dashboard: { label: 'Übersicht', text: 'Verbindungen, Konto und Gewinn, der Live-Feed und die Latenz, alles auf einem Bildschirm.' },
      history: { label: 'Verlauf', text: 'Jede Nachricht, wie sie gelesen wurde und was passiert ist, mit Begründung. Export als CSV oder JSON.' },
      metatrader: { label: 'MetaTrader', text: 'MT5 mit dem EA starten, die Kopplung bestätigen und das Symbol jedes Kanals wählen.' },
      'execution-policy': { label: 'Ausführungsregeln', text: 'Positionsgröße, Take-Profits, Timing und Limits. Jede Option hat ein „?“, das sie erklärt.' },
      'signal-rules': { label: 'Signalregeln', text: 'Was Pipkite in jedem Kanal liest, und Kopieren starten mit einem Klick. Wählen Sie ein anderes Format oder lernen Sie eines an, wenn es nicht stimmt.' },
    },
    note: 'Die Bilder zeigen die englische Oberfläche; die App gibt es auch auf Deutsch, Französisch, Spanisch und Russisch.',
  },

  free: {
    eyebrow: 'Preis',
    title: 'Kostenlos. Keine Testversion, kein Freemium.',
    lead: 'Kein Abo, keine Karte, keine „Pro“-Stufe, die das Beste versteckt. Herunterladen, Gratis-Schlüssel holen, alles nutzen.',
    price: '0 $',
    forever: 'für immer',
    included: [
      'Die vollständige Desktop-App, ohne Funktionsgrenzen',
      'Unbegrenzt viele Telegram-Kanäle und Signale',
      'Formate für alle Ihre Kanäle',
      'KI-Prüfung bei jedem Signal',
      'Signierte automatische Updates',
      'Live-Übersicht für Gewinn und Latenz',
    ],
    privacyEyebrow: 'Datenschutz und Sicherheit',
    privacyTitle: 'Kostenlos heißt nicht, dass Sie das Produkt sind',
    privacy: [
      { title: 'Ihre Daten bleiben auf Ihrem PC', text: 'Verlauf, Einstellungen und Journale liegen in einer lokalen Datenbank. Geheimnisse werden mit Windows DPAPI verschlüsselt.' },
      { title: 'Niemals Broker-Passwörter', text: 'Ihre Broker-Anmeldung bleibt in MetaTrader. Pipkite fragt nie danach.' },
      { title: 'Signierte Module und Updates', text: 'Jedes Parser-Modul und jede Version ist mit ECDSA signiert und wird vor dem Laden geprüft.' },
    ],
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Fragen und Antworten',
    leadHtml:
      'Neu beim Kopieren von Signalen? Lesen Sie die <a href="/telegram-to-mt5-copier">Schritt-für-Schritt-Anleitung</a>. Die App enthält außerdem ein vollständiges Benutzerhandbuch mit Bildern jedes Bildschirms.',
    items: [
      {
        q: 'Was ist Pipkite?',
        a: `Pipkite ist eine kostenlose Windows-App, die Tradingsignale aus Telegram-Kanälen und -Gruppen nach MetaTrader 5 kopiert. Sie liest jede neue Nachricht, findet Symbol, Richtung, Einstieg, Stop-Loss und Take-Profits, prüft sie gegen Ihre Risikoregeln und platziert die Order in etwa ${ms} ms in Ihrem eigenen MT5-Terminal. Eine optionale KI-Prüfung gibt eine zweite Meinung zu jedem Signal.`,
      },
      {
        q: 'Ist Pipkite wirklich kostenlos?',
        a: 'Ja. Die App, die Formate, die KI-Prüfung und die Updates sind kostenlos, ohne Abo, Testzeitraum oder Karte. Auch der Lizenzschlüssel ist kostenlos; er weist Ihre Installation gegenüber den Online-Diensten aus (KI, geteilte Formate, eigene Parser, Updates).',
      },
      {
        q: 'Wie kopiere ich Telegram-Signale automatisch nach MT5?',
        a: 'Installieren Sie Pipkite, melden Sie sich mit Ihrem eigenen Telegram-Konto an und haken Sie die Kanäle an, klicken Sie auf „MetaTrader starten“, um den Pipkite-Expert-Advisor anzuhängen, bestätigen Sie die Kopplung und legen Sie Lotgröße oder Risiko in Prozent fest. Jeder Kanal zeigt seine neuesten Signale so, wie Pipkite sie liest: Stimmen sie, klicken Sie auf Kopieren starten. Ab dann werden neue Signale von selbst in MT5 platziert. Das Kopieren pausieren oder fortsetzen Sie mit einem Klick.',
      },
      {
        q: 'Wie schnell ist es wirklich?',
        a: `Pipkites eigener Teil, von der Übergabe der Nachricht durch Telegram bis zur an MT5 gesendeten Order, dauert auf dem Referenz-PC etwa ${ms} ms (Median). Die Zustellung durch Telegram, Ihr Broker und Ihre Internetverbindung brauchen zusätzlich ihre eigene Zeit. Die Übersicht zeigt die auf Ihrem Rechner gemessene Latenz.`,
      },
      {
        q: 'Funktioniert es mit meinem Broker?',
        a: 'Pipkite platziert Orders über einen Expert Advisor in Ihrem eigenen MetaTrader-5-Desktopterminal unter Windows, funktioniert also mit Brokern, bei denen Sie in MT5 handeln können. Ihre Broker-Anmeldung bleibt in MetaTrader. Ordnen Sie jedem Kanalsymbol (zum Beispiel GOLD) den Namen Ihres Brokers dafür zu (zum Beispiel XAUUSD).',
      },
      { q: 'Funktioniert es mit MetaTrader 4?', a: 'Nein. Pipkite unterstützt nur MetaTrader 5.' },
      {
        q: 'Kann es aus privaten Kanälen und Gruppen kopieren?',
        a: 'Ja. Pipkite meldet sich als Sie bei Telegram an und kann daher jeden Kanal und jede Gruppe lesen, in der Ihr Konto Mitglied ist, auch private. Nur Nachrichten, die nach Ihrer Anmeldung ankommen, werden kopiert; alter Verlauf wird nie zu Orders.',
      },
      {
        q: 'Kann ich es ohne Geldrisiko ausprobieren?',
        a: 'Ja. Verbinden Sie zuerst ein MT5-Demokonto: Das Kopieren funktioniert genauso, ohne dass etwas auf dem Spiel steht. Der Einrichtungsassistent hat außerdem einen Schritt, der zeigt, was Pipkite aus einer eingefügten Nachricht liest, ohne etwas zu senden. Das Kopieren ist live, sobald MT5 gekoppelt ist, und Pause stoppt neue Trades sofort.',
      },
      {
        q: 'Muss ich einen Parser einrichten oder schreiben?',
        a: 'Nein. Pipkite enthält Formate, die die meisten Signal-Layouts lesen (mehrere Sprachen, Emojis, Einstiegsbereiche, mehrere TPs). Wenn Sie einen Kanal anhaken, probiert Pipkite jedes Format an seinen neuen Nachrichten, auch Formate, die andere Pipkite-Nutzer für denselben Kanal erstellt haben, und zeigt die Signale so, wie das beste sie liest. Liest keines sie richtig, markieren Sie die Teile eines Signals, um Pipkite anzulernen, oder lassen Sie die KI ein Format vorschlagen, und prüfen Sie es dann an den neuen Nachrichten. Sie können auch einen eigenen Parser beim Pipkite-Team anfragen. Ein Kanal wird erst kopiert, wenn Sie seine ersten Signale geprüft und auf Kopieren starten geklickt haben.',
      },
      {
        q: 'Liegt die KI-Prüfung immer richtig?',
        a: 'Nein. Sie schätzt die Chance, dass der Kurs TP1 vor dem Stop-Loss erreicht: zuerst aus den eigenen Abständen des Signals (ein TP1, der halb so weit entfernt ist wie der Stop, wird etwa zweimal von dreimal zuerst erreicht), dann ein wenig aus dem Trend auf H4, H1 und M15; liegen TP1 und Stop im Vergleich zu den Kursschwankungen einer Minute eng beieinander, rückt sie näher an 50 %. Gut heißt 60 % oder mehr, Schlecht 40 % oder weniger. Es ist eine Schätzung, kein Gewinnversprechen, als Rat neben jedem Signal angezeigt, und wir verbessern sie laufend.',
      },
      {
        q: 'Sieht die KI mein Konto?',
        a: 'Nein. Gesendet werden nur die Signalfelder (Symbol, Richtung, Ordertyp, Einstieg, Stop-Loss und Take-Profits) sowie aktuelle öffentliche Kerzen dieses Symbols (M1 bis H4), damit die Prüfung den Markt lesen kann. Nie Ihre Kontonummer, Ihr Kontostand, Ihre Broker-Anmeldung, Chats oder Nachrichtentext. Das Signal und sein Urteil werden mit Ihrem Lizenzschlüssel aufbewahrt, damit die KI lernt.',
      },
      {
        q: 'Welche Sprachen werden unterstützt?',
        a: 'Diese Website gibt es auf Englisch, Französisch, Spanisch, Deutsch, Russisch und Arabisch. Die Pipkite-App gibt es auf Englisch, Französisch, Spanisch, Deutsch und Russisch; sie folgt Ihrer Windows-Sprache, und Sie können sie unter Einstellungen > Sprache ändern. Signale können in vielen Sprachen sein: Das Format Universal liest Englisch, Französisch, Deutsch, Italienisch, Spanisch, Portugiesisch, Arabisch, Persisch und Russisch, ein anderes liest Türkisch und Indonesisch, und Sie können Pipkite jede weitere anlernen.',
      },
      {
        q: 'Muss mein PC eingeschaltet bleiben?',
        a: 'Ja. Pipkite und MetaTrader laufen auf Ihrem Windows-PC, daher pausieren Energiesparmodus, Herunterfahren oder ein geschlossenes MT5-Terminal das Kopieren. Pipkite kann Windows während des Kopierens wach halten; für Kopieren rund um die Uhr nutzen Sie einen Windows-VPS.',
        link: { path: '/vps', text: 'Einen Windows-VPS von Pipkite holen' },
      },
      {
        q: 'Windows zeigt eine SmartScreen-Warnung. Ist das normal?',
        a: 'Diese Version ist noch nicht mit einem kostenpflichtigen Code-Signing-Zertifikat signiert, daher kann Windows warnen. Wählen Sie „Weitere Informationen → Trotzdem ausführen“. Sie können die Datei mit der SHA-256-Prüfsumme auf der Download-Seite prüfen.',
      },
    ],
  },

  contact: {
    lead: 'Schreiben Sie uns, und wir antworten per E-Mail.',
    troubleshooting: 'Hilfe bei Problemen',
    name: 'Name',
    optional: '(optional)',
    email: 'E-Mail-Adresse',
    category: 'Art des Problems',
    select: 'Kategorie wählen',
    categories: {
      INSTALLATION: 'Installation', LICENSE: 'Lizenzschlüssel', CONNECTION: 'Telegram oder MetaTrader',
      TECHNICAL: 'Technisches Problem', OTHER: 'Sonstiges',
    },
    message: 'Beschreiben Sie das Problem',
    submit: 'Supportanfrage senden',
    useEmail: 'Nutzen Sie die E-Mail-Adresse auf dieser Seite, um uns zu kontaktieren.',
    received: 'Anfrage erhalten',
    receivedNote: 'Bewahren Sie diese Nummer auf. Unser Support kann an die angegebene E-Mail-Adresse antworten.',
    reference: 'Referenznummer',
    sendAnother: 'Weitere Anfrage senden',
    status: {
      sending: 'Ihre Anfrage wird gesendet…',
      failed: 'Wir konnten Ihre Anfrage nicht bestätigen. Senden Sie sie bitte erneut.',
      limited: 'Es wurden zu viele Supportanfragen gesendet. Bitte versuchen Sie es später erneut.',
      invalid: 'Prüfen Sie die Felder und versuchen Sie es erneut.',
      verification: 'Die Überprüfung wurde nicht abgeschlossen. Versuchen Sie es erneut.',
    },
  },

  ideas: {
    title: 'Gestalten Sie Pipkite mit',
    lead: 'Fehlt Ihnen eine Funktion, oder haben Sie eine Idee, wie Pipkite besser wird? Schlagen Sie sie auf GitHub vor. Wir lesen jede Anfrage und bauen die besten in die nächsten Versionen ein.',
    suggest: 'Idee vorschlagen',
  },
  cta: {
    title: 'Keine Einstiege mehr verpassen. Kopieren in Millisekunden.',
    lead: 'Kostenloser Download, kostenloser Schlüssel und ein Einrichtungsassistent.',
  },

  donate: {
    title: 'Pipkite unterstützen',
    nav: 'Spenden',
    lead: 'Helfen Sie uns, Pipkite kostenlos zu halten, es zu verbessern und das Nächste zu bauen.',
    optional: ['100 % freiwillig', 'Jeder Beitrag hilft'],
    coins: {
      btc: { name: 'Bitcoin', network: 'Bitcoin-Mainnet' },
      sol: { name: 'Solana', network: 'Solana-Mainnet' },
      eth: { name: 'Ethereum', network: 'Ethereum-Mainnet' },
    },
    send: 'Senden Sie die angegebene Coin über das passende Netzwerk. Prüfen Sie die vollständige Adresse in Ihrer Wallet, bevor Sie bestätigen.',
    address: 'Empfangsadresse',
    copy: 'Adresse kopieren',
    copyFailed: 'Zwischenablage nicht verfügbar. Markieren und kopieren Sie die Adresse oben.',
    openWallet: 'In der Wallet öffnen',
    qr: (coin: string) => `QR-Code für Pipkites ${coin}-Adresse`,
    scan: 'QR-Code zeigen',
    public: 'Überweisungen werden in einer öffentlichen Blockchain gespeichert.',
    comingSoon: 'Wallet-Adresse folgt bald',
    notYet: 'Noch nicht verfügbar',
    banner: {
      before: 'Jede Unterstützung macht einen ',
      accent: 'Unterschied',
      after: '',
      text: 'Ihre Unterstützung hilft, den Dienst zu betreiben und künftige Verbesserungen zu finanzieren.',
      button: 'Pipkite unterstützen',
      note: ['Freiwillige Spende', 'Danke, dass Sie unabhängige Software unterstützen'],
    },
  },

  download: {
    breadcrumb: 'Download',
    h1: 'Den kostenlosen Telegram-zu-MT5-Kopierer herunterladen',
    sub: (v: string) => `Pipkite ${v} für Windows 10 und 11. Veröffentlicht am`,
    whatsNew: 'Was ist neu',
    installer: { title: 'Installer', badge: 'Empfohlen', text: 'Installiert nur für Sie, ohne Administratorrechte. Legt eine Startmenü-Verknüpfung und das Benutzerhandbuch an.' },
    portable: { title: 'Portables Zip', text: 'Entpacken Sie es an einen beliebigen beschreibbaren Ort und starten Sie Pipkite.Launcher.exe. Nichts wird installiert.' },
    sha: 'SHA-256',
    checkHint: 'Einen Download in PowerShell prüfen:',
    stepsTitle: 'In drei Schritten startklar',
    steps: [
      { title: 'Installer ausführen', text: `Öffnen Sie ${DOWNLOADS.installer.name}. Erscheint SmartScreen, wählen Sie „Weitere Informationen → Trotzdem ausführen“.` },
      { title: 'Gratis-Schlüssel eingeben', text: 'Der Willkommensassistent fragt nach Ihrem Lizenzschlüssel. Fügen Sie ihn ein und klicken Sie auf „Prüfen und speichern“.' },
      { title: 'Dem Assistenten folgen', text: 'Telegram verbinden, MetaTrader starten, Kanäle und ihre Formate wählen und ein Beispielsignal testen.' },
    ],
    noKey: 'Noch keinen Schlüssel? Holen Sie sich einen kostenlos',
    reqTitle: 'Systemanforderungen',
    req: [
      'Windows 11 oder Windows 10 22H2, 64 Bit',
      '2+ CPU-Kerne, 4 GB RAM, SSD empfohlen',
      'MetaTrader 5, bei Ihrem Broker angemeldet',
      'Ein Telegram-Konto',
      '.NET Framework 4.8 (in Windows 10/11 enthalten)',
    ],
    reqNote: 'Energiesparmodus, Herunterfahren oder ein geschlossenes MT5-Terminal pausieren das Kopieren. Für Kopieren rund um die Uhr nutzen Sie einen Windows-VPS. Die App gibt es auf Deutsch, Englisch, Französisch, Spanisch und Russisch.',
    vpsLink: 'Einen Windows-VPS von Pipkite holen',
  },

  license: {
    breadcrumb: 'Kostenloser Lizenzschlüssel',
    h1: 'Ihr Schlüssel, kostenlos und ohne Ablaufdatum',
    lead: 'Keine Zahlung und keine Karte. Der Schlüssel verbindet Ihre Installation mit den Online-Diensten von Pipkite:',
    unlocks: ['KI-Prüfung bei jedem Signal', 'Von anderen Nutzern geteilte Formate und KI-Hilfe bei Formaten', 'Eigene Parser und signierte automatische Updates'],
    skipHtml: 'Die App startet ohne Schlüssel und liest Signale mit ihren eingebauten Formaten, aber KI-Prüfung, geteilte Formate, eigene Parser und Updates brauchen einen. Fügen Sie ihn im Willkommensassistenten hinzu oder später unter <strong>Einstellungen → KI und Lizenz</strong>.',
    name: 'Ihr Name',
    namePh: 'Erika Trader',
    email: 'E-Mail',
    nameOpt: '(optional)',
    emailPh: 'sie@beispiel.de',
    submit: 'Gratis-Schlüssel per E-Mail senden',
    generating: 'Wird gesendet…',
    detailsUse: 'Wir verwenden Ihre E-Mail nur, um Ihnen den Schlüssel zu senden und, wenn Sie das Kästchen anhaken, Neuigkeiten zu neuen Versionen.',
    privacy: 'Datenschutz',
    ready: 'Schauen Sie in Ihr Postfach',
    updates: 'Mich per E-Mail informieren, wenn eine neue Pipkite-Version erscheint',
    updatesHint: 'Höchstens ein paar E-Mails im Jahr. Abmelden mit einem Klick.',
    emailSentHtml: 'Wir haben Ihren kostenlosen Lizenzschlüssel an <strong></strong> gesendet. Ist er nach ein paar Minuten nicht da, sehen Sie im Spam-Ordner nach.',
    done: 'Fertig',
    afterHtml: [
      'Öffnen Sie die E-Mail von Pipkite und kopieren Sie Ihren Schlüssel.',
      'Öffnen Sie Pipkite (oder <a href="/download">laden Sie es herunter</a>).',
      'Fügen Sie den Schlüssel im Willkommensassistenten ein oder unter Einstellungen → KI und Lizenz.',
      'Klicken Sie auf <strong>Prüfen und speichern</strong>. Der Status wird grün.',
    ],
    errors: {
      name: 'Bitte geben Sie Ihren Namen ein.',
      email: 'Bitte geben Sie eine gültige E-Mail-Adresse ein. Dorthin senden wir Ihren Schlüssel.',
      bad: 'Bitte prüfen Sie Ihre Angaben und versuchen Sie es erneut.',
      rate: 'Zu viele Anfragen. Bitte warten Sie eine Minute und versuchen Sie es erneut.',
      server: 'Der Lizenzdienst hat Probleme. Bitte versuchen Sie es gleich noch einmal.',
      mail: 'Wir konnten die E-Mail nicht senden. Prüfen Sie die Adresse und versuchen Sie es erneut.',
      unexpected: 'Der Lizenzdienst hat eine unerwartete Antwort gegeben.',
      network: 'Der Lizenzdienst ist nicht erreichbar. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.',
    },
  },

  guide: {
    breadcrumb: 'Anleitung Telegram nach MT5',
    h1: 'Telegram-Signale automatisch nach MetaTrader 5 kopieren',
    lead: 'Eine vollständige, praktische Anleitung: von einem Signal in einem Telegram-Kanal bis zur Order in Ihrem MT5-Terminal, ohne Preise von Hand abzutippen.',
    updated: 'Aktualisiert',
    by: 'Vom Pipkite-Team',
    readTime: '7 Min. Lesezeit',
    shortTitle: 'Kurze Antwort',
    short: `Um Telegram-Signale automatisch nach MT5 zu kopieren, installieren Sie einen Telegram-zu-MT5-Kopierer wie Pipkite, melden sich mit Ihrem Telegram-Konto an, wählen die zu kopierenden Kanäle, hängen den Expert Advisor des Kopierers an Ihr MetaTrader-5-Terminal, wählen das Signalformat jedes Kanals und legen Lotgröße oder Risiko in Prozent fest. Jedes neue Signal wird dann von selbst gelesen und als Order platziert, in etwa ${ms} ms. Ein Klick pausiert das Kopieren oder setzt es fort.`,
    figures: {
      metatrader: { alt: 'Pipkite-Bildschirm MetaTrader mit der Terminalliste, der Schaltfläche MetaTrader starten und dem Kopplungsstatus', caption: 'Der MetaTrader-Bildschirm: Terminal starten, Kopplung bestätigen, Symbole zuordnen.' },
      'signal-rules': { alt: 'Pipkite-Bildschirm Signalregeln mit den Kanälen und den neuesten Signalen des gewählten Kanals, so wie Pipkite sie liest', caption: 'Signalregeln: was Pipkite in jedem Kanal liest.' },
      'execution-policy': { alt: 'Pipkite-Bildschirm Ausführungsregeln mit Positionsgröße, Take-Profit und Zeiteinstellungen', caption: 'Ausführungsregeln: wie groß, welche Ziele und wann nicht gehandelt wird.' },
    },
    sections: [
      {
        id: 'what-is',
        title: 'Was ist ein Telegram-zu-MT5-Kopierer?',
        html: `<p>Ein Telegram-zu-MT5-Kopierer ist Software, die Telegram-Kanäle oder -Gruppen auf Tradingsignale beobachtet und jedes davon in eine Order in MetaTrader 5 umsetzt. Ein Signal wie „GOLD BUY 4299–4295, SL 4282, TP 4307“ wird gelesen, Symbol, Richtung, Einstieg, Stop-Loss und Take-Profits werden herausgezogen, Ihre eigenen Regeln bestimmen die Größe, und die Order geht über MT5 an Ihren Broker.</p>
<p>Von Hand kopieren ist langsam und fehleranfällig: Bis Sie Ihr Handy entsperrt, die Nachricht gelesen und die Order getippt haben, hat sich der Kurs oft schon bewegt. Ein Kopierer beseitigt diese Verzögerung und die Tippfehler und arbeitet weiter, während Sie schlafen.</p>
<p>Pipkite ist ein kostenloser Telegram-zu-MT5-Kopierer für Windows 10 und 11. Diese Anleitung richtet ihn von Anfang bis Ende ein.</p>`,
      },
      {
        id: 'need',
        title: 'Was Sie brauchen',
        html: `<ul>
<li>Einen PC mit Windows 10 (22H2) oder Windows 11, 64 Bit, mit 4 GB RAM. Für Kopieren rund um die Uhr eignet sich ein <a href="/vps">Windows-VPS</a>.</li>
<li>MetaTrader 5 (Desktop), bei Ihrem Broker angemeldet. Für den ersten Lauf ist ein Demokonto am besten.</li>
<li>Ihr Telegram-Konto und die Mitgliedschaft in den Kanälen oder Gruppen, die Sie kopieren möchten.</li>
<li>Eine kostenlose Telegram-API-ID und den Hash von <code>my.telegram.org</code> (dauert eine Minute).</li>
<li>Pipkite und einen <a href="/license">kostenlosen Lizenzschlüssel</a> für KI-Prüfung, geteilte Formate, eigene Parser und Updates.</li>
</ul>`,
      },
      {
        id: 'step-1',
        title: 'Schritt 1: Pipkite installieren',
        html: `<p><a href="/download">Laden Sie den Installer herunter</a> und starten Sie ihn. Er installiert nur für Ihren Windows-Benutzer, ohne Administratorrechte. Erscheint Windows SmartScreen, wählen Sie <strong>Weitere Informationen → Trotzdem ausführen</strong>; Sie können die Datei mit der SHA-256-Prüfsumme auf der Download-Seite prüfen. Beim ersten Start führt Sie ein kurzer Assistent durch jeden Schritt unten, mit einer Live-Statuszeile für jeden. Die App folgt Ihrer Windows-Sprache (Deutsch, Englisch, Französisch, Spanisch oder Russisch).</p>`,
      },
      {
        id: 'step-2',
        title: 'Schritt 2: Telegram verbinden',
        html: `<ol>
<li>Öffnen Sie <code>my.telegram.org</code>, dann <strong>API development tools</strong>, und kopieren Sie API-ID und API-Hash.</li>
<li>Fügen Sie beide in Pipkite ein und klicken Sie auf <strong>Zugangsdaten speichern</strong>. Sie werden auf Ihrem PC mit Windows DPAPI verschlüsselt und nie protokolliert.</li>
<li>Geben Sie Ihre Telefonnummer ein, klicken Sie auf <strong>Code senden</strong> und tippen Sie den Code ein, den Telegram Ihnen schickt (und Ihr Passwort für die zweistufige Bestätigung, falls Sie eines nutzen).</li>
<li>Haken Sie die Kanäle und Gruppen an, die kopiert werden sollen; jeder wird beim Anhaken hinzugefügt. Private Kanäle funktionieren auch, solange Ihr Konto Mitglied ist.</li>
</ol>
<p>Nur Nachrichten, die nach Ihrer Anmeldung ankommen, werden kopiert. Alter Verlauf wird nie zu Orders.</p>`,
      },
      {
        id: 'step-3',
        title: 'Schritt 3: MetaTrader 5 verbinden',
        figure: 'metatrader',
        html: `<ol>
<li>Wählen Sie auf dem Bildschirm <strong>MetaTrader</strong> Ihr Terminal und klicken Sie auf <strong>MetaTrader starten</strong>. Pipkite installiert seinen Expert Advisor, öffnet MT5 damit auf einem Chart und aktiviert die nötigen Einstellungen. Es fragt vorher.</li>
<li>Melden Sie sich wie gewohnt in MetaTrader bei Ihrem Broker an. Pipkite fragt nie nach Ihrem Broker-Passwort.</li>
<li>Klicken Sie zurück in Pipkite auf <strong>Kopplung bestätigen</strong> und geben Sie zur Bestätigung Ihre Kontonummer ein. Koppeln Sie zuerst ein <strong>Demokonto</strong>: Sobald ein Konto gekoppelt ist, ist das Kopieren live.</li>
<li>Ordnen Sie das Symbol jedes Kanals dem Namen Ihres Brokers dafür zu, zum Beispiel „GOLD“ eines Kanals zu „XAUUSD“ Ihres Brokers.</li>
</ol>`,
      },
      {
        id: 'step-4',
        title: 'Schritt 4: Das Format jedes Kanals wählen',
        figure: 'signal-rules',
        html: `<p>Jeder Anbieter schreibt Signale anders. Pipkite muss das <em>Format</em> eines Kanals kennen, bevor es ihn kopieren kann.</p>
<ol>
<li>Haken Sie einen Kanal unter <strong>Telegram-Quellen</strong> an oder wählen Sie ihn unter <strong>Signalregeln</strong>. Pipkite probiert jedes Format an den neuesten Nachrichten des Kanals, auch Formate, die andere Pipkite-Nutzer für denselben Kanal erstellt haben, und zeigt die Signale so, wie das beste sie liest: Richtung, Symbol, Einstieg, SL und TPs.</li>
<li>Stimmen sie, klicken Sie auf <strong>Kopieren starten</strong>.</li>
<li>Nicht richtig? Klicken Sie auf <strong>Nicht richtig?</strong>, um zu sehen, was jedes Format liest, und ein anderes zu wählen, markieren Sie Symbol, Richtung, Einstieg, SL und TPs in einem Signal, um Pipkite anzulernen, oder klicken Sie auf <strong>KI nach einem Format fragen</strong>. Prüfen Sie das Ergebnis an den neuen Nachrichten, bevor Sie es verwenden.</li>
<li>Immer noch nicht? Haken Sie <strong>Erweiterte Werkzeuge zeigen</strong> an und klicken Sie auf <strong>Eigenen Parser anfragen</strong>: Das Pipkite-Team baut einen, und er installiert sich von selbst, ohne Neustart.</li>
</ol>
<p>Nichts wird kopiert, bevor Sie auf <strong>Kopieren starten</strong> klicken. Ein Format, das Sie im Formatfenster wählen oder anlernen, wartet ebenfalls darauf; bis dahin erscheinen die Signale des Kanals im Verlauf mit dem, was Pipkite getan hätte.</p>`,
      },
      {
        id: 'how-it-reads',
        title: 'Wie Pipkite ein Signal liest',
        html: `<p>Pipkite rät nie. Jede neue Nachricht durchläuft dieselben vier Schritte, und nur eine Nachricht, in der jeder Teil klar ist, kann zu einem Trade werden. Hier ein typisches Signal und was Pipkite daraus liest:</p>
<div class="sig-demo"><p class="sig-msg" dir="ltr"><span class="sig-symbol">GOLD</span> <span class="sig-side">BUY</span> <span class="sig-price">4299 – 4295</span><br><span class="sig-label">🛑 SL</span> <span class="sig-price">4282</span><br><span class="sig-label">🎯 TP1</span> <span class="sig-price">4307</span> <span class="sig-label">TP2</span> <span class="sig-price">4320</span><br><span class="sig-skip">Good luck traders 🚀</span></p><p class="sig-legend">Blau: Symbol · Grün: Kauf oder Verkauf · Orange: Bezeichnungen · Grau: Preise · Durchgestrichen: ignoriert</p><dl class="sig-read"><dt>Symbol</dt><dd>XAUUSD (der Kanal schrieb GOLD)</dd><dt>Richtung</dt><dd>Kauf</dd><dt>Einstieg</dt><dd>zwischen 4295 und 4299 (Pipkite wartet, bis der Kurs dort ist)</dd><dt>Stop-Loss</dt><dd>4282</dd><dt>Take-Profits</dt><dd>4307 und 4320</dd><dt>Ignoriert</dt><dd>„Good luck traders 🚀“</dd></dl></div>
<ol>
<li><strong>Aufräumen.</strong> Emojis, fetter Text, gestaltete Buchstaben wie 𝐆𝐎𝐋𝐃, ungewöhnliche Striche und Ziffern wie ٤٢٩٩ oder ⁴²⁹⁹ werden zu einfachem Text. Pipkite merkt sich, woher jeder Wert kam, sodass Sie immer sehen, welche Wörter es gelesen hat.</li>
<li><strong>Die Teile finden.</strong> Das <em>Format</em> des Kanals sagt, welche Wörter was bedeuten: Buy und Sell (auch ACHAT, COMPRA, شراء und mehr), Bezeichnungen wie SL, TP oder 🎯 und Namen wie GOLD für XAUUSD. Der Einstieg ist ein Preis oder ein Bereich; NOW / market kann hinzukommen, um sofort einzusteigen.</li>
<li><strong>Prüfen, ob es Sinn ergibt.</strong>
<ul>
<li>Symbol, Kauf oder Verkauf, ein Einstiegspreis, der Stop-Loss und ein Take-Profit müssen alle da sein. BUY NOW ohne Preis ist kein Setup. Nur der Stop-Loss darf fehlen, wenn Sie das unter Ausführungsregeln erlauben: Pipkite setzt ihn dann auf Ihren maximalen Stop-Abstand.</li>
<li>Bei zwei verschiedenen Werten für dasselbe wird nie geraten: Die Nachricht geht zur Prüfung.</li>
<li>Die Preise müssen passen: Bei einem Kauf liegt der Stop-Loss unter dem Einstieg und die Ziele darüber; bei einem Verkauf umgekehrt. Ein Pending-Preis weit weg vom heutigen Markt (wie 23.50 für 2350) wird als falsch gelesen abgelehnt, ebenso ein Stop-Loss oder Ziel unter der Hälfte oder über dem Doppelten des Einstiegs (ein Stop in Pips wie „SL 30 pips“ ist auch kein Preis).</li>
<li>Fragen, Plaudereien und Ergebnisse wie „TP1 hit“ sind keine Signale. Eine bearbeitete Nachricht eröffnet nie einen zweiten Trade.</li>
</ul></li>
<li><strong>Entscheiden.</strong> <strong>Signal</strong>: Alles ist klar, der Trade geht weiter zu Ihren Regeln. <strong>Prüfen</strong>: Etwas fehlt oder ist unklar; es erscheint im Verlauf und wird nie gehandelt. <strong>Ignoriert</strong>: überhaupt kein Trade.</li>
</ol>
<p><strong>Woher das Format eines Kanals kommt.</strong> Wählen Sie eines der Formate, die mit Pipkite kommen, lernen Sie eines an, indem Sie die Teile einer Nachricht markieren, lassen Sie die KI eines vorschlagen, nutzen Sie eines, das ein anderer Pipkite-Nutzer für denselben Kanal erstellt hat, oder bitten Sie das Pipkite-Team um einen eigenen Parser. Was Sie auch wählen, Sie prüfen es zuerst an den Nachrichten des Kanals, und ein neues Format handelt erst, nachdem Sie auf <strong>Kopieren starten</strong> geklickt haben.</p>
<p><strong>Nach dem Lesen.</strong> Ein Signal durchläuft dann Ihre Regeln (Lotgröße, Spread, Handelszeiten und der Rest), sein Symbol wird dem Namen Ihres Brokers zugeordnet, und die Order geht an MetaTrader 5.</p>`,
      },
      {
        id: 'step-5',
        title: 'Schritt 5: Ihre Risikoregeln festlegen',
        figure: 'execution-policy',
        html: `<ul>
<li><strong>Positionsgröße:</strong> eine feste Lotgröße oder ein Prozentsatz der Equity, der beim Stop-Loss riskiert wird. Die Risikoberechnung rundet immer auf den Lotschritt Ihres Brokers ab; ist selbst das Mindestlot zu viel, wird der Trade übersprungen statt erzwungen.</li>
<li><strong>Take-Profits:</strong> ein Ziel verwenden oder die Position auf mehrere aufteilen. Ziele, die der Kurs beim Eröffnen schon überschritten hat (ein Take-Profit innerhalb der Einstiegszone), werden ausgelassen, und das nächste wird verwendet.</li>
<li><strong>Symbol-Limits:</strong> Wählen Sie oben auf der Seite jedes gehandelte Symbol aus der Liste Ihres Brokers und legen Sie maximalen Spread, Einstiegsabweichung und Lotgröße fest. Ein Symbol ohne maximalen Spread wird nie gehandelt. Gold, Silber und die wichtigsten Währungspaare haben vorgeschlagene Limits: Klicken Sie auf <em>Vorgeschlagene Limits verwenden</em>, prüfen Sie sie und speichern Sie dann.</li>
<li><strong>Weitere Limits:</strong> maximales Signalalter, offene Positionen, Tagesverlust und Handelszeiten.</li>
<li><strong>Einstiegsbereiche:</strong> Bei Signalen wie „buy 4299–4295“ wartet Pipkite, bis der Kurs im Bereich ist. Der optionale <em>erzwungene Einstieg</em> nimmt den Trade, wenn der Kurs um ein paar Pips Ihrer Wahl daran vorbeigelaufen ist. Mit <em>Market-Orders</em>, für Kanäle, die nie NOW schreiben, steigt jedes Signal sofort ein, wenn der Kurs innerhalb Ihrer Einstiegsabweichung liegt.</li>
<li><strong>KI-Prüfung:</strong> Schalten Sie „jedes Signal prüfen“ ein, um neben jedem Signal im Live-Feed eine Meinung Gut / Unsicher / Schlecht zu sehen.</li>
</ul>`,
      },
      {
        id: 'step-6',
        title: 'Schritt 6: Testen, dann kopieren lassen',
        html: `<p>Es gibt keinen separaten Vorschaumodus: Sobald MT5 gekoppelt ist und Sie für einen Kanal auf Kopieren starten geklickt haben, werden seine gültigen Signale kopiert. Testen Sie also, bevor Sie Geld riskieren:</p>
<ul>
<li>Fügen Sie im Testschritt des Einrichtungsassistenten eine echte Nachricht des Kanals ein, um genau zu sehen, was Pipkite daraus liest. Es wird nichts gesendet.</li>
<li>Arbeiten Sie zuerst auf einem <strong>Demokonto</strong> und beobachten Sie ein paar echte Signale. Die Übersicht zeigt die kopierten; der Verlauf zeigt jede Nachricht mit ihrer Entscheidung, sodass ein abgelehntes Signal Ihnen den Grund nennt (kein Stop-Loss, Symbol nicht zugeordnet, Spread zu hoch und so weiter).</li>
<li>Mit <strong>Kopieren pausieren</strong> in der oberen Leiste (oder am Tray-Symbol) stoppen Sie neue Trades sofort, mit <strong>Kopieren fortsetzen</strong> starten Sie wieder. Pausieren schließt nie offene Trades.</li>
</ul>`,
      },
      {
        id: 'formats',
        title: 'Welche Signalformate funktionieren?',
        html: `<p>Die meisten Formate, die ein Anbieter einheitlich verwendet. Die eingebauten Formate lesen viele Sprachen, Emojis, Markdown, ungewöhnliche Striche, arabisch-indische und hochgestellte Ziffern, Dezimalkommas und mehrere Take-Profits und ignorieren Kommentare wie „TP1 hit“, statt zu raten. Für alles andere lernen Sie Pipkite mit einem Signal an oder lassen die KI ein Format vorschlagen. Ändert ein Anbieter seine Schreibweise, warnt Pipkite Sie, wenn es seine Signale nicht mehr lesen kann: Wählen Sie den Kanal unter Signalregeln und wählen oder lernen Sie ein neues Format an.</p>`,
      },
      {
        id: 'ai',
        title: 'Was macht die KI-Prüfung?',
        html: `<p>Die KI-Prüfung gibt eine zweite Meinung zu jedem Signal: <strong>Gut</strong>, <strong>Unsicher</strong> oder <strong>Schlecht</strong>, aus der geschätzten Chance, dass der Kurs TP1 vor dem Stop-Loss erreicht (Gut ab 60 %, Schlecht bei 40 % oder weniger). Die Gründe zeigen die Abstände, den Trend und den Spread. Gesendet werden nur die Felder des Signals, nie Ihr Konto oder Ihre Nachrichten.</p>
<p><strong>Sie kann sich irren.</strong> Ihre Bewertung ist eine Schätzung, kein Gewinnversprechen. Sehen Sie sie als Rat; sie wird mit jeder Version verbessert.</p>`,
      },
      {
        id: 'speed',
        title: 'Wie schnell ist das Kopieren?',
        html: `<p>Pipkites eigene Verarbeitung, von der Übergabe der Nachricht durch Telegram bis zur an MT5 gesendeten Order, dauert auf dem Referenz-PC (${BENCH.machine}) etwa <strong>${ms} ms</strong> (Median, ${p95} ms beim 95. Perzentil), mit einem absturzsicheren Journal-Eintrag vor jeder Order. Ein Signal zu lesen dauert etwa ${num(L, BENCH.parseP50Us, 1)} µs. Die Zustellung durch Telegram, Ihr Broker und Ihr Netzwerk brauchen zusätzlich ihre eigene Zeit, und die Übersicht zeigt die auf Ihrem eigenen Rechner gemessene Latenz. Mehr dazu im <a href="/#speed">Abschnitt Leistung</a>.</p>`,
      },
      {
        id: 'safety',
        title: 'Sicher bleiben',
        html: `<ul>
<li>Koppeln Sie zuerst ein Demokonto; wechseln Sie erst zu einem echten Konto, wenn die Ergebnisse Ihren Erwartungen entsprechen.</li>
<li>Behalten Sie immer eine Stop-Loss-Regel und Spread-Limits pro Symbol. Symbole ohne Limits werden nicht gehandelt.</li>
<li>Halten Sie Ihren PC wach (Pipkite kann das) oder nutzen Sie einen <a href="/vps">VPS</a>: Energiesparmodus und Herunterfahren pausieren das Kopieren.</li>
<li>Denken Sie daran: Kein Kopierer kann Ausführungen oder Gewinne garantieren, und die KI-Prüfung kann sich irren.</li>
</ul>`,
      },
      {
        id: 'troubleshooting',
        title: 'Hilfe bei Problemen',
        html: `<dl>
<dt>„Telegram: nicht eingerichtet“</dt><dd>Geben Sie API-ID und Hash ein und melden Sie sich dann mit Ihrer Telefonnummer an.</dd>
<dt>„MT5 offline“</dt><dd>MetaTrader ist nicht geöffnet oder der Expert Advisor ist auf keinem Chart. Klicken Sie auf MetaTrader starten; ist MT5 schon offen, schließen Sie es und klicken Sie erneut auf Starten.</dd>
<dt>Ein Signal zeigt „Nicht unterstützt“</dt><dd>Dieser Kanal hat noch kein Format. Wählen Sie ihn auf dem Bildschirm Signalregeln: Liest Pipkite ihn richtig, klicken Sie auf Kopieren starten.</dd>
<dt>Ein Signal zeigt Abgelehnt oder Prüfen</dt><dd>Öffnen Sie die Zeile im Verlauf, um den Grund zu sehen. Es wurde nichts gesendet.</dd>
<dt>Die Kopplungsanfrage erscheint nie</dt><dd>Starten Sie MetaTrader und melden Sie sich zuerst bei Ihrem Broker an, dann bestätigen Sie die Kopplung.</dd>
</dl>`,
      },
      {
        id: 'words',
        title: 'Begriffe, die Ihnen begegnen',
        html: `<dl>
<dt>Signal</dt><dd>Eine Trade-Idee in einem Kanal: was kaufen oder verkaufen, zu welchem Preis, mit Stop-Loss und Take-Profits.</dd>
<dt>Symbol</dt><dd>Was gehandelt wird, wie XAUUSD (Gold) oder EURUSD. Broker benennen es manchmal anders.</dd>
<dt>Einstieg</dt><dd>Der Preis, zu dem der Trade eröffnet wird. Ein Bereich wie 4299–4295 heißt irgendwo dazwischen.</dd>
<dt>Stop-Loss (SL)</dt><dd>Der Preis, bei dem der Trade schließt, um einen Verlust zu begrenzen.</dd>
<dt>Take-Profit (TP)</dt><dd>Der Preis, bei dem der Trade mit Gewinn schließt. Ein Signal kann mehrere haben.</dd>
<dt>Lot</dt><dd>Die Größe eines Trades in MetaTrader.</dd>
<dt>Spread</dt><dd>Der Abstand zwischen Kauf- und Verkaufspreis. Ein hoher Spread macht einen Trade teurer.</dd>
<dt>Format</dt><dd>Wie Pipkite die Schreibweise der Signale eines Kanals liest.</dd>
<dt>Expert Advisor (EA)</dt><dd>Eine kleine Erweiterung in MetaTrader. Pipkites EA platziert die Orders.</dd>
<dt>Demokonto</dt><dd>Ein Übungskonto mit Spielgeld. Testen Sie dort zuerst.</dd>
</dl>`,
      },
    ],
    ctaTitle: 'Bereit, Ihr erstes Signal zu kopieren?',
    ctaText: 'Kostenloser Download, kostenloser Schlüssel und ein Einrichtungsassistent, der die schwere Arbeit macht.',
    ctaButton: 'Kostenlos herunterladen',
  },

  vps: {
    breadcrumb: 'Pipkite VPS',
    eyebrow: 'Pipkite VPS',
    h1: 'Ein Windows-VPS für Pipkite und MetaTrader 5',
    lead: 'Kopieren Sie Signale rund um die Uhr weiter, auch wenn Ihr PC aus ist. Mit Krypto bezahlen, den Server wenige Minuten nach der Zahlungsbestätigung erhalten und hier verwalten.',
    poweredBy: 'Bereitgestellt von',
    points: ['Wenige Minuten nach der Zahlungsbestätigung bereit', 'Remotedesktop-Datei und Zugangsdaten unter Meine Server', 'Erinnerungen vor dem Ende, Verlängerung mit einem Klick'],
    seePlans: 'Pakete ansehen',
    myServers: 'Meine Server',
    plansTitle: 'Paket wählen',
    plansLead: 'Preise in US-Dollar. Sie bezahlen mit Krypto über NOWPayments.',
    period: 'Laufzeit',
    months: (n: number) => (n === 1 ? '1 Monat' : `${n} Monate`),
    save: '{n} % sparen',
    perMonth: '{price} pro Monat',
    total: '{total} für {period}',
    recommended: 'Empfohlen',
    recommendedNote: 'Die Größe, die wir für Pipkite und MT5 empfehlen',
    cpu: '{n} vCPU',
    ram: '{n} GB RAM',
    disk: '{n} GB Speicher',
    order: 'Bestellen',
    loading: 'Pakete werden geladen…',
    noScript: 'Aktivieren Sie JavaScript, um die Pakete zu sehen und zu bestellen.',
    closedTitle: 'Pipkite VPS ist gerade nicht verfügbar',
    closedText: 'Schauen Sie bald wieder vorbei. Sie können Pipkite auch auf einem Windows-VPS eines anderen Anbieters betreiben: Die Anleitung steht unten.',
    closedButton: 'Zur Anleitung',
    dialog: {
      title: '{plan} bestellen',
      email: 'E-Mail',
      emailHint: 'Die Daten Ihres Servers und die Anmeldelinks gehen an diese Adresse.',
      total: 'Gesamt',
      termsHtml: 'Ich akzeptiere die <a href="/vps/terms" target="_blank">Bedingungen für Pipkite VPS</a> und möchte, dass mein Server sofort eingerichtet wird.',
      pay: 'Mit Krypto bezahlen',
      payNote: 'Auf der nächsten Seite zahlen Sie mit USDT, BTC, ETH oder einer anderen Kryptowährung.',
      cancel: 'Abbrechen',
    },
    status: {
      sending: 'Ihre Bestellung wird angelegt…',
      opening: 'Die Zahlungsseite wird geöffnet…',
      email: 'Geben Sie eine gültige E-Mail-Adresse ein.',
      terms: 'Bitte akzeptieren Sie die Bedingungen.',
      verification: 'Wir konnten nicht prüfen, dass Sie kein Roboter sind. Bitte versuchen Sie es erneut.',
      limited: 'Zu viele Versuche. Bitte warten Sie ein paar Minuten und versuchen Sie es erneut.',
      closed: 'Pipkite VPS ist gerade nicht verfügbar.',
      payment: 'Die Zahlungsseite ließ sich nicht öffnen. Bitte versuchen Sie es in ein paar Minuten erneut.',
      failed: 'Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut oder kontaktieren Sie uns.',
    },
    howTitle: 'So funktioniert’s',
    how: [
      { title: 'Bestellen und bezahlen', text: 'Wählen Sie Paket und Laufzeit, geben Sie Ihre E-Mail-Adresse ein und bezahlen Sie mit Krypto.' },
      { title: 'Wir richten ihn ein', text: 'Ihr Windows-Server ist meist wenige Minuten nach der Zahlungsbestätigung bereit. Wir schicken Ihnen dann eine E-Mail.' },
      { title: 'Verbinden', text: 'Öffnen Sie Meine Server, laden Sie die Remotedesktop-Datei herunter und melden Sie sich an. Installieren Sie dann MetaTrader 5 und Pipkite.' },
      { title: 'Am Laufen halten', text: 'Wir schreiben Ihnen 7, 3 und 1 Tag vor dem Enddatum. Verlängern Sie mit einem Klick unter Meine Server.' },
    ],
    guideTitle: 'Pipkite auf einem VPS einrichten',
    guideLead: 'Diese Schritte gelten für Pipkite VPS und für einen Windows-VPS jedes anderen Anbieters.',
    sections: [
      {
        id: 'why',
        title: 'Warum ein VPS',
        html: `<p>Energiesparmodus, Herunterfahren, eine unterbrochene Internetverbindung oder ein geschlossener MetaTrader pausieren das Kopieren. Ein VPS (virtueller privater Server) ist ein Windows-Computer, den Sie in einem Rechenzentrum mieten. Er bleibt an und online, sodass Pipkite und MetaTrader weiterlaufen, während Ihr PC aus ist.</p>
<p>Sie nutzen ihn von Ihrem PC aus per Remotedesktop und installieren Pipkite und MetaTrader darauf wie auf einem PC.</p>`,
      },
      {
        id: 'need',
        title: 'Was Sie brauchen',
        html: `<ul>
<li>Einen Windows-VPS, 64 Bit: Windows Server 2019 oder neuer oder Windows 10 (22H2) oder 11. Unter Windows Server 2019 kann das Setup Sie bitten, zuerst das .NET Framework 4.8 von Microsoft zu installieren.</li>
<li>Mindestens 2 CPU-Kerne und 4 GB RAM, wie für einen PC.</li>
<li>Ihre MetaTrader-5-Zugangsdaten beim Broker, Ihr Telegram-Konto und einen <a href="/license">kostenlosen Pipkite-Lizenzschlüssel</a>.</li>
</ul>`,
      },
      {
        id: 'setup',
        title: 'Einrichten',
        html: `<ol>
<li>Besorgen Sie sich einen Windows-VPS: Bestellen Sie oben einen oder mieten Sie einen bei einem anderen Anbieter. Wenn Sie den Standort wählen können, nehmen Sie einen nahe den Servern Ihres Brokers.</li>
<li>Verbinden Sie sich per Remotedesktop. Bei Pipkite VPS laden Sie die Remotedesktop-Datei unter <a href="/vps/servers">Meine Server</a> herunter; bei einem anderen Anbieter nutzen Sie Adresse, Benutzernamen und Passwort, die er Ihnen gibt.</li>
<li>Nutzen Sie ein langes Passwort, das nur Sie kennen. Bei Pipkite VPS erstellt <strong>Neues Passwort</strong> unter Meine Server eines für Sie.</li>
<li>Laden Sie Pipkite auf dem VPS nur von <a href="/download">pipkite.com</a> oder unserer GitHub-Seite herunter und installieren Sie es.</li>
<li>Installieren Sie MetaTrader 5 von Ihrem Broker und melden Sie sich an.</li>
<li>Folgen Sie dem Pipkite-Assistenten wie auf einem PC. Die <a href="/telegram-to-mt5-copier">Einrichtungsanleitung</a> zeigt jeden Schritt.</li>
<li>Testen Sie zuerst mit einem Demokonto.</li>
</ol>`,
      },
      {
        id: 'running',
        title: 'Am Laufen halten',
        html: `<ul>
<li>Zum Verlassen schließen Sie das Remotedesktop-Fenster: Pipkite und MetaTrader laufen weiter. Wählen Sie nicht <strong>Abmelden</strong> im Startmenü: Das schließt beide.</li>
<li>Aktivieren Sie in Pipkite <strong>Pipkite bei der Windows-Anmeldung starten</strong> (Einstellungen) und <strong>MetaTrader beim Start von Pipkite automatisch starten</strong> (Seite MetaTrader).</li>
<li>Nach einem Neustart des VPS, etwa für Windows-Updates, verbinden Sie sich einmal per Remotedesktop. Die Anmeldung startet Pipkite, und Pipkite startet MetaTrader.</li>
<li>Solange Pipkite aus ist, bleiben offene Trades mit Stop-Loss und Take-Profit bei Ihrem Broker, aber neue Signale werden nicht kopiert.</li>
</ul>`,
      },
      {
        id: 'limits',
        title: 'Was ein VPS nicht ändert',
        html: `<ul>
<li>Ein VPS hält das Kopieren am Laufen. Er macht Signale nicht besser und Trades nicht profitabler.</li>
<li>Wie schnell Orders bei Ihrem Broker ankommen, hängt davon ab, wo der VPS und die Server Ihres Brokers stehen.</li>
<li>Ihre Pipkite-Daten, Ihre Telegram-Sitzung und Ihr MetaTrader-Login liegen auf dem VPS, und der Hosting-Anbieter betreibt diesen Server. Wählen Sie einen Anbieter, dem Sie vertrauen.</li>
</ul>`,
      },
      {
        id: 'safety',
        title: 'Sicher bleiben',
        html: `<ul>
<li>Nutzen Sie ein langes, einmaliges Passwort für den VPS und geben Sie es nie weiter. Der Pipkite-Support fragt nie danach.</li>
<li>Lassen Sie Windows seine Updates installieren und teilen Sie den VPS nicht mit anderen.</li>
<li>Installieren Sie nur Software, der Sie vertrauen: Auf dem VPS liegen Ihre Telegram-Sitzung und Ihr MetaTrader-Login.</li>
</ul>`,
      },
    ],
    faqTitle: 'Fragen',
    faq: [
      {
        q: 'Wer betreibt die Server?',
        a: 'GoVPSFX, ein VPS-Anbieter für Trader, betreibt sie in seinen Rechenzentren. Pipkite verkauft den Dienst, nimmt die Zahlung entgegen und beantwortet Ihre Fragen dazu.',
      },
      {
        q: 'Mit welchen Kryptowährungen kann ich bezahlen?',
        a: 'USDT, BTC, ETH und viele mehr, über NOWPayments. Die Preise sind in US-Dollar, und Sie zahlen den gleichen Wert in der Währung Ihrer Wahl.',
      },
      {
        q: 'Wie schnell ist mein Server bereit?',
        a: 'Meist wenige Minuten, nachdem die Zahlung auf der Blockchain bestätigt ist. Dauert es länger, schreiben wir Ihnen. Ist er nach 24 Stunden nicht bereit, erstatten wir den vollen Betrag.',
      },
      {
        q: 'Wie verbinde ich mich?',
        a: 'Mit Remotedesktop, das in Windows enthalten ist; Microsoft hat auch kostenlose Apps für Mac, iPhone und Android. Meine Server zeigt Adresse, Benutzernamen und Passwort und gibt Ihnen eine Remotedesktop-Datei.',
      },
      {
        q: 'Was passiert am Ende der Laufzeit?',
        a: 'Wir schreiben Ihnen 7, 3 und 1 Tag vorher. Verlängern Sie nicht, wird der Server gestoppt, kurz aufbewahrt und dann mit allem darauf gelöscht. Eine Verlängerung vorher bringt ihn zurück, wie er war.',
      },
      {
        q: 'Bekomme ich mein Geld zurück?',
        a: 'Ja. Fragen Sie innerhalb von 3 Tagen nach der Bereitstellung, und wir erstatten den vollen Betrag. Verlängerungen werden nicht erstattet. Details stehen in den Bedingungen.',
      },
      {
        q: 'Kann ich wählen, wo der Server steht?',
        a: 'Nicht bei der Bestellung. Wenn Sie ein bestimmtes Land brauchen, kontaktieren Sie uns vor der Bestellung.',
      },
      {
        q: 'Kann ich andere Software darauf nutzen?',
        a: 'Ja, es ist Ihr Windows-Server. Alles Illegale oder Missbräuchliche wie Spam, Angriffe oder Krypto-Mining ist nicht erlaubt und führt dazu, dass wir den Server stoppen.',
      },
    ],
    termsLink: 'Bedingungen für Pipkite VPS',
  },

  vpsServers: {
    breadcrumb: 'Meine Server',
    h1: 'Meine Server',
    lead: 'Ihre Pipkite-VPS-Server: ihre Zugangsdaten, ihr Enddatum und was Sie damit tun können.',
    signInTitle: 'Anmelden',
    signInLead: 'Geben Sie die E-Mail-Adresse ein, mit der Sie bestellt haben. Wir schicken Ihnen einen Anmeldelink, ohne Passwort.',
    email: 'E-Mail',
    sendLink: 'Anmeldelink senden',
    linkSent: 'Wenn zu dieser E-Mail-Adresse ein Pipkite VPS gehört, ist ein Anmeldelink unterwegs. Er gilt einmal, 15 Minuten lang.',
    signingIn: 'Sie werden angemeldet…',
    linkExpired: 'Dieser Anmeldelink ist abgelaufen oder wurde schon benutzt. Fordern Sie unten einen neuen an.',
    signOut: 'Abmelden',
    signedInAs: 'Angemeldet als',
    noServers: 'Zu dieser E-Mail-Adresse gibt es noch keine Server.',
    orderOne: 'Server bestellen',
    loading: 'Wird geladen…',
    signInAgain: 'Sie wurden abgemeldet. Bitte melden Sie sich erneut an.',
    orderTitle: 'Bestellung',
    renewalTitle: 'Verlängerung',
    orderStates: {
      awaiting_payment: { title: 'Warten auf Ihre Zahlung', text: 'Schließen Sie die Zahlung auf der Zahlungsseite ab. Diese Seite aktualisiert sich von selbst.' },
      confirming: { title: 'Zahlung eingegangen', text: 'Warten auf die Bestätigung auf der Blockchain. Das kann ein paar Minuten dauern.' },
      partially_paid: { title: 'Ein Teil der Zahlung fehlt', text: 'Nur ein Teil des Betrags ist angekommen. Zahlen Sie den Rest auf derselben Zahlungsseite oder kontaktieren Sie uns mit Ihrer Bestellnummer.' },
      payment_failed: { title: 'Die Zahlung ist abgelaufen oder fehlgeschlagen', text: 'Wenn Sie trotzdem Krypto gesendet haben, kontaktieren Sie uns mit Ihrer Bestellnummer. Sonst können Sie erneut bestellen.' },
      preparing: { title: 'Zahlung bestätigt', text: 'Ihr Server wird eingerichtet. Das dauert meist ein paar Minuten.' },
      ready: { title: 'Ihr Server ist bereit', text: 'Hier sind seine Zugangsdaten. Sie finden sie auch hier, wann immer Sie sich mit Ihrer E-Mail-Adresse anmelden.' },
      readyNoLogin: { title: 'Ihr Server ist bereit', text: 'Melden Sie sich mit Ihrer E-Mail-Adresse an, um seine Zugangsdaten zu sehen.' },
      renewed: { title: 'Ihr Server ist verlängert', text: 'Sein neues Enddatum steht unten beim Server.' },
      delayed: { title: 'Das dauert länger als üblich', text: 'Wir wissen davon und kümmern uns darum. Wir schreiben Ihnen, sobald Ihr Server bereit ist. Ist er nach 24 Stunden nicht bereit, erstatten wir den vollen Betrag.' },
      refunded: { title: 'Diese Bestellung wurde erstattet', text: 'Kontaktieren Sie uns, wenn Sie Fragen dazu haben.' },
    },
    openPayment: 'Zahlungsseite öffnen',
    forget: 'Bestellung ausblenden',
    status: { active: 'Aktiv', on_hold: 'Abgelaufen', deleted: 'Gelöscht' },
    power: { running: 'Läuft', stopped: 'Gestoppt' },
    paidUntil: 'Bezahlt bis {date}',
    endedHold: 'Abgelaufen. Verlängern Sie bis {date}, um ihn zu behalten.',
    ended: 'Abgelaufen. Verlängern Sie bald, um ihn zu behalten.',
    deletedNote: 'Dieser Server wurde nach seinem Enddatum gelöscht.',
    address: 'Adresse',
    user: 'Benutzername',
    password: 'Passwort',
    show: 'Anzeigen',
    hide: 'Verbergen',
    rdp: 'Remotedesktop-Datei',
    rdpNote: 'Öffnen Sie die Datei und fügen Sie das Passwort ein, wenn Windows danach fragt.',
    restart: 'Neu starten',
    start: 'Starten',
    shutdown: 'Herunterfahren',
    newPassword: 'Neues Passwort',
    renew: 'Verlängern',
    renewFor: 'Verlängern um',
    confirm: {
      reboot: 'Diesen Server neu starten? Programme darauf werden geschlossen und öffnen sich nur wieder, wenn sie mit Windows starten.',
      shutdown: 'Diesen Server herunterfahren? Pipkite und MetaTrader stoppen, bis Sie ihn wieder starten.',
      password: 'Ein neues Passwort erstellen? Das alte funktioniert dann nicht mehr.',
    },
    done: {
      reboot: 'Wird neu gestartet. Das dauert ein bis zwei Minuten.',
      start: 'Wird gestartet. Das dauert ein bis zwei Minuten.',
      shutdown: 'Wird heruntergefahren.',
      password: 'Neues Passwort gesetzt.',
    },
    errors: {
      email: 'Geben Sie eine gültige E-Mail-Adresse ein.',
      limited: 'Zu viele Versuche. Bitte warten Sie ein paar Minuten und versuchen Sie es erneut.',
      verification: 'Wir konnten nicht prüfen, dass Sie kein Roboter sind. Bitte versuchen Sie es erneut.',
      unavailable: 'Das ist gerade nicht verfügbar. Bitte versuchen Sie es in ein paar Minuten erneut.',
      provider: 'Der Server hat nicht geantwortet. Bitte versuchen Sie es in ein paar Minuten erneut oder kontaktieren Sie uns.',
      onHold: 'Verlängern Sie diesen Server zuerst.',
      noPassword: 'Dieses Passwort liegt uns nicht vor. Erstellen Sie mit Neues Passwort ein neues.',
      payment: 'Die Zahlungsseite ließ sich nicht öffnen. Bitte versuchen Sie es in ein paar Minuten erneut.',
      failed: 'Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut oder kontaktieren Sie uns.',
    },
    nextTitle: 'Nächste Schritte',
    nextHtml: `<ol>
<li>Öffnen Sie die Remotedesktop-Datei und melden Sie sich mit dem Passwort oben an.</li>
<li>Installieren Sie auf dem Server MetaTrader 5 von Ihrem Broker und <a href="/download">Pipkite</a>, und folgen Sie dann der <a href="/telegram-to-mt5-copier">Einrichtungsanleitung</a>.</li>
<li>Aktivieren Sie in Pipkite <strong>Pipkite bei der Windows-Anmeldung starten</strong> und <strong>MetaTrader beim Start von Pipkite automatisch starten</strong>.</li>
<li>Zum Verlassen schließen Sie das Remotedesktop-Fenster. Melden Sie sich nicht ab: Das schließt Pipkite und MetaTrader.</li>
</ol>`,
  },

  vpsTerms: {
    breadcrumb: 'Bedingungen',
    h1: 'Bedingungen für Pipkite VPS',
    lead: 'Die Regeln für Kauf und Nutzung eines Pipkite-VPS-Servers, in einfachen Worten.',
    sections: [
      {
        h: 'Ihr Vertragspartner',
        html: '<p>Pipkite verkauft Pipkite VPS und ist Ihr Ansprechpartner dafür. GoVPSFX, unser Hosting-Partner, betreibt die Server in seinen Rechenzentren. Sie bezahlen Pipkite, und GoVPSFX erhält von uns keine Ihrer personenbezogenen Daten.</p>',
      },
      {
        h: 'Was Sie bekommen',
        html: '<p>Einen virtuellen Windows-Server mit den Ressourcen des gewählten Pakets für die bezahlte Laufzeit, den Sie per Remotedesktop nutzen. Wir richten ihn ein, sobald Ihre Zahlung bestätigt ist, meist innerhalb von Minuten. Ist er nach 24 Stunden nicht bereit, erstatten wir den vollen Betrag.</p>',
      },
      {
        h: 'Preise und Zahlung',
        html: '<p>Die Preise sind in US-Dollar und werden vor der Zahlung angezeigt. Sie bezahlen mit Krypto über NOWPayments auf dessen eigener Seite. Wir richten Ihren Server erst ein, wenn der volle Betrag angekommen ist; kommt nur ein Teil an, zahlen Sie den Rest auf derselben Seite oder kontaktieren Sie uns. Netzwerkgebühren für das Senden von Krypto tragen Sie.</p>',
      },
      {
        h: 'Ende der Laufzeit',
        html: '<p>Wir schreiben Ihnen 7, 3 und 1 Tag vor dem Enddatum, und Sie können unter Meine Server verlängern. Verlängern Sie nicht, wird der Server am Enddatum gestoppt, kurz aufbewahrt und dann mit allem darauf gelöscht. Ein gelöschter Server lässt sich nicht wiederherstellen.</p>',
      },
      {
        h: 'Erstattungen',
        html: '<p>Fragen Sie innerhalb von 3 Tagen nach der Bereitstellung, und wir erstatten den vollen bezahlten US-Dollar-Preis in USDT oder in der Kryptowährung, mit der Sie bezahlt haben, an eine Adresse, die Sie uns nennen. Der Server gehört Ihnen dann nicht mehr. Verlängerungen werden nicht erstattet.</p>',
      },
      {
        h: 'Nutzung des Servers',
        html: `<ul>
<li>Der Server steht Ihnen zur Nutzung zur Verfügung. Halten Sie sein Passwort geheim und bewahren Sie eigene Kopien von allem Wichtigen auf: Wir sichern Ihre Daten nicht.</li>
<li>Nutzen Sie ihn für nichts Illegales oder Missbräuchliches wie Spam, Angriffe, Scans, Phishing, Schadsoftware, Urheberrechtsverletzungen oder Krypto-Mining. So genutzte Server stoppen wir ohne Erstattung.</li>
<li>Wir oder GoVPSFX können einen Server für Wartung oder Sicherheit neu starten.</li>
</ul>`,
      },
      {
        h: 'Keine Garantien',
        html: '<p>Wir sorgen dafür, dass die Server laufen, können aber keinen unterbrechungsfreien Dienst versprechen. Ein Server macht das Trading weder sicherer noch profitabler: Trading birgt ein hohes Verlustrisiko. Soweit gesetzlich zulässig, ist unsere Haftung auf den Betrag begrenzt, den Sie für die laufende Laufzeit bezahlt haben.</p>',
      },
      {
        h: 'Änderungen',
        html: '<p>Wir können diese Bedingungen aktualisieren. Für eine Bestellung gilt die Fassung, die bei der Bestellung oder Verlängerung angezeigt wurde.</p>',
      },
      {
        h: 'Kontakt',
        html: '<p>Für eine Frage oder eine Erstattung <a href="/contact">kontaktieren Sie uns</a> mit Ihrer Bestellnummer.</p>',
      },
    ],
  },

  changelog: {
    breadcrumb: 'Änderungsprotokoll',
    h1: 'Änderungsprotokoll',
    lead: 'Was in jeder Pipkite-Version neu ist.',
    version: (v: string) => `Version ${v}`,
    firstRelease: 'Erste Version',
    downloadButton: (v: string) => `${v} herunterladen`,
    latest: 'Neueste',
    releases: {
      '1.1.4': [
        {
          h: "Neu",
          items: [
            "Marktsignale ohne Einstiegspreis können gehandelt werden, wenn Sie es erlauben: Aktivieren Sie „Marktsignale ohne Einstiegspreis zum aktuellen Preis eröffnen“ in den Ausführungsregeln. Das Signal wird dann zum aktuellen Preis eröffnet, mit seinem Stop-Loss und Take-Profit. Standardmäßig aus.",
            "Spanische Marktsignale („Compra por mercado en GainX 1200“) und die synthetischen Indizes PainX / GainX werden gelesen.",
            "Trade-Ideen wie „[Sell Limit] XAUUSD … We look to Sell at …“, auf Englisch und Arabisch, werden zu Pending Orders. Ihre „[Live Trade]“-Updates eröffnen denselben Trade nie ein zweites Mal.",
          ],
        },
        {
          h: "Behoben",
          items: [
            "Ein als Datum geschriebener Ablauf („Expires: 2026-12-22 06:00“) setzt keinen falschen Order-Ablauf mehr: Ihr eigener Ablauf für Pending Orders wird verwendet.",
            "„Limit Sell“, mit dem Ordertyp zuerst, ist eine Limit-Order.",
          ],
        },
        {
          h: "Nach dem Update lesen",
          items: [
            "Kanäle mit einem integrierten Format fragen erneut nach Ihrer Zustimmung: Wählen Sie jeden in Signalregeln aus und klicken Sie auf Kopieren starten.",
          ],
        },
      ],
      '1.1.3': [
        {
          h: 'Neu',
          items: [
            'Das Pipkite-Fenster gibt es jetzt auf Französisch, Spanisch, Deutsch und Russisch. Es folgt Ihrer Windows-Sprache; ändern Sie sie unter Einstellungen > Sprache.',
            'Diese Website gibt es jetzt auch auf Deutsch und Russisch.',
            'Eine genauere KI-Prüfung: Liegen TP1 und Stop-Loss im Vergleich zu den Kursschwankungen einer Minute eng beieinander, liegt die Chance jetzt näher an 50 %, denn solche engen Setups wurden zu hoch bewertet. Das neue Modell wurde zusätzlich an fünf weiteren Jahren Goldpreisen geprüft.',
          ],
        },
        {
          h: 'Parser',
          items: [
            'Neuer Signaturschlüssel für Parser: Aktualisieren Sie auf diese Version, um neue eigene Parser zu erhalten. Parser, die Sie schon haben, funktionieren weiter.',
          ],
        },
      ],
      '1.1.2': [
        {
          h: 'Nach dem Update lesen',
          items: [
            'Nach dem Wiederherstellen einer vollständigen Sicherung geben Sie Ihren Lizenzschlüssel erneut in den Einstellungen ein: Sicherungen enthalten ihn nicht mehr.',
          ],
        },
        {
          h: 'Sicherheit',
          items: [
            'Text aus einem Kanal oder eine fehlerhafte Antwort der KI-Prüfung oder des Update-Dienstes kann die Engine nicht mehr anhalten, und eine präparierte Formatregel kann sie beim Laden nicht mehr einfrieren.',
            'Ihr Lizenzschlüssel, Telegram-API-ID und -Hash sowie Ihre Telefonnummer werden jetzt für Ihr Windows-Konto verschlüsselt gespeichert, wie es die Einstellungen schon sagten.',
            'Sicherungen enthalten Ihren Lizenzschlüssel nicht mehr.',
            'Pipkite spricht mit Servern nur über https (einfaches http nur zu einem Server auf diesem PC) und gibt Ihren Lizenzschlüssel nie weiter, wenn ein Server auf eine andere Adresse umleitet.',
            'Pipkite startet nur MetaTrader 5 selbst, nie ein anderes Programm, das eine Einstellung nennt.',
            'CSV-Export: Ein Kanalname oder Symbol, das mit = + - oder @ beginnt, bleibt in einer Tabelle reiner Text.',
            'E-Mail-Adressen werden aus Text, der für Formathilfe oder Support gesendet wird, vollständig entfernt, und die Adresse Ihres eigenen KI-Anbieters kann hinter einem @ keinen anderen Server mehr verstecken.',
            'Gefunden und vertraulich gemeldet von Amine Jeait. Vielen Dank!',
          ],
        },
      ],
      '1.1.1': [
        {
          h: 'Nach dem Update lesen',
          items: [
            'Die eingebauten Formate lesen jetzt ein weiteres Layout, daher zeigt jeder Kanal, der eines nutzt, unter Signalregeln Noch nicht kopiert. Wählen Sie ihn dort, um seine neuesten Signale so zu sehen, wie Pipkite sie liest, und stimmen sie, drücken Sie Kopieren starten. Seine Einstellungen bleiben erhalten.',
          ],
        },
        {
          h: 'Behoben',
          items: [
            'Ein Einstieg in spitzen Klammern nach seiner Bezeichnung wird gelesen: „Enter <3765-3755>“ ist ein Einstieg bei 3755–3765.',
          ],
        },
      ],
      '1.1.0': [
        {
          h: 'Neu',
          items: [
            'Automatischer Einstieg: Jede Nachricht entscheidet, wie sie einsteigt. Eine Nachricht mit NOW steigt sofort ein, BUY LIMIT oder SELL STOP zu einem Preis wird eine Pending-Order, und jedes andere Signal, ein Preis oder eine Zone wie „BUY 3622-3627“, wartet, bis der Kurs darin ist. Das ist der Standard für einen neuen Kanal; ein Kanal, den Sie schon hatten, behält seine Wahl, und Sie können ihn unter Signalregeln → Kanaleinstellungen → Einstiegsart auf Automatisch stellen.',
            'Market-Orders, für Kanäle, die nie NOW schreiben, aber jedes Signal sofort meinen: Jedes Signal steigt sofort ein, wenn der Kurs innerhalb der Einstiegsabweichung des Symbols zu seinem Einstieg liegt (unter Symbol-Limits einstellen, zum Beispiel 3.00 für Gold) und die Nachricht nicht älter als das maximale Signalalter ist. Weiter weg wird es übersprungen statt hinterhergejagt. LIMIT oder STOP zu einem Preis wird weiterhin eine Pending-Order.',
          ],
        },
      ],
      '1.0.9': [
        {
          h: 'Nach dem Update lesen',
          items: [
            'Die eingebauten Formate lesen jetzt zwei weitere Layouts, daher zeigt jeder Kanal, der eines nutzt, unter Signalregeln Noch nicht kopiert. Wählen Sie ihn dort, um seine neuesten Signale so zu sehen, wie Pipkite sie liest, und stimmen sie, drücken Sie Kopieren starten. Seine Einstellungen bleiben erhalten.',
          ],
        },
        {
          h: 'Neu und behoben',
          items: [
            'Ein Einstieg in der Zeile unter BUY oder SELL wird gelesen: „XAUUSD BUY (ZONE)“ mit „3624-3614“ allein in der nächsten Zeile ist ein Kauf bei 3614–3624. Nur eine Zeile mit einem oder zwei Preisen und sonst nichts zählt.',
            '„BUY LIMITS“ und „SELL LIMITS“ werden wie BUY LIMIT und SELL LIMIT gelesen.',
            'Pipkite anlernen nimmt einen Einstiegsbereich: „3624 - 3614“ als Einstieg markiert meldet nicht mehr, dass es keine Zahl ist.',
            'Eine genauere KI-Prüfung: Ihre Chance auf TP1 vor dem Stop-Loss wird jetzt an einem Jahr echter Goldpreise gewichtet. Ein überkaufter oder überverkaufter Einstieg und Ziele jenseits der jüngsten Spanne ändern diese Chance nicht mehr.',
          ],
        },
      ],
      '1.0.8': [
        {
          h: 'Nach dem Update lesen',
          items: [
            'Die eingebauten Formate lesen jetzt kurze Einstiegsbereiche, daher zeigt jeder Kanal, der einen nutzt, unter Signalregeln Noch nicht kopiert. Wählen Sie ihn dort, um seine neuesten Signale so zu sehen, wie Pipkite sie liest, und stimmen sie, drücken Sie Kopieren starten. Seine Einstellungen bleiben erhalten.',
          ],
        },
        {
          h: 'Neu und behoben',
          items: [
            'Kurze Einstiegsbereiche werden gelesen: „BUY 3630/25“ ist 3625–3630 und „SELL 3630-34“ ist 3630–3634. Vorher wurden diese Signale als zu breit abgelehnt.',
            'Einen Kanal auf der Telegram-Seite abzuhaken funktioniert wieder. Ein pausierter Kanal zeigte weiter seinen Haken und wirkte dadurch hängen geblieben; jetzt sind nur Kanäle angehakt, die kopiert werden.',
            'Website: eine Kontaktseite, um eine Supportanfrage zu senden und eine Referenznummer zu erhalten, und ein einfacheres Menü.',
          ],
        },
      ],
      '1.0.7': [
        {
          h: 'Nach dem Update lesen',
          items: [
            'Die eingebauten Formate lesen jetzt einen Take-Profit innerhalb der Einstiegszone, daher zeigt jeder Kanal, der einen nutzt, unter Signalregeln Noch nicht kopiert. Wählen Sie ihn dort, um seine neuesten Signale so zu sehen, wie Pipkite sie liest, und stimmen sie, drücken Sie Kopieren starten. Seine Einstellungen bleiben erhalten.',
          ],
        },
        {
          h: 'Korrekturen',
          items: [
            'Signale werden nach der Wiedereröffnung des Marktes nicht mehr als „Markt geschlossen“ abgelehnt. Verband sich MetaTrader, während der Markt geschlossen war (Wochenende, tägliche Pause, Feiertag), behielt Pipkite das, bis MetaTrader sich neu verband; jetzt sieht es den Markt wieder offen, sobald sich Kurse bewegen.',
            'Ein Take-Profit innerhalb der Einstiegszone wird verwendet: Pipkite vergleicht die Ziele mit dem Preis, zu dem es wirklich kauft, lässt die schon überschrittenen aus und nimmt das nächste. Ohne Ziel jenseits des Kurses wird nichts gehandelt.',
          ],
        },
      ],
      '1.0.6': [
        {
          h: 'Nach dem Update lesen',
          items: [
            'Die eingebauten Formate lesen einige Nachrichten jetzt anders, daher zeigt jeder Kanal, der eines nutzt, unter Signalregeln Noch nicht kopiert. Wählen Sie ihn dort, um seine neuesten Signale so zu sehen, wie Pipkite sie liest, und stimmen sie, drücken Sie Kopieren starten. Seine Einstellungen bleiben erhalten.',
          ],
        },
        {
          h: 'Stop-Loss',
          items: [
            'Maximaler Stop-Abstand pro Symbol: Liegt der Stop einer Nachricht weiter vom Einstieg entfernt, nimmt Pipkite den näheren. Ein veröffentlichter Stop wird nie erweitert. Für Gold werden 20.00 vorgeschlagen.',
            'Standardmäßig aus: Signale ohne Stop-Loss handeln, mit dem Stop beim maximalen Stop-Abstand des Symbols, nur wenn alles andere klar ist.',
          ],
        },
        {
          h: 'Signale lesen',
          items: [
            'Ein Trade braucht ein echtes Setup: einen Einstiegspreis, einen Stop-Loss und einen Take-Profit. BUY NOW oder SELL NOW ohne Preis geht zur Prüfung und wird nie gehandelt.',
            'Verkaufssignale mit einer Fußzeile wie „Money management is key to long term success“ werden wieder richtig gelesen.',
          ],
        },
        {
          h: 'Kanäle',
          items: [
            'Einen Kanal einzurichten ist ein Klick: Pipkite zeigt seine neuesten Signale so, wie es sie liest, und Kopieren starten nutzt dieses Format. Nicht richtig? öffnet das Formatfenster. Format erkennen und Parser-Anfragen finden Sie unter Erweiterte Werkzeuge zeigen.',
            'Kanaleinstellungen unter Signalregeln: ein eigenes Broker-Symbol für den Kanal, die Einstiegsart (auf den Kurs warten, sofort oder Pending-Orders) und eigene Positionsgröße oder Take-Profit.',
            'Broker-Namen wie XAUUSD.m, GOLD# oder US30.cash in den Symbol-Limits erhalten jetzt die passenden Signale, auch von Kanälen, die mehrere Symbole posten.',
            'Ein Kanal, der auf ein Symbol festgelegt ist, handelt nie eine Nachricht für ein anderes Instrument.',
            'Einen Chat abzuhaken pausiert ihn und behält seine Einstellungen.',
          ],
        },
        {
          h: 'MetaTrader und Einstellungen',
          items: [
            'Ein Symbol, das zu den Symbol-Limits hinzugefügt wird, erhält seine Kurse sofort, ohne MetaTrader neu zu verbinden.',
            'Schaltflächen Pipkite-Positionen schließen und Pipkite-Pending-Orders stornieren, nur für das, was Pipkite platziert hat.',
            'Handelszeiten können über Nacht laufen, z. B. 22:00 bis 06:00.',
            'Die Einstellungen zeigen nur, was zu Ihrer Wahl passt, und die Seiten passen ohne seitliches Scrollen in ein kleines Fenster.',
          ],
        },
        {
          h: 'KI-Prüfung',
          items: [
            'Das Urteil sagt jetzt, wie wahrscheinlich ein Signal aufgeht: Die Bewertung ist die geschätzte Chance, dass der Kurs TP1 vor dem Stop-Loss erreicht, gemessen ab Pipkites Einstieg. Gut ab 60 %, Schlecht bei 40 % oder weniger. Ein weit entfernter TP1 bringt mehr, wird aber seltener zuerst erreicht, kann also Schlecht sein.',
            'Ohne MetaTrader-Kurse ist ein Signal bestenfalls Unsicher. Buy-Stop- und Sell-Stop-Orders werden nicht mehr als Schlecht markiert, solange der Kurs vor dem Ausbruch noch auf der anderen Seite des Stops ist.',
          ],
        },
        {
          h: 'Fehlersuche',
          items: [
            'Ein ausführliches Protokoll, standardmäßig aus: Haken Sie in den Einstellungen Ausführliches Protokoll zur Fehlersuche führen an, und Pipkite schreibt jede empfangene Nachricht, was es gelesen hat, warum es gehandelt hat oder nicht, die Orders und die Antworten von MetaTrader in eine Datei auf Ihrem PC, für den Support, wenn etwas schiefgeht. Passwörter, Anmeldecodes und Schlüssel werden nie geschrieben.',
          ],
        },
      ],
      '1.0.5': [
        {
          h: 'Ausführungsregeln',
          items: [
            'Die Symbol-Limits stehen oben auf der Seite: Wählen Sie ein Symbol aus der Liste Ihres Brokers und legen Sie maximalen Spread, Einstiegsabweichung und maximale Lots fest.',
            'Vorgeschlagene Limits für Gold, Silber und die wichtigsten Währungspaare: Klicken Sie auf Vorgeschlagene Limits verwenden, prüfen Sie die Zahlen und speichern Sie dann. Nichts wird gehandelt, bevor Sie speichern.',
          ],
        },
        {
          h: 'Übersicht und Hilfe',
          items: [
            'Der Live-Feed zeigt nur Signale, die angenommen wurden oder noch laufen. Abgelehnte, ignorierte und zurückgehaltene Signale stehen im Verlauf.',
            'Eine kurze Tour auf jeder Seite erklärt beim ersten Öffnen jede Schaltfläche. Die Einstellungen haben Seitentouren erneut zeigen.',
            'Die Karten der Übersicht erklären sich, wenn Sie mit der Maus darüberfahren.',
          ],
        },
        {
          h: 'KI-Prüfung',
          items: [
            'Eine Prüfung pro Signal: Bearbeitet oder wiederholt ein Kanal ein Signal, ohne es zu ändern, zeigt Pipkite das erste Urteil erneut, statt zweimal zu fragen.',
          ],
        },
      ],
      '1.0.4': [
        {
          h: 'Updates',
          items: [
            'Pipkite sagt Ihnen, wenn eine neue Version da ist: Oben im Fenster erscheint eine Leiste. Es prüft bei jedem Start und alle paar Stunden.',
            'Jetzt aktualisieren lädt die neue Version herunter, prüft, dass sie von Pipkite signiert ist, installiert sie und öffnet Pipkite wieder. Ihre Einstellungen und Ihr Verlauf bleiben erhalten, und offene Trades werden nicht angerührt.',
            'Portable Kopien erhalten eine Download-Schaltfläche, die die Release-Seite öffnet.',
            'Installieren Sie diese Version einmal von Hand: 1.0.3 und älter können sich nicht selbst aktualisieren. Spätere Versionen aktualisieren sich aus der App heraus.',
          ],
        },
        {
          h: 'Anleitung',
          items: [
            'Die Anleitung auf der Website erklärt Schritt für Schritt mit einem Beispiel, wie Pipkite ein Signal liest.',
          ],
        },
      ],
      '1.0.3': [
        {
          h: 'Signalformate',
          items: [
            'Format erkennen: Sehen Sie, was jedes Format aus Ihrem eigenen Beispiel und aus den neuen Nachrichten des Kanals liest, und wählen Sie dann eines.',
            'Sechs Formate kommen mit der App: Universal (9 Sprachen; Gold, Forex, Indizes, Krypto), Emoji labels, Comma decimals, Thousands separators, Turkish & Indonesian und Strict labels only.',
            'Pipkite anlernen: Markieren Sie Symbol, Richtung, Einstieg, SL und TPs in einer Nachricht, testen Sie es an neuen Nachrichten und verwenden Sie es dann.',
            'KI nach einem Format fragen: Die KI schlägt Wörter vor, und Sie prüfen das Ergebnis zuerst. Nutzt Pipkites KI oder Ihren eigenen OpenAI-, DeepSeek- oder kompatiblen Schlüssel.',
            'Formate, die andere Pipkite-Nutzer für denselben Kanal erstellt haben, werden aufgelistet, und Sie können Ihres teilen. Das lässt sich in den Einstellungen abschalten.',
            'Liest mehr Layouts: EUR/USD und BTC/USDT, „Stop: 151.90“ als Stop-Loss, Hebel wie „LONG 20x“, TP-Listen getrennt durch / oder Kommas.',
          ],
        },
        {
          h: 'Sicherheit',
          items: [
            'Ein neues oder geändertes Format handelt nicht sofort: Seine Signale erscheinen im Verlauf, bis Sie auf Kopieren starten klicken.',
            'Pending-Orders zu einem Preis weit weg vom Markt (wie 23.50 für 2350) werden als falsch gelesen abgelehnt.',
            'Eine Warnung, wenn Pipkite die neuen Signale eines Kanals nicht mehr lesen kann: Er hat vielleicht sein Layout geändert.',
          ],
        },
        {
          h: 'Anleitungen',
          items: [
            'Ein einfacheres Benutzerhandbuch mit Einrichtungs-Checkliste, einer Tabelle zur Fehlersuche und einem Glossar der Trading-Begriffe.',
          ],
        },
      ],
      '1.0.2': [
        {
          h: 'KI-Prüfung',
          items: [
            'Die KI-Prüfung liest jetzt den Markt: MetaTrader sendet mit jedem Signal die neuesten M1-, M5-, M15-, H1- und H4-Kerzen.',
            'Sie prüft den Trend auf H4, H1 und M15, wo der Kurs zum Einstieg steht, die SL-Größe im Verhältnis zur Volatilität, den Spread und die jüngsten H1-Hochs und -Tiefs.',
            'Ein Signal, dessen Kurs TP1 oder den SL schon überschritten hat, wird als Schlecht markiert.',
            'Klarere Gründe, die wichtigsten zuerst.',
            'Es kommen nur Kurse hinzu: nie Ihre Kontodaten, Chats oder Nachrichten.',
          ],
        },
        {
          h: 'MetaTrader 5',
          items: [
            'Schließen Sie nach dem Update MetaTrader und drücken Sie einmal MetaTrader starten in Pipkite, um den neuen EA zu installieren. Bis dahin liest die Prüfung nur das Signal.',
          ],
        },
        {
          h: 'Übersicht und Parser',
          items: [
            'Erste Schritte braucht eine Zeile, und die Übersicht scrollt auf kleinen Bildschirmen.',
            'Das KI-Urteil steht im Live-Feed neben der Richtung.',
            'Ein angefragter Parser kommt an, während Pipkite läuft (alle 30 Minuten geprüft), ohne Neustart.',
          ],
        },
      ],
      '1.0.1': [
        {
          h: 'MetaTrader 5',
          items: [
            'Findet MetaTrader 5 von jedem Broker (HFM, IC Markets, …), auch portable Installationen und noch nie geöffnete.',
            'MetaTrader nicht in der Liste? Ordner wählen... wählt seinen Ordner und prüft, ob Pipkite damit arbeiten kann. Nach dem Start bestätigt Pipkite, dass MetaTrader wirklich verbunden ist.',
          ],
        },
        {
          h: 'Einrichtung und Parser',
          items: [
            'Sobald die Parser-Anfrage eines Kanals gesendet ist, können Sie die Einrichtung abschließen: Der Parser installiert sich selbst, wenn er fertig ist.',
            'Neuer Signaturschlüssel für Parser: Installieren Sie diese Version, um neue Parser zu erhalten. Parser, die Sie schon haben, funktionieren weiter.',
          ],
        },
        {
          h: 'Lizenzen und Aussehen',
          items: [
            'Lizenzschlüssel beginnen jetzt mit PK- und werden an Ihre E-Mail gesendet.',
            'Optionale E-Mail, wenn eine neue Version da ist.',
            'Pipkite-Logo auf den Verknüpfungen auf dem Desktop und im Startmenü und auf dem Installer.',
          ],
        },
      ],
      '1.0.0': [
        {
          h: 'Ausführung',
          items: [
            'Native C++-Engine, die nie stillschweigend ein Signal verliert, auch unter Last.',
            'Einstieg: auf den Bereich warten, innerhalb einer Toleranz einsteigen oder nur Pending-Orders. BUY zum Ask, SELL zum Bid.',
            'Feste Lots oder Risiko in Prozent, immer abgerundet, Grenzen für Spread und Abweichung, aufgeteilte Ziele, Handelszeiten und Kontolimits.',
            'Dauerhaftes Journal vor jeder Order; unklare Ergebnisse werden abgeglichen, nie blind wiederholt.',
            'Option für erzwungenen Einstieg bei Trades, die knapp am Einstiegsbereich vorbeilaufen.',
            'Das Kopieren ist live, sobald ein MT5-Konto gekoppelt ist; Kopieren pausieren / fortsetzen mit einem Klick (obere Leiste oder Tray).',
          ],
        },
        {
          h: 'Geschwindigkeit',
          items: [
            `Ein Festplattenzugriff pro Order statt vier: Telegram-zu-MT5-Overhead von ${num(L, BENCH.ownOverheadBeforeP50Ms, 1)} ms auf ${num(L, 4.3, 1)} ms gesenkt (Median).`,
            'Einstiegsbereiche reagieren auf jeden Kurs; der EA holt Orders bei Ticks ab und zusätzlich mit seinem 10-ms-Takt.',
            'Hält Windows während des Kopierens wach (optional).',
          ],
        },
        {
          h: 'Parser und Quellen',
          items: [
            'Kopieren aus vielen Kanälen und Gruppen, jeder mit eigenem Parser, eigener Einstiegsregel und eigener Positionsgröße.',
            'Parser werden vom Pipkite-Team gebaut: Fordern Sie einen pro Kanal in der App an, und er kommt als signiertes Update, das ohne Neustart lädt.',
            'Parser verarbeiten Emojis, Markdown, seltsame Striche, arabisch-indische und hochgestellte Ziffern und erkennen Kommentare und Bearbeitungen.',
          ],
        },
        {
          h: 'KI-Prüfung',
          items: [
            'Meinung Gut / Unsicher / Schlecht mit Begründung für jedes Signal, als Rat im Live-Feed angezeigt.',
            'Erste Version: Sie kann sich irren und wird mit der Zeit besser.',
            'Gesendet werden nur die Signalfelder: nie Kontodaten, Chats oder Nachrichtentext.',
          ],
        },
        {
          h: 'Übersicht, Daten und Sicherheit',
          items: [
            'Live-Feed, Karten für Konto- und Kopiergewinn, Equity- und G/V-Diagramme, Latenz-Perzentile.',
            'Lokale Datenbank mit Sicherungen mit Prüfsumme und optionaler Passwortverschlüsselung.',
            'Signierte (ECDSA P-256) Module und Updates, mit DPAPI geschützte Geheimnisse, keine Protokollierung von Zugangsdaten.',
            'Klares dunkles und helles Design, Tooltips auf jeder Schaltfläche, eingebautes Benutzerhandbuch.',
          ],
        },
      ],
    },
  },

  securityThanks: {
    h1: 'Sicherheitsdank',
    lead:
      'Diese Menschen haben ein Sicherheitsproblem in Pipkite gefunden und uns vertraulich gemeldet. Dank ihnen ist jeder, der es nutzt, sicherer.',
    empty:
      'Noch niemand. Finden Sie ein echtes Sicherheitsproblem, melden Sie es vertraulich, und Ihr Name kann der erste hier sein.',
    howTitle: 'Etwas gefunden?',
    how: (policy: string, report: string) =>
      `<p>Lesen Sie die <a href="${policy}">Sicherheitsrichtlinie</a>: Sie sagt, was Sie testen dürfen, und nennt die Regeln. Melden Sie das Problem dann vertraulich auf <a href="${report}">GitHub</a>. Mit Ihrem Einverständnis fügen wir Ihren Namen hier hinzu, sobald es behoben ist.</p>`,
    fixedIn: (version: string) => `Bei einer Sicherheitsprüfung gefunden, behoben in Pipkite ${version}.`,
    showDetails: 'Zeigen, was gefunden wurde',
    findings: {
      'audit-2026-12': [
        'Text aus einem Kanal konnte die Engine anhalten.',
        'Eine fehlerhafte Antwort der KI-Prüfung oder des Update-Servers konnte die Engine anhalten.',
        'Eine Einstellung, zum Beispiel aus einer geteilten Sicherung, konnte Pipkite ein anderes Programm als MetaTrader 5 starten lassen.',
        'Vollständige Sicherungen enthielten den Lizenzschlüssel.',
        'Der Lizenzschlüssel konnte einer Server-Umleitung zu einer anderen Adresse folgen, und einfache http- und file-Adressen wurden akzeptiert.',
      ],
    },
  },
  privacy: {
    breadcrumb: 'Datenschutz',
    h1: 'Datenschutz',
    updated: 'Zuletzt aktualisiert',
    shortTitle: 'Kurz gesagt',
    short:
      'Ihre Trading-Daten, Ihre Telegram-Sitzung und Ihre Broker-Anmeldung bleiben auf Ihrem PC. Die Abschnitte unten erklären, was Online-Funktionen erhalten, auch die Daten, die Sie über den Support der Website teilen. Wir verkaufen keine Daten und nutzen keine Analyse-Dienste Dritter.',
    support: {
      title: 'Supportanfragen',
      html: `<p>Wenn Sie uns über die Website kontaktieren, verwenden wir Ihre E-Mail-Adresse und die Angaben, die Sie teilen, um zu antworten und Ihre Anfrage zu bearbeiten. Teilen Sie nur, was wir zum Helfen brauchen. Halten Sie Passwörter, Lizenzschlüssel und Kontodaten privat.</p>`,
    },
    sections: [
      {
        h: 'Was auf Ihrem PC bleibt',
        html: `<ul>
<li>Signalverlauf, Orders, Einstellungen und Journale, in einer lokalen Datenbank in Ihrem Windows-Profil.</li>
<li>Ihre Telegram-API-ID, Ihr Hash und Ihre Sitzung, verschlüsselt mit Windows DPAPI. Anmeldecodes und Passwörter der zweistufigen Bestätigung werden an Telegram weitergegeben und nie gespeichert.</li>
<li>Ihre Broker-Anmeldung, die in MetaTrader bleibt. Pipkite fragt nie danach.</li>
</ul>`,
      },
      {
        h: 'Lizenzschlüssel',
        html: '<p>Wenn Sie auf dieser Website einen kostenlosen Schlüssel erstellen, speichern wir Ihren Namen, Ihre E-Mail, falls Sie eine angeben, eine zufällige Anfrage-ID, den Schlüssel und wann er ausgestellt wurde. Wir nutzen sie, um Ihren Schlüssel zuzuordnen und, wenn Sie eine E-Mail angegeben haben, Ihnen den Schlüssel sofort zu senden (von support@pipkite.com über Microsoft 365) und Ihnen bei der Wiederherstellung zu helfen.</p>',
      },
      {
        h: 'KI-Prüfung',
        html: '<p>Ist die KI-Prüfung an, sendet die App Symbol, Richtung, Ordertyp, Einstieg, Stop-Loss und Take-Profits des Signals mit Ihrem Lizenzschlüssel. Der Schlüssel wird geprüft, und das Signal und sein Urteil werden mit Ihrem Schlüssel aufbewahrt, damit die KI-Prüfung lernt und besser wird. Ihre Kontonummer, Ihr Kontostand, Ihre Broker-Anmeldung, Chats und Nachrichtentext werden nie gesendet.</p>',
      },
      {
        h: 'Anfragen für eigene Parser',
        html: '<p>Wenn Sie auf „Eigenen Parser anfragen“ klicken, sendet die App ID und Titel des Kanals, Ihre optionale Notiz und bis zu 15 neue Nachrichten dieses Kanals, aus denen Links, @Namen, Telefonnummern und E-Mails entfernt wurden. Sie werden mit Ihrem Lizenzschlüssel gespeichert, damit der Parser gebaut und Ihnen geliefert werden kann.</p>',
      },
      {
        h: 'Formate, die Nutzer teilen',
        html: '<p>Wenn Pipkite einen Kanal prüft (Sie haken ihn an, wählen ihn unter Signalregeln oder öffnen Format erkennen), sendet die App die ID des Kanals mit Ihrem Lizenzschlüssel, um Formate zu finden, die andere Pipkite-Nutzer dafür erstellt haben. Sie können das in den Einstellungen abschalten. Haken Sie „Dieses Format anderen Pipkite-Nutzern dieses Kanals anbieten“ an, sendet die App das Format, den Titel des Kanals und bis zu 10 Beispielnachrichten, aus denen Links, @Namen, Telefonnummern und E-Mails entfernt wurden. Wir speichern sie mit einem Einweg-Hash Ihres Lizenzschlüssels (nicht dem Schlüssel), um zu zählen, wie viele Nutzer jedes Format verwenden. Andere Nutzer sehen das Format, den Kanaltitel und die Beispiele, nie, wer sie geteilt hat.</p>',
      },
      {
        h: 'KI-Hilfe bei Formaten',
        html: '<p>Wenn Sie auf „KI nach einem Format fragen“ klicken, sendet die App bis zu 15 neue Nachrichten dieses Kanals, aus denen Links, @Namen, Telefonnummern und E-Mails entfernt wurden, und die Wörter, die sein Format schon kennt. Mit Pipkites KI gehen sie an unseren Server, der sie ohne Speicherung an unseren KI-Anbieter weitergibt (etwa OpenAI oder DeepSeek); der Anbieter behandelt sie nach seinen eigenen Bedingungen. Nutzen Sie Ihren eigenen KI-Schlüssel, gehen sie direkt von Ihrem PC an den gewählten Anbieter, und der Schlüssel bleibt auf Ihrem PC, verschlüsselt mit Windows DPAPI. Die KI schlägt nur Wörter für ein Format vor: Sie sieht nie Ihr Konto und platziert nie einen Trade.</p>',
      },
      { h: 'Updates', html: '<p>Die App sendet Ihren Lizenzschlüssel, wenn sie nach Updates sucht und sie herunterlädt, damit die richtigen Parser zu Ihnen kommen. Bei jedem Start und danach alle paar Stunden fragt sie außerdem GitHub, welche Pipkite-Version die neueste ist; GitHub sieht dabei Ihre IP-Adresse, wie bei jeder Website. Sonst wird nichts gesendet, auch nicht der Lizenzschlüssel.</p>' },
      {
        h: 'Diese Website',
        html: '<p>Die Seite zählt Seitenaufrufe nach Seite, Sprache und Tag und Download-Klicks nach Installer oder Zip. Der Zähler für Seitenaufrufe nutzt Ihre IP-Adresse für diesen Tag nur im Arbeitsspeicher, um überhöhte Zahlen zu vermeiden. Jeder Download-Klick wird gezählt. Sendet Ihr Browser Global Privacy Control oder Do Not Track, werden Seitenaufrufe nicht gezählt. Ihre Wahl des Designs (hell oder dunkel) wird in Ihrem Browser gespeichert. Unser Hosting-Anbieter kann übliche Server-Protokolle führen.</p>',
      },
      {
        h: 'Pipkite VPS',
        html: '<p>Wenn Sie einen Server bestellen, speichern wir Ihre E-Mail-Adresse, Ihre Bestellung (Paket, Laufzeit, Preis und Zahlungsstatus) sowie Adresse, Benutzernamen und Passwort Ihres Servers, das Passwort verschlüsselt. Wir nutzen sie, um Ihren Server einzurichten, ihn unter Meine Server anzuzeigen, Ihnen seine E-Mails zu senden (bereit, Erinnerungen, Verlängerung) und Ihnen zu helfen. NOWPayments wickelt Ihre Zahlung auf seiner eigenen Seite ab, nach seiner eigenen Datenschutzerklärung, und teilt uns nur den Betrag mit und ob bezahlt wurde. GoVPSFX, das die Server betreibt, erhält von uns keine personenbezogenen Daten. Die Anmeldung setzt ein Cookie, das Sie bis zu 30 Tage angemeldet hält. Anmeldelinks und Sitzungen speichern wir nur als Einweg-Hashes, und sie laufen von selbst ab; um Missbrauch zu verhindern, speichern wir kurz einen schlüsselbasierten Hash Ihrer Netzwerkadresse.</p>',
      },
      {
        h: 'Ihre Wahlmöglichkeiten',
        html: `<ul>
<li>Die App startet ohne Lizenzschlüssel und liest Signale mit ihren eingebauten Formaten; KI-Prüfung, geteilte Formate, eigene Parser und Updates brauchen einen Schlüssel.</li>
<li>Die KI-Prüfung lässt sich unter Ausführungsregeln abschalten.</li>
<li>Sie können den lokalen Verlauf jederzeit in den Einstellungen löschen.</li>
<li>Das Suchen und Teilen von Formaten lässt sich in den Einstellungen unter Signalformate und KI-Hilfe abschalten.</li>
<li>Für Fragen zu Daten, die wir aus Ihrer Lizenz oder einer Supportanfrage haben, oder um eine Löschung zu verlangen, {contact}</li>
</ul>`,
      },
    ],
    contactEmail: (email: string) => `schreiben Sie an <a href="mailto:${email}">${email}</a>.`,
    contactFallback: 'kontaktieren Sie uns über die App.',
    englishPrevails: 'Diese Seite ist eine Übersetzung; bei Abweichungen gilt die englische Fassung.',
  },

  notFound: {
    code: '404',
    title: 'Dieses Signal ließ sich nicht lesen',
    lead: 'Die gesuchte Seite gibt es nicht oder sie wurde verschoben.',
    home: 'Zur Startseite',
    guide: 'Anleitung lesen',
  },
};
