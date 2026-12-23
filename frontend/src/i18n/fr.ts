import { BENCH, DOWNLOADS, VERSION } from '../config';
import type { Dict } from './en';
import { num } from './format';

const L = 'fr' as const;
const ms = num(L, BENCH.ownOverheadP50Ms, 1);
const p95 = num(L, BENCH.ownOverheadP95Ms, 1);

export const fr: Dict = {
  meta: {
    homeTitle: 'Pipkite : copieur de signaux Telegram vers MT5 gratuit',
    homeDesc:
      'Pipkite est une appli Windows gratuite qui copie les signaux de trading Telegram vers MetaTrader 5 en 3 ms environ. Lit la plupart des formats, avec revue IA.',
    downloadTitle: `Télécharger Pipkite ${VERSION} – Copieur Telegram MT5`,
    downloadDesc: `Téléchargez Pipkite ${VERSION} pour Windows 10/11 : un copieur gratuit de signaux Telegram vers MetaTrader 5. Installeur ou zip portable, avec SHA-256.`,
    licenseTitle: 'Clé de licence Pipkite gratuite (sans carte, à vie)',
    licenseDesc:
      'Générez une clé de licence Pipkite gratuite en quelques secondes. Elle n’expire jamais et débloque la revue IA, les formats partagés, les parsers sur mesure et les mises à jour signées.',
    guideTitle: 'Copier les signaux Telegram vers MT5 automatiquement (2026)',
    guideDesc:
      'Guide pas à pas pour copier les signaux Telegram vers MetaTrader 5 : connecter Telegram et MT5, choisir le format de chaque canal, régler le risque, tester sans risque.',
    vpsTitle: 'Pipkite VPS – VPS Windows pour MT5 et la copie Telegram',
    vpsDesc:
      'Un VPS Windows de Pipkite pour copier les signaux Telegram vers MetaTrader 5 jour et nuit. Payez en crypto, il est installé automatiquement et se gère sur pipkite.com.',
    vpsServersTitle: 'Mes serveurs – Pipkite VPS',
    vpsServersDesc: 'Connectez-vous pour voir vos serveurs Pipkite VPS, leurs identifiants et leur date de fin, et pour les redémarrer ou les renouveler.',
    vpsTermsTitle: 'Conditions de Pipkite VPS',
    vpsTermsDesc:
      'Les conditions d’achat et d’utilisation d’un serveur Pipkite VPS : paiement en crypto, livraison, renouvellement, remboursements et usage autorisé.',
    changelogTitle: `Journal des versions Pipkite – Nouveautés ${VERSION}`,
    changelogDesc: `Notes de version de Pipkite, le copieur Telegram vers MT5 gratuit. Dernière version : ${VERSION} : des ordres en attente depuis les idées de trade en anglais et en arabe, et les signaux au marché sans prix d’entrée.`,
    securityThanksTitle: 'Remerciements sécurité – Ceux qui ont rendu Pipkite plus sûr',
    securityThanksDesc:
      'Les personnes qui ont trouvé et signalé en privé des problèmes de sécurité dans Pipkite, le copieur Telegram vers MT5 gratuit, et comment en signaler un vous-même.',
    contactTitle: 'Contacter l’assistance Pipkite',
    contactDesc: 'Contactez l’assistance Pipkite pour une installation, une connexion à Telegram ou MetaTrader 5, ou un problème technique.',
    privacyTitle: 'Confidentialité – Ce que Pipkite collecte et pourquoi',
    privacyDesc:
      'Ce que Pipkite garde sur votre PC, ce que reçoivent les services de licence, de revue IA et de parsers, et ce qui n’est jamais collecté. En clair.',
    notFoundTitle: 'Page introuvable | Pipkite',
    notFoundDesc: 'Cette page n’existe pas. Revenez à Pipkite, le copieur de signaux Telegram vers MT5 gratuit.',
    ogAlt: `Pipkite : signaux Telegram vers MetaTrader 5 en ${ms} ms`,
    appDescription:
      'Application Windows gratuite qui copie les signaux de trading des canaux et groupes Telegram vers MetaTrader 5. Elle lit la plupart des formats de signaux et en apprend de nouveaux à partir d’un exemple ; les signaux sont vérifiés selon vos règles de risque et passés en 3 ms environ.',
    featureList: [
      'Copie automatique des signaux de canaux et groupes Telegram vers MetaTrader 5',
      `Environ ${ms} ms du message Telegram à l’ordre envoyé (médiane, mesurée)`,
      'Formats de signaux intégrés en plusieurs langues, plus des formats appris à partir d’un exemple ou suggérés par l’IA',
      'Revue IA consultative de chaque signal : verdict Bon, Mauvais ou Incertain avec explications',
      'Taille en lots fixes ou en % de risque, plafonds de spread et de slippage, horaires de trading',
      'Attend les zones d’entrée et peut forcer l’entrée si le prix les dépasse de peu',
      'Plusieurs take-profits, objectifs fractionnés',
      'Pause et reprise de la copie en un clic',
      'Journal d’ordres résistant aux pannes avec réconciliation',
      'Tableau de bord des profits et de la latence en direct',
    ],
  },

  common: {
    skip: 'Aller au contenu',
    home: 'Accueil',
    download: 'Télécharger',
    freeKey: 'Clé gratuite',
    downloadWindows: 'Télécharger pour Windows',
    getFreeKey: 'Obtenir une clé gratuite',
    getYourFreeKey: 'Obtenir votre clé gratuite',
    sourceCode: 'Code source sur GitHub',
    copy: 'Copier',
    copied: 'Copié',
    themeToggle: 'Changer de thème',
    openMenu: 'Ouvrir le menu',
    language: 'Langue',
    mainNav: 'Principal',
    mobileNav: 'Mobile',
    breadcrumb: 'Fil d’Ariane',
    onThisPage: 'Sur cette page',
    illustration: 'Illustration',
    homeAria: 'Accueil Pipkite',
  },

  nav: { how: 'Fonctionnement', guide: 'Guide d’installation', vps: 'VPS', faq: 'FAQ', contact: 'Contactez-nous' },

  footer: {
    tagline: 'Copieur gratuit de signaux Telegram vers MetaTrader 5 pour Windows. Lit la plupart des formats, apprend les autres.',
    versionLine: (v: string) => `Version ${v} · Windows 10 / 11, 64 bits`,
    product: 'Produit',
    help: 'Aide',
    features: 'Fonctionnalités',
    performance: 'Performances',
    changelog: 'Journal des versions',
    guide: 'Copier les signaux Telegram vers MT5',
    vps: 'Pipkite VPS',
    myServers: 'Mes serveurs',
    faq: 'FAQ',
    privacy: 'Confidentialité',
    security: 'Politique de sécurité',
    securityThanks: 'Remerciements sécurité',
    riskTitle: 'Avertissement sur les risques.',
    risk: 'Le trading de produits à effet de levier comme le forex et les CFD comporte un risque élevé de perte. Pipkite copie des signaux ; il ne peut garantir ni exécution ni profit, et la revue IA est une première version qui peut se tromper. Testez d’abord sur un compte démo.',
    legal: (year: number) =>
      `© ${year} Pipkite. MetaTrader est une marque de MetaQuotes Ltd. Telegram est une marque de Telegram FZ-LLC. Pipkite n’est affilié à aucune des deux.`,
  },

  hero: {
    badgeNew: 'Nouveau',
    badge: (v: string) => `La version ${v} est sortie. Gratuite pour Windows`,
    title: 'Pipkite copie les signaux Telegram dans MetaTrader 5 en',
    unit: 'ms',
    lead: 'Pipkite lit les canaux que vous choisissez, comprend chaque signal, le vérifie selon vos règles et passe l’ordre dans MT5 avant même que vous ayez déverrouillé votre téléphone.',
    leadStrong: '100 % gratuit.',
    checks: ['Gratuit à vie, sans carte', 'Lit la plupart des formats', 'Pas de droits admin', 'Windows 10 / 11'],
    shotAlt: 'Le tableau de bord Pipkite : connexions, compte et profits, flux en direct et latence',
    cardNow: 'à l’instant',
    aiReview: 'Revue IA',
    good: 'Bon',
    rr: 'chance TP1 68 %',
    orderSent: 'Ordre envoyé à MT5',
    downloadsCount: '{n} téléchargements',
  },

  how: {
    eyebrow: 'Fonctionnement',
    title: 'Du message à l’ordre sans lever le petit doigt',
    lead: 'Plus de copier-coller des prix, plus d’entrées manquées pendant votre sommeil. Voici ce qui se passe quand un signal arrive.',
    step1: '1 · Le message arrive',
    step2: '2 · Compris et vérifié',
    step3: '3 · Ordre dans MetaTrader 5',
    fields: { symbol: 'Symbole', side: 'Sens', entry: 'Entrée', entryNote: 'attente de la zone', sl: 'Stop-loss', tps: 'Take-profits' },
    aiGood: 'IA : Bon',
    checksOk: 'Spread OK · Risque OK',
    volume: 'Volume',
    sent: 'Envoyé',
    illustration: 'Illustration. La taille, les objectifs et l’entrée suivent vos propres règles.',
    setupTitle: 'Une seule configuration, avec un assistant guidé',
    steps: [
      { title: 'Connectez Telegram', text: 'Connectez-vous avec votre propre compte Telegram et cochez les canaux ou groupes à copier. Les codes de connexion ne sont jamais stockés.' },
      { title: 'Connectez MetaTrader 5', text: 'Cliquez sur « Démarrer MetaTrader ». Pipkite installe son Expert Advisor, ouvre votre terminal et s’y associe.' },
      { title: 'Vérifiez les signaux de chaque canal', text: 'Pipkite essaie chaque format sur les derniers messages du canal et montre ses signaux tels qu’il les lit. S’ils sont justes, cliquez sur Lancer la copie. Sinon, choisissez un autre format ou apprenez-le à Pipkite avec un seul signal.' },
      { title: 'Fixez vos règles', text: 'Lots ou % de risque, spread max, horaires, zones d’entrée. La copie démarre dès que MT5 est associé ; pause ou reprise en un clic.' },
    ],
  },

  features: {
    eyebrow: 'Fonctionnalités',
    title: 'Tout ce qu’il faut à un copieur sérieux',
    lead: 'Du C++ natif sous Windows. Pas d’extension de navigateur, pas de relais cloud entre vous et votre courtier, pas d’abonnement.',
    parserTitle: 'Comprend les signaux désordonnés',
    parserText:
      'Emojis, Markdown, chiffres arabes-indiens ou en exposant, tirets bizarres, plusieurs take-profits, de nombreuses langues. Pipkite rattache chaque valeur au texte d’origine et refuse de deviner sur les commentaires, les modifications ou les « TP1 atteint ».',
    legend: { symbol: 'symbole', side: 'sens', label: 'libellé', ignored: 'ignoré' },
    entry: 'entrée',
    valid: 'Valide',
    rangeTitle: 'Attend votre entrée',
    rangeText: 'Pour « buy 4299–4295 », il attend que le prix entre dans la zone, en réagissant à chaque cotation. L’entrée forcée rattrape les trades qui la dépassent de peu.',
    filled: 'exécuté',
    small: [
      { title: 'Exécute selon vos règles', text: 'Lots fixes ou % de risque (toujours arrondi à l’inférieur), plafonds de spread et de slippage, horaires, limites de compte, take-profits fractionnés.' },
      { title: 'Résistant aux pannes', text: 'Chaque ordre est inscrit sur disque avant de partir. Après un plantage ou une coupure, les ordres incertains sont réconciliés, jamais renvoyés à l’aveugle.' },
      { title: 'Pause et reprise en un clic', text: 'La copie tourne dès que MT5 est associé. Un clic stoppe immédiatement les nouveaux trades et les relance aussi vite. La pause ne ferme jamais les positions ouvertes.' },
      { title: 'Apprend de nouveaux formats', text: 'Aucun format ne convient à un canal ? Marquez les parties d’un signal, ou laissez l’IA suggérer un format, puis vérifiez-le sur les messages récents. Ou demandez un parser sur mesure à notre équipe.' },
    ],
    dashTitle: 'Un tableau de bord qui dit la vérité',
    dashText:
      'Solde, équité, P/L latent et réalisé net de frais, un flux en direct des signaux copiés, et les percentiles de latence mesurés sur votre propre PC. Les données du courtier font foi.',
    equity: 'Équité',
    floating: 'P/L latent',
    latency: 'Latence p95',
  },

  speed: {
    eyebrow: 'Vitesse',
    title: 'Mesuré, pas promis.',
    leadHtml: `En copy trading, chaque milliseconde a un prix. Tout le trajet de Pipkite, du message Telegram jusqu’à l’ordre envoyé à votre courtier, tourne en code natif avec une seule écriture durable, et prend environ <strong>${ms} ms</strong>.`,
    proof: 'Inutile de nous croire sur parole : le tableau de bord affiche en direct les percentiles de latence mesurés sur votre PC.',
    stats: [
      { label: 'Telegram → envoi MT5', note: `temps propre à Pipkite, médiane (p95 ${p95} ms)` },
      { label: 'Pour lire un signal', note: `temps d’analyse médian, p95 ${num(L, BENCH.parseP95Us, 1)} µs` },
      { label: 'Signaux par seconde', note: 'débit du parser hors ligne' },
      { label: 'Écriture disque par ordre', note: `contre ${BENCH.flushesBefore} avant, toujours sans perte` },
    ],
    chartTitle: 'Message Telegram → ordre envoyé à MT5',
    chartSub: 'Médiane, en millisecondes. Plus court = mieux.',
    fastest: 'Le plus rapide testé',
    rowUs: 'Pipkite 1.0',
    rowBefore: 'Avant optimisation',
    improvementStrong: '3,6× plus rapide que notre première version.',
    improvement: 'Une écriture disque par ordre au lieu de quatre, les écritures critiques passent en priorité, et les zones d’entrée réagissent à chaque cotation au lieu d’un minuteur de 100 ms.',
    reference: `Machine de référence : ${BENCH.machine}, build Release, journal durable activé. La livraison Telegram, votre courtier et votre réseau ajoutent leur propre délai.`,
  },

  ai: {
    exampleLabel: 'Exemple de revue IA',
    reasons: ['Environ 68 % de chances d’atteindre le TP1 avant le stop-loss', 'La tendance va dans le sens de cet ACHAT (H4, H1 et M15 haussiers)', 'Stop-loss et objectifs du bon côté, dans l’ordre'],
    good: 'Bon',
    eyebrow: 'IA incluse',
    title: 'Un second avis sur chaque signal, gratuitement',
    lead: 'Le backend IA de Pipkite tourne déjà. Rien à installer, aucune clé d’API à acheter : ajoutez votre clé de licence gratuite et chaque signal reçoit un second avis.',
    points: [
      { title: 'Des verdicts clairs et expliqués', text: 'La chance estimée que le prix atteigne le TP1 avant le stop-loss : Bon à partir de 60 %, Mauvais à 40 % ou moins, avec les raisons.' },
      { title: 'Un conseil, pas un ordre', text: 'Le verdict s’affiche à côté de chaque signal dans le flux en direct pour vous aider à juger un fournisseur. Activez-le ou non dans Règles d’exécution.' },
      { title: 'Seuls le signal et les prix du marché', text: 'Symbole, sens, entrée, SL et TP, plus les bougies de prix récentes de ce symbole. Jamais votre compte, votre solde, vos identifiants courtier, vos discussions ni le texte des messages. Les signaux sont conservés pour aider l’IA à apprendre.' },
    ],
    warnStrong: 'Encore jeune : l’IA peut se tromper.',
    warn: 'C’est une estimation tirée des distances du signal et du marché : elle peut se tromper, et son score est une chance, pas une promesse de gain. Nous l’améliorons à chaque version ; prenez-la comme un second avis, jamais comme une garantie.',
  },

  screens: {
    eyebrow: 'Aperçu',
    title: 'Clair, calme et facile à lire',
    lead: 'Thèmes sombre et clair (changez le thème de ce site pour voir les deux), une info-bulle sur chaque bouton et un guide complet intégré.',
    tablist: 'Écrans de l’application',
    screenAlt: (label: string, text: string) => `Écran ${label} de Pipkite. ${text}`,
    items: {
      dashboard: { label: 'Tableau de bord', text: 'Connexions, compte et profits, flux en direct et latence, sur un seul écran.' },
      history: { label: 'Historique', text: 'Chaque message, comment il a été lu et ce qui a été fait, avec la raison. Export CSV ou JSON.' },
      metatrader: { label: 'MetaTrader', text: 'Lancez MT5 avec l’EA, validez l’association et choisissez le symbole de chaque canal.' },
      'execution-policy': { label: 'Règles d’exécution', text: 'Taille, take-profits, timing et limites. Chaque option a un « ? » qui l’explique.' },
      'signal-rules': { label: 'Formats', text: 'Ce que Pipkite lit dans chaque canal, et Lancer la copie en un clic. Choisissez un autre format ou apprenez-en un s’il ne lit pas juste.' },
    },
    note: 'Les écrans montrent l’interface anglaise ; l’application existe aussi en français, espagnol, allemand et russe.',
  },

  free: {
    eyebrow: 'Tarif',
    title: 'Gratuit. Ni essai, ni freemium.',
    lead: 'Pas d’abonnement, pas de carte, pas d’offre « pro » qui cache le meilleur. Téléchargez, obtenez votre clé gratuite et profitez de tout.',
    price: '0 €',
    forever: 'pour toujours',
    included: [
      'L’application complète, sans limite',
      'Canaux et signaux Telegram illimités',
      'Des formats pour tous vos canaux',
      'Revue IA de chaque signal',
      'Mises à jour automatiques signées',
      'Tableau de bord des profits et de la latence',
    ],
    privacyEyebrow: 'Confidentialité et sécurité',
    privacyTitle: 'Gratuit ne veut pas dire que vous êtes le produit',
    privacy: [
      { title: 'Vos données restent sur votre PC', text: 'Historique, réglages et journaux sont dans une base locale. Les secrets sont chiffrés avec Windows DPAPI.' },
      { title: 'Jamais vos mots de passe courtier', text: 'Vos identifiants courtier restent dans MetaTrader. Pipkite ne les demande jamais.' },
      { title: 'Modules et mises à jour signés', text: 'Chaque module de parser et chaque version sont signés ECDSA et vérifiés avant chargement.' },
    ],
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Vos questions, nos réponses',
    leadHtml:
      'Vous débutez ? Lisez le <a href="/telegram-to-mt5-copier">guide pas à pas</a>. L’application inclut aussi un guide complet avec des captures de chaque écran.',
    items: [
      {
        q: 'Qu’est-ce que Pipkite ?',
        a: `Pipkite est une application Windows gratuite qui copie les signaux de trading des canaux et groupes Telegram vers MetaTrader 5. Elle lit chaque nouveau message, trouve le symbole, le sens, l’entrée, le stop-loss et les take-profits, les vérifie selon vos règles de risque et passe l’ordre dans votre propre terminal MT5 en ${ms} ms environ. Une revue IA facultative donne un second avis sur chaque signal.`,
      },
      {
        q: 'Pipkite est-il vraiment gratuit ?',
        a: 'Oui. L’application, les formats, la revue IA et les mises à jour sont gratuits, sans abonnement, sans essai et sans carte. La clé de licence est gratuite aussi ; elle identifie votre installation auprès des services en ligne (IA, formats partagés, parsers sur mesure, mises à jour).',
      },
      {
        q: 'Comment copier automatiquement les signaux Telegram vers MT5 ?',
        a: 'Installez Pipkite, connectez-vous avec votre compte Telegram et cochez les canaux à copier, cliquez sur « Démarrer MetaTrader » pour attacher l’Expert Advisor de Pipkite et validez l’association, puis réglez votre taille de lot ou votre % de risque. Chaque canal montre ses derniers signaux tels que Pipkite les lit : s’ils sont justes, cliquez sur « Lancer la copie ». Dès lors, les nouveaux signaux sont passés dans MT5 tout seuls. Mettez en pause ou reprenez la copie en un clic.',
      },
      {
        q: 'Quelle est sa vitesse, honnêtement ?',
        a: `La part propre à Pipkite, entre le moment où Telegram transmet le message et l’envoi de l’ordre à MT5, prend environ ${ms} ms (médiane) sur le PC de référence. La livraison Telegram, votre courtier et votre connexion ajoutent leur propre délai. Le tableau de bord affiche la latence mesurée sur votre machine.`,
      },
      {
        q: 'Est-ce compatible avec mon courtier ?',
        a: 'Pipkite passe les ordres via un Expert Advisor dans votre propre terminal MetaTrader 5 de bureau sous Windows : il fonctionne donc avec les courtiers sur lesquels vous tradez dans MT5. Vos identifiants restent dans MetaTrader. Associez chaque symbole de canal (par exemple GOLD) au nom utilisé par votre courtier (par exemple XAUUSD).',
      },
      { q: 'Est-ce compatible avec MetaTrader 4 ?', a: 'Non. Pipkite prend en charge MetaTrader 5 uniquement.' },
      {
        q: 'Peut-il copier depuis des canaux et groupes privés ?',
        a: 'Oui. Pipkite se connecte à Telegram en votre nom : il peut lire tout canal ou groupe dont votre compte est membre, y compris privé. Seuls les messages reçus après la connexion sont copiés ; l’historique ne devient jamais des ordres.',
      },
      {
        q: 'Puis-je l’essayer sans risquer d’argent ?',
        a: 'Oui. Connectez d’abord un compte MT5 démo : la copie fonctionne exactement pareil, sans rien en jeu. L’assistant propose aussi une étape « Test a sample » qui montre ce que Pipkite lit dans un message collé, sans rien envoyer. La copie est active dès que MT5 est associé, et la pause stoppe aussitôt les nouveaux trades.',
      },
      {
        q: 'Dois-je configurer ou écrire un parser ?',
        a: 'Non. Pipkite inclut des formats qui lisent la plupart des signaux (plusieurs langues, émojis, fourchettes d’entrée, plusieurs TP). Quand vous cochez un canal, Pipkite essaie chaque format sur ses messages récents, y compris les formats créés par d’autres utilisateurs de Pipkite pour ce même canal, et montre ses signaux tels que le meilleur les lit. Si aucun ne les lit correctement, marquez les éléments d’un signal pour l’apprendre à Pipkite, ou laissez l’IA proposer un format, puis vérifiez-le sur les messages récents. Vous pouvez toujours demander un parser sur mesure à l’équipe Pipkite. Un canal n’est copié qu’une fois ses premiers signaux vérifiés et « Lancer la copie » cliqué.',
      },
      {
        q: 'La revue IA a-t-elle toujours raison ?',
        a: 'Non. Elle estime la chance que le prix atteigne le TP1 avant le stop-loss : d’abord d’après les distances du signal (un TP1 deux fois plus proche que le stop est atteint en premier environ deux fois sur trois), puis un peu d’après la tendance en H4, H1 et M15 ; un TP1 et un stop proches l’un de l’autre par rapport aux variations d’une minute la rapprochent de 50 %. Bon signifie 60 % ou plus, Mauvais 40 % ou moins. C’est une estimation, pas une promesse de gain, affichée comme un conseil à côté de chaque signal, et nous l’améliorons avec le temps.',
      },
      {
        q: 'L’IA voit-elle mon compte ?',
        a: 'Non. Seuls les champs du signal sont envoyés (symbole, sens, type d’ordre, entrée, stop-loss et take-profits), plus les bougies de prix publiques récentes de ce symbole (M1 à H4) pour que la revue lise le marché. Jamais votre numéro de compte, votre solde, vos identifiants courtier, vos discussions ni le texte des messages. Le signal et son verdict sont conservés avec votre clé de licence pour aider l’IA à apprendre.',
      },
      {
        q: 'Quelles langues sont prises en charge ?',
        a: 'Ce site est disponible en anglais, français, espagnol, allemand, russe et arabe. L’application Pipkite est en anglais, français, espagnol, allemand et russe ; elle suit la langue de Windows, et vous pouvez la changer dans Paramètres > Langue. Les signaux peuvent être en plusieurs langues : le format Universal lit l’anglais, le français, l’allemand, l’italien, l’espagnol, le portugais, l’arabe, le persan et le russe, un autre lit le turc et l’indonésien, et vous pouvez apprendre à Pipkite n’importe quel autre.',
      },
      {
        q: 'Mon PC doit-il rester allumé ?',
        a: 'Oui. Pipkite et MetaTrader tournent sur votre PC Windows : la veille, l’arrêt ou un terminal MT5 fermé suspendent la copie. Pipkite peut garder Windows éveillé pendant la copie ; pour copier 24 h/24, utilisez un VPS Windows.',
        link: { path: '/vps', text: 'Obtenir un VPS Windows chez Pipkite' },
      },
      {
        q: 'Windows affiche un avertissement SmartScreen. Est-ce normal ?',
        a: 'Cette première version n’est pas encore signée avec un certificat payant, donc Windows peut vous avertir. Choisissez « Informations complémentaires → Exécuter quand même ». Vous pouvez vérifier le fichier avec la somme SHA-256 de la page de téléchargement.',
      },
    ],
  },

  contact: {
    lead: 'Envoyez-nous un message. Nous vous répondrons par e-mail.',
    troubleshooting: 'Guide de dépannage',
    name: 'Nom',
    optional: '(facultatif)',
    email: 'Adresse e-mail',
    category: 'Type de problème',
    select: 'Choisir une catégorie',
    categories: {
      INSTALLATION: 'Installation', LICENSE: 'Clé de licence', CONNECTION: 'Telegram ou MetaTrader',
      TECHNICAL: 'Problème technique', OTHER: 'Autre',
    },
    message: 'Décrivez le problème',
    submit: 'Envoyer la demande',
    useEmail: 'Contactez-nous à l’adresse e-mail indiquée sur cette page.',
    received: 'Demande reçue',
    receivedNote: 'Conservez cette référence. Notre équipe pourra répondre à l’adresse e-mail que vous avez indiquée.',
    reference: 'Numéro de référence',
    sendAnother: 'Envoyer une autre demande',
    status: {
      sending: 'Envoi de votre demande…',
      failed: 'Nous n’avons pas pu confirmer votre demande. Réessayez de l’envoyer.',
      limited: 'Trop de demandes ont été envoyées. Réessayez plus tard.',
      invalid: 'Vérifiez les champs et réessayez.',
      verification: 'La vérification n’a pas abouti. Réessayez.',
    },
  },

  ideas: {
    title: 'Faites évoluer Pipkite',
    lead: 'Une fonctionnalité vous manque, ou une idée pour améliorer Pipkite ? Proposez-la sur GitHub. Nous lisons chaque demande et intégrons les meilleures dans les prochaines versions.',
    suggest: 'Proposer une idée',
  },
  cta: {
    title: 'Ne ratez plus d’entrées. Copiez en quelques millisecondes.',
    lead: 'Téléchargement gratuit, clé gratuite et assistant de configuration guidé.',
  },

  donate: {
    title: 'Soutenir Pipkite',
    nav: 'Faire un don',
    lead: 'Aidez-nous à garder Pipkite gratuit, à améliorer l’expérience et à construire la suite.',
    optional: ['100 % facultatif', 'Chaque contribution compte'],
    coins: {
      btc: { name: 'Bitcoin', network: 'Réseau principal Bitcoin' },
      sol: { name: 'Solana', network: 'Réseau principal Solana' },
      eth: { name: 'Ethereum', network: 'Réseau principal Ethereum' },
    },
    send: 'Envoyez la cryptomonnaie indiquée sur le réseau correspondant. Vérifiez l’adresse complète dans votre portefeuille avant de confirmer.',
    address: 'Adresse de réception',
    copy: 'Copier l’adresse',
    copyFailed: 'Le presse-papiers est indisponible. Sélectionnez et copiez l’adresse ci-dessus.',
    openWallet: 'Ouvrir dans le portefeuille',
    qr: (coin: string) => `Code QR de l’adresse ${coin} de Pipkite`,
    scan: 'Afficher le code QR',
    public: 'Les transferts sont inscrits sur une blockchain publique.',
    comingSoon: 'Adresse du portefeuille bientôt disponible',
    notYet: 'Pas encore disponible',
    banner: {
      before: 'Chaque soutien fait la ',
      accent: 'différence',
      after: '',
      text: 'Votre soutien aide à maintenir le service et à financer les prochaines améliorations.',
      button: 'Soutenir Pipkite',
      note: ['Don facultatif', 'Merci de soutenir un logiciel indépendant'],
    },
  },

  download: {
    breadcrumb: 'Télécharger',
    h1: 'Téléchargez le copieur Telegram vers MT5 gratuit',
    sub: (v: string) => `Pipkite ${v} pour Windows 10 et 11. Sortie le`,
    whatsNew: 'Nouveautés',
    installer: { title: 'Installeur', badge: 'Recommandé', text: 'S’installe pour vous seul, sans droits administrateur. Ajoute un raccourci au menu Démarrer et le guide utilisateur.' },
    portable: { title: 'Zip portable', text: 'Décompressez où vous pouvez écrire et lancez Pipkite.Launcher.exe. Rien n’est installé.' },
    sha: 'SHA-256',
    checkHint: 'Vérifier un téléchargement dans PowerShell :',
    stepsTitle: 'Prêt en trois étapes',
    steps: [
      { title: 'Lancez l’installeur', text: `Ouvrez ${DOWNLOADS.installer.name}. Si SmartScreen apparaît, choisissez « Informations complémentaires → Exécuter quand même ».` },
      { title: 'Ajoutez votre clé gratuite', text: 'L’assistant d’accueil demande votre clé de licence. Collez-la et cliquez sur « Valider et enregistrer ».' },
      { title: 'Suivez l’assistant', text: 'Connectez Telegram, lancez MetaTrader, choisissez vos canaux et leur format, puis testez un signal.' },
    ],
    noKey: 'Pas encore de clé ? Obtenez-en une gratuitement',
    reqTitle: 'Configuration requise',
    req: [
      'Windows 11 ou Windows 10 22H2, 64 bits',
      '2 cœurs ou plus, 4 Go de RAM, SSD recommandé',
      'MetaTrader 5, connecté à votre courtier',
      'Un compte Telegram',
      '.NET Framework 4.8 (inclus dans Windows 10/11)',
    ],
    reqNote: 'La veille, l’arrêt ou un terminal MT5 fermé suspendent la copie. Pour copier 24 h/24, utilisez un VPS Windows. L’application est en anglais, français, espagnol, allemand et russe.',
    vpsLink: 'Obtenir un VPS Windows chez Pipkite',
  },

  license: {
    breadcrumb: 'Clé de licence gratuite',
    h1: 'Votre clé, gratuite et à vie',
    lead: 'Aucun paiement, aucune carte. La clé relie votre installation aux services en ligne de Pipkite :',
    unlocks: ['Revue IA de chaque signal', 'Formats partagés par d’autres utilisateurs et aide de l’IA pour les formats', 'Parsers sur mesure et mises à jour automatiques signées'],
    skipHtml: 'L’application s’ouvre sans clé et lit les signaux avec ses formats intégrés, mais la revue IA, les formats partagés, les parsers sur mesure et les mises à jour en ont besoin. Ajoutez-la dans l’assistant d’accueil ou plus tard dans <strong>Paramètres → IA et licence</strong>.',
    name: 'Votre nom',
    namePh: 'Jeanne Trader',
    email: 'E-mail',
    nameOpt: "(facultatif)",
    emailPh: 'vous@exemple.com',
    submit: "Recevoir ma clé gratuite par e-mail",
    generating: "Envoi…",
    detailsUse: "Nous utilisons votre e-mail uniquement pour vous envoyer votre clé et, si vous cochez la case, les nouveautés.",
    privacy: 'Confidentialité',
    ready: "Consultez votre boîte mail",
    updates: "Me prévenir par e-mail quand une nouvelle version de Pipkite sort",
    updatesHint: "Quelques e-mails par an au maximum. Désinscription en un clic.",
    emailSentHtml: "Nous avons envoyé votre clé de licence gratuite à <strong></strong>. Si elle n’arrive pas d’ici quelques minutes, vérifiez vos spams.",
    done: 'Terminé',
    afterHtml: [
      "Ouvrez l’e-mail de Pipkite et copiez votre clé.",
      'Ouvrez Pipkite (ou <a href="/download">téléchargez-le</a>).',
      'Collez la clé dans l’assistant d’accueil, ou dans Paramètres → IA et licence.',
      'Cliquez sur <strong>Valider et enregistrer</strong>. Le statut passe au vert.',
    ],
    errors: {
      name: 'Veuillez saisir votre nom.',
      email: "Veuillez saisir une adresse e-mail valide. Nous y envoyons votre clé.",
      bad: 'Vérifiez vos informations et réessayez.',
      rate: 'Trop de demandes. Patientez une minute et réessayez.',
      server: 'Le service de licence rencontre un problème. Réessayez dans un instant.',
      mail: "Nous n’avons pas pu envoyer l’e-mail. Vérifiez l’adresse et réessayez.",
      unexpected: 'Le service de licence a renvoyé une réponse inattendue.',
      network: 'Impossible de joindre le service de licence. Vérifiez votre connexion et réessayez.',
    },
  },

  guide: {
    breadcrumb: 'Guide Telegram vers MT5',
    h1: 'Comment copier automatiquement les signaux Telegram vers MetaTrader 5',
    lead: 'Un guide complet et pratique : d’un signal publié dans un canal Telegram à un ordre dans votre terminal MT5, sans recopier les prix à la main.',
    updated: 'Mis à jour le',
    by: 'Par l’équipe Pipkite',
    readTime: '7 min de lecture',
    shortTitle: 'En bref',
    short: `Pour copier automatiquement les signaux Telegram vers MT5, installez un copieur Telegram vers MT5 comme Pipkite, connectez-vous avec votre compte Telegram, choisissez les canaux à copier, attachez l’Expert Advisor du copieur à votre terminal MetaTrader 5, choisissez le format de signal de chaque canal et réglez votre taille de lot ou votre % de risque. Chaque nouveau signal est alors lu et passé en ordre tout seul, en ${ms} ms environ. Un clic met la copie en pause ou la reprend.`,
    figures: {
      metatrader: { alt: 'Écran MetaTrader de Pipkite avec la liste des terminaux, le bouton Démarrer MetaTrader et l’état de l’association', caption: 'L’écran MetaTrader : lancer le terminal, valider l’association, associer les symboles.' },
      'signal-rules': { alt: 'Écran Règles des signaux de Pipkite avec les canaux et les derniers signaux du canal sélectionné tels que Pipkite les lit', caption: 'Règles des signaux : ce que Pipkite lit dans chaque canal.' },
      'execution-policy': { alt: 'Écran Règles d’exécution de Pipkite avec la taille de position, les take-profits et le timing', caption: 'Règles d’exécution : quelle taille, quels objectifs et quand ne pas trader.' },
    },
    sections: [
      {
        id: 'what-is',
        title: 'Qu’est-ce qu’un copieur Telegram vers MT5 ?',
        html: `<p>Un copieur Telegram vers MT5 est un logiciel qui surveille des canaux ou groupes Telegram et transforme chaque signal de trading en ordre dans MetaTrader 5. Un signal comme « GOLD BUY 4299–4295, SL 4282, TP 4307 » est lu, le symbole, le sens, l’entrée, le stop-loss et les take-profits sont extraits, vos propres règles fixent la taille, et l’ordre part chez votre courtier via MT5.</p>
<p>Copier à la main est lent et source d’erreurs : le temps de déverrouiller votre téléphone, de lire le message et de saisir l’ordre, le prix a souvent bougé. Un copieur supprime ce délai et les fautes de frappe, et continue de travailler pendant que vous dormez.</p>
<p>Pipkite est un copieur Telegram vers MT5 gratuit pour Windows 10 et 11. Ce guide l’installe et le configure de bout en bout.</p>`,
      },
      {
        id: 'need',
        title: 'Ce qu’il vous faut',
        html: `<ul>
<li>Un PC Windows 10 (22H2) ou Windows 11, 64 bits, avec 4 Go de RAM. Un <a href="/vps">VPS Windows</a> convient pour copier 24 h/24.</li>
<li>MetaTrader 5 (version bureau) connecté à votre courtier. Un compte démo est idéal pour le premier essai.</li>
<li>Votre compte Telegram, membre des canaux ou groupes que vous voulez copier.</li>
<li>Un API ID et un hash Telegram gratuits sur <code>my.telegram.org</code> (une minute).</li>
<li>Pipkite et une <a href="/license">clé de licence gratuite</a> pour la revue IA, les formats partagés, les parsers sur mesure et les mises à jour.</li>
</ul>`,
      },
      {
        id: 'step-1',
        title: 'Étape 1 : installer Pipkite',
        html: `<p><a href="/download">Téléchargez l’installeur</a> et lancez-le. Il s’installe pour votre seul utilisateur Windows, sans droits administrateur. Si Windows SmartScreen apparaît, choisissez <strong>Informations complémentaires → Exécuter quand même</strong> ; vous pouvez vérifier le fichier avec la somme SHA-256 de la page de téléchargement. Au premier lancement, un court assistant vous guide à travers chaque étape ci-dessous, avec un statut en direct pour chacune. L’application suit la langue de Windows (français, anglais, espagnol, allemand ou russe).</p>`,
      },
      {
        id: 'step-2',
        title: 'Étape 2 : connecter Telegram',
        html: `<ol>
<li>Allez sur <code>my.telegram.org</code>, ouvrez <strong>API development tools</strong> et copiez l’API ID et l’API hash.</li>
<li>Collez-les dans Pipkite et cliquez sur <strong>Enregistrer les identifiants</strong>. Ils sont chiffrés sur votre PC avec Windows DPAPI et jamais journalisés.</li>
<li>Saisissez votre numéro, cliquez sur <strong>Envoyer le code</strong> et tapez le code reçu de Telegram (et votre mot de passe en deux étapes si vous en avez un).</li>
<li>Cochez les canaux et groupes à copier : chacun est ajouté dès que vous le cochez. Les canaux privés fonctionnent aussi, tant que votre compte en est membre.</li>
</ol>
<p>Seuls les messages reçus après la connexion sont copiés. L’historique ne devient jamais des ordres.</p>`,
      },
      {
        id: 'step-3',
        title: 'Étape 3 : connecter MetaTrader 5',
        figure: 'metatrader',
        html: `<ol>
<li>Dans l’écran <strong>MetaTrader</strong>, choisissez votre terminal et cliquez sur <strong>Démarrer MetaTrader</strong>. Pipkite installe son Expert Advisor, ouvre MT5 avec l’EA sur un graphique et active les réglages nécessaires. Il demande d’abord.</li>
<li>Connectez-vous à votre courtier dans MetaTrader comme d’habitude. Pipkite ne demande jamais votre mot de passe courtier.</li>
<li>De retour dans Pipkite, cliquez sur <strong>Approuver l’appairage</strong> et tapez votre numéro de compte pour confirmer. Associez d’abord un <strong>compte démo</strong> : dès qu’un compte est associé, la copie est active.</li>
<li>Associez le symbole de chaque canal au nom utilisé par votre courtier, par exemple « GOLD » à « XAUUSD ».</li>
</ol>`,
      },
      {
        id: 'step-4',
        title: 'Étape 4 : choisir le format de chaque canal',
        figure: 'signal-rules',
        html: `<p>Chaque fournisseur écrit ses signaux à sa façon. Pipkite doit connaître le <em>format</em> de chaque canal avant de pouvoir le copier.</p>
<ol>
<li>Cochez un canal dans <strong>Sources Telegram</strong>, ou sélectionnez-le dans <strong>Règles des signaux</strong>. Pipkite essaie chaque format sur les derniers messages du canal, y compris les formats créés par d’autres utilisateurs de Pipkite pour ce canal, et montre ses signaux tels que le meilleur les lit : sens, symbole, entrée, SL et TP.</li>
<li>S’ils sont bien lus, cliquez sur <strong>Lancer la copie</strong>.</li>
<li>Pas juste ? Cliquez sur <strong>Pas correct ?</strong> pour voir ce que lit chaque format et en choisir un autre, marquez le symbole, le sens, l’entrée, le SL et les TP d’un signal pour l’apprendre à Pipkite, ou cliquez sur <strong>Demander un format à l’IA</strong>. Vérifiez le résultat sur les messages récents avant de l’utiliser.</li>
<li>Toujours bloqué ? Cochez <strong>Afficher les outils avancés</strong> et cliquez sur <strong>Demander un parseur sur mesure</strong> : l’équipe Pipkite en crée un, qui s’installe tout seul sans redémarrage.</li>
</ol>
<p>Rien n’est copié avant que vous cliquiez sur <strong>Lancer la copie</strong>. Un format choisi ou appris dans la fenêtre des formats l’attend aussi ; d’ici là, les signaux du canal apparaissent dans Historique avec ce que Pipkite aurait fait.</p>`,
      },
      {
        id: 'how-it-reads',
        title: 'Comment Pipkite lit un signal',
        html: `<p>Pipkite ne devine jamais. Chaque nouveau message passe par les mêmes quatre étapes, et seul un message dont chaque partie est claire peut devenir un trade. Voici un signal typique et ce que Pipkite en lit :</p>
<div class="sig-demo"><p class="sig-msg" dir="ltr"><span class="sig-symbol">GOLD</span> <span class="sig-side">BUY</span> <span class="sig-price">4299 – 4295</span><br><span class="sig-label">🛑 SL</span> <span class="sig-price">4282</span><br><span class="sig-label">🎯 TP1</span> <span class="sig-price">4307</span> <span class="sig-label">TP2</span> <span class="sig-price">4320</span><br><span class="sig-skip">Good luck traders 🚀</span></p><p class="sig-legend">Bleu : symbole · Vert : achat ou vente · Orange : libellés · Gris : prix · Barré : ignoré</p><dl class="sig-read"><dt>Symbole</dt><dd>XAUUSD (le canal a écrit GOLD)</dd><dt>Sens</dt><dd>Achat</dd><dt>Entrée</dt><dd>entre 4295 et 4299 (Pipkite attend que le prix y arrive)</dd><dt>Stop-loss</dt><dd>4282</dd><dt>Take-profits</dt><dd>4307 et 4320</dd><dt>Ignoré</dt><dd>« Good luck traders 🚀 »</dd></dl></div>
<ol>
<li><strong>Nettoyer.</strong> Les emojis, le texte en gras, les lettres stylisées comme 𝐆𝐎𝐋𝐃, les tirets inhabituels et les chiffres comme ٤٢٩٩ ou ⁴²⁹⁹ deviennent du texte simple. Pipkite retient d’où vient chaque valeur, pour que vous voyiez toujours quels mots il a lus.</li>
<li><strong>Trouver les parties.</strong> Le <em>format</em> du canal dit quel mot veut dire quoi : achat et vente (BUY, ACHAT, COMPRA, شراء et d’autres), des libellés comme SL, TP ou 🎯, et des noms comme GOLD pour XAUUSD. L’entrée est un prix ou une fourchette ; NOW / market peut s’y ajouter pour entrer tout de suite.</li>
<li><strong>Vérifier que c’est cohérent.</strong>
<ul>
<li>Le symbole, le sens, un prix d’entrée, le stop-loss et un take-profit doivent tous être présents. Un BUY NOW sans prix n’est pas un setup. Seul le stop-loss peut manquer, si vous l’autorisez dans Règles d’exécution : Pipkite le place alors à votre distance de stop maximale.</li>
<li>Deux valeurs différentes pour la même chose ne sont jamais devinées : le message passe en À vérifier.</li>
<li>Les prix doivent tenir debout : pour un achat, le stop-loss est sous l’entrée et les objectifs au-dessus ; pour une vente, l’inverse. Un prix d’ordre en attente loin du marché du jour (comme 23.50 pour 2350) est refusé comme mal lu, tout comme un stop-loss ou un objectif à moins de la moitié ou à plus du double de l’entrée (un stop écrit en pips, comme « SL 30 pips », n’est pas non plus un prix).</li>
<li>Les questions, la discussion et les résultats comme « TP1 atteint » ne sont pas des signaux. Un message modifié n’ouvre jamais un second trade.</li>
</ul></li>
<li><strong>Décider.</strong> <strong>Signal</strong> : tout est clair, le trade passe à vos règles. <strong>À vérifier</strong> : il manque quelque chose ou c’est flou, il apparaît dans l’historique et n’est jamais tradé. <strong>Ignoré</strong> : ce n’est pas un trade.</li>
</ol>
<p><strong>D’où vient le format d’un canal.</strong> Choisissez un des formats inclus dans Pipkite, apprenez-en un en marquant les parties d’un message, laissez l’IA en suggérer un, utilisez celui qu’un autre utilisateur de Pipkite a créé pour ce canal, ou demandez un parser sur mesure à l’équipe Pipkite. Quel que soit votre choix, vous le vérifiez d’abord sur les messages du canal, et un nouveau format ne trade qu’après un clic sur <strong>Lancer la copie</strong>.</p>
<p><strong>Après la lecture.</strong> Un Signal passe ensuite par vos règles (taille de lot, spread, horaires et le reste), son symbole est associé au nom utilisé par votre courtier, puis l’ordre est envoyé à MetaTrader 5.</p>`,
      },
      {
        id: 'step-5',
        title: 'Étape 5 : fixer vos règles de risque',
        figure: 'execution-policy',
        html: `<ul>
<li><strong>Taille de position :</strong> un lot fixe, ou un pourcentage de l’équité risqué au stop-loss. Le calcul au risque arrondit toujours au pas de lot inférieur ; si même le lot minimum est trop gros, le trade est ignoré plutôt que forcé.</li>
<li><strong>Take-profits :</strong> un seul objectif, ou une position répartie sur plusieurs. Les objectifs que le prix a déjà dépassés à l’ouverture du trade (un take-profit dans la zone d’entrée) sont laissés de côté, et le suivant est utilisé.</li>
<li><strong>Limites par symbole :</strong> en haut de la page, choisissez chaque symbole tradé dans la liste de votre courtier et réglez son spread maximal, son écart d’entrée et sa taille de lot. Un symbole sans spread maximal n’est jamais tradé. L’or, l’argent et les principales paires de devises ont des limites suggérées : cliquez sur <em>Utiliser les limites suggérées</em>, vérifiez-les, puis enregistrez.</li>
<li><strong>Autres limites :</strong> âge maximal du signal, positions ouvertes, perte journalière et horaires de trading.</li>
<li><strong>Zones d’entrée :</strong> pour les signaux « buy 4299–4295 », Pipkite attend que le prix entre dans la zone. L’option <em>force-enter</em> prend le trade si le prix l’a dépassée de quelques pips que vous choisissez. Avec <em>Ordres au marché</em>, pour les canaux qui n’écrivent jamais NOW, chaque signal entre tout de suite si le prix est dans votre écart d’entrée.</li>
<li><strong>Revue IA :</strong> activez « review every signal » pour voir un avis Bon / Incertain / Mauvais à côté de chaque signal dans le flux en direct.</li>
</ul>`,
      },
      {
        id: 'step-6',
        title: 'Étape 6 : tester, puis laisser copier',
        html: `<p>Il n’y a pas de mode aperçu séparé : dès que MT5 est associé et que vous avez cliqué sur « Lancer la copie » pour un canal, ses signaux valides sont copiés. Testez donc avant d’engager de l’argent :</p>
<ul>
<li>Dans l’étape <strong>Test a sample</strong> de l’assistant, collez un vrai message du canal pour voir exactement ce que Pipkite en lit. Rien n’est envoyé.</li>
<li>Commencez sur un <strong>compte démo</strong> et observez quelques vrais signaux. Le tableau de bord montre ceux qui sont copiés ; l’historique montre chaque message avec sa décision : un signal rejeté vous dit pourquoi (pas de stop-loss, symbole non associé, spread trop large, etc.).</li>
<li>Utilisez <strong>Suspendre la copie</strong> dans la barre du haut (ou l’icône de la barre des tâches) pour stopper immédiatement les nouveaux trades, et <strong>Reprendre la copie</strong> pour reprendre. La pause ne ferme jamais les positions ouvertes.</li>
</ul>`,
      },
      {
        id: 'formats',
        title: 'Quels formats de signaux fonctionnent ?',
        html: `<p>La plupart des formats qu’un fournisseur utilise de façon régulière. Les formats intégrés lisent de nombreuses langues, les emojis, le Markdown, les tirets inhabituels, les chiffres arabes-indiens ou en exposant, les décimales à virgule et les take-profits multiples, et ignorent les commentaires comme « TP1 atteint » au lieu de deviner. Pour le reste, apprenez le format à Pipkite à partir d’un signal ou laissez l’IA en suggérer un. Si un fournisseur change sa façon de publier, Pipkite vous prévient quand il ne lit plus ses signaux : sélectionnez le canal dans Règles des signaux et choisissez ou apprenez un nouveau format.</p>`,
      },
      {
        id: 'ai',
        title: 'À quoi sert la revue IA ?',
        html: `<p>La revue IA donne un second avis sur chaque signal : <strong>Bon</strong>, <strong>Incertain</strong> ou <strong>Mauvais</strong>, d’après la chance estimée que le prix atteigne le TP1 avant le stop-loss (Bon à partir de 60 %, Mauvais à 40 % ou moins). Les raisons montrent les distances, la tendance et le spread. Seuls les champs du signal sont envoyés, jamais votre compte ni vos messages.</p>
<p><strong>Elle peut se tromper.</strong> Son score est une estimation, pas une promesse de gain. Prenez-la comme un conseil ; elle s’améliore à chaque version.</p>`,
      },
      {
        id: 'speed',
        title: 'Quelle est la vitesse de copie ?',
        html: `<p>Le traitement propre à Pipkite, entre le moment où Telegram transmet le message et l’envoi de l’ordre à MT5, prend environ <strong>${ms} ms</strong> (médiane, ${p95} ms au 95e centile) sur le PC de référence (${BENCH.machine}), avec une écriture de journal sans perte avant chaque ordre. Lire un signal prend environ ${num(L, BENCH.parseP50Us, 1)} µs. La livraison Telegram, votre courtier et votre réseau ajoutent leur propre délai, et le tableau de bord affiche la latence mesurée sur votre machine. Plus de détails dans la <a href="/#speed">section performances</a>.</p>`,
      },
      {
        id: 'safety',
        title: 'Rester prudent',
        html: `<ul>
<li>Associez d’abord un compte démo ; passez sur un compte réel seulement quand les résultats correspondent à vos attentes.</li>
<li>Gardez toujours une règle de stop-loss et des limites de spread par symbole. Les symboles sans limites ne sont pas tradés.</li>
<li>Gardez votre PC éveillé (Pipkite peut s’en charger) ou utilisez un <a href="/vps">VPS</a> : la veille et l’arrêt suspendent la copie.</li>
<li>Aucun copieur ne peut garantir exécution ni profit, et la revue IA peut se tromper.</li>
</ul>`,
      },
      {
        id: 'troubleshooting',
        title: 'Dépannage',
        html: `<dl>
<dt>« Telegram: Non configuré »</dt><dd>Saisissez votre API ID et votre hash, puis connectez-vous avec votre numéro.</dd>
<dt>« MT5 offline »</dt><dd>MetaTrader n’est pas ouvert ou l’Expert Advisor n’est pas sur un graphique. Cliquez sur Démarrer MetaTrader ; si MT5 est déjà ouvert, fermez-le et cliquez à nouveau sur Start.</dd>
<dt>Un signal indique « Non pris en charge »</dt><dd>Ce canal n’a pas encore de format. Sélectionnez-le dans l’écran Règles des signaux : si Pipkite le lit correctement, cliquez sur « Lancer la copie ».</dd>
<dt>Un signal indique Refusé ou À vérifier</dt><dd>Ouvrez la ligne dans l’historique pour voir pourquoi. Rien n’a été envoyé.</dd>
<dt>La demande d’association n’apparaît jamais</dt><dd>Lancez MetaTrader et connectez-vous d’abord à votre courtier, puis validez l’association.</dd>
</dl>`,
      },
      {
        id: 'words',
        title: 'Les mots à connaître',
        html: `<dl>
<dt>Signal</dt><dd>Une idée de trade publiée dans un canal : quoi acheter ou vendre, à quel prix, avec un stop-loss et des take-profits.</dd>
<dt>Symbole</dt><dd>Ce qui est tradé, comme XAUUSD (l’or) ou EURUSD. Les courtiers le nomment parfois autrement.</dd>
<dt>Entrée</dt><dd>Le prix d’ouverture du trade. Une fourchette comme 4299–4295 veut dire n’importe où entre les deux.</dd>
<dt>Stop-loss (SL)</dt><dd>Le prix où le trade se ferme pour limiter une perte.</dd>
<dt>Take-profit (TP)</dt><dd>Le prix où le trade se ferme en gain. Un signal peut en avoir plusieurs.</dd>
<dt>Lot</dt><dd>La taille d’un trade dans MetaTrader.</dd>
<dt>Spread</dt><dd>L’écart entre le prix d’achat et le prix de vente. Un spread large rend le trade plus cher.</dd>
<dt>Format</dt><dd>La façon dont Pipkite lit la manière d’écrire les signaux d’un canal.</dd>
<dt>Expert Advisor (EA)</dt><dd>Un petit module dans MetaTrader. L’EA de Pipkite passe les ordres.</dd>
<dt>Compte démo</dt><dd>Un compte d’entraînement avec de l’argent fictif. Testez d’abord dessus.</dd>
</dl>`,
      },
    ],
    ctaTitle: 'Prêt à copier votre premier signal ?',
    ctaText: 'Téléchargement gratuit, clé gratuite et un assistant qui fait le gros du travail.',
    ctaButton: 'Télécharger gratuitement',
  },

  vps: {
    breadcrumb: 'Pipkite VPS',
    eyebrow: 'Pipkite VPS',
    h1: 'Un VPS Windows pour Pipkite et MetaTrader 5',
    lead: 'Continuez à copier les signaux jour et nuit, même PC éteint. Payez en crypto, recevez votre serveur quelques minutes après la confirmation du paiement, et gérez-le ici.',
    poweredBy: 'Propulsé par',
    points: ['Prêt quelques minutes après la confirmation du paiement', 'Fichier Bureau à distance et identifiants dans Mes serveurs', 'Rappels avant la fin, renouvellement en un clic'],
    seePlans: 'Voir les offres',
    myServers: 'Mes serveurs',
    plansTitle: 'Choisissez une offre',
    plansLead: 'Prix en dollars américains. Vous payez en crypto via NOWPayments.',
    period: 'Durée',
    months: (n: number) => (n === 1 ? '1 mois' : `${n} mois`),
    save: '−{n} %',
    perMonth: '{price} par mois',
    total: '{total} pour {period}',
    recommended: 'Recommandé',
    recommendedNote: 'La taille que nous recommandons pour Pipkite et MT5',
    cpu: '{n} vCPU',
    ram: '{n} Go de RAM',
    disk: '{n} Go de disque',
    order: 'Commander',
    loading: 'Chargement des offres…',
    noScript: 'Activez JavaScript pour voir les offres et commander.',
    closedTitle: 'Pipkite VPS n’est pas disponible pour le moment',
    closedText: 'Revenez bientôt. Vous pouvez aussi faire tourner Pipkite sur un VPS Windows d’un autre hébergeur : le guide est plus bas.',
    closedButton: 'Lire le guide',
    dialog: {
      title: 'Commander {plan}',
      email: 'E-mail',
      emailHint: 'Les informations de votre serveur et les liens de connexion arrivent à cette adresse.',
      total: 'Total',
      termsHtml: 'J’accepte les <a href="/vps/terms" target="_blank">conditions de Pipkite VPS</a> et je veux que mon serveur soit installé tout de suite.',
      pay: 'Payer en crypto',
      payNote: 'À l’étape suivante, vous payez en USDT, BTC, ETH ou une autre crypto.',
      cancel: 'Annuler',
    },
    status: {
      sending: 'Création de votre commande…',
      opening: 'Ouverture de la page de paiement…',
      email: 'Saisissez une adresse e-mail valide.',
      terms: 'Veuillez accepter les conditions.',
      verification: 'Nous n’avons pas pu vérifier que vous n’êtes pas un robot. Réessayez.',
      limited: 'Trop d’essais. Patientez quelques minutes, puis réessayez.',
      closed: 'Pipkite VPS n’est pas disponible pour le moment.',
      payment: 'La page de paiement n’a pas pu s’ouvrir. Réessayez dans quelques minutes.',
      failed: 'Une erreur s’est produite. Réessayez, ou contactez-nous.',
    },
    howTitle: 'Comment ça marche',
    how: [
      { title: 'Commandez et payez', text: 'Choisissez une offre et une durée, saisissez votre e-mail et payez en crypto.' },
      { title: 'Nous l’installons', text: 'Votre serveur Windows est en général prêt quelques minutes après la confirmation du paiement. Nous vous prévenons par e-mail.' },
      { title: 'Connectez-vous', text: 'Ouvrez Mes serveurs, téléchargez le fichier Bureau à distance et connectez-vous. Installez ensuite MetaTrader 5 et Pipkite.' },
      { title: 'Gardez-le en marche', text: 'Nous vous écrivons 7, 3 et 1 jour avant la date de fin. Renouvelez en un clic dans Mes serveurs.' },
    ],
    guideTitle: 'Installer Pipkite sur un VPS',
    guideLead: 'Ces étapes valent pour Pipkite VPS comme pour un VPS Windows de n’importe quel autre hébergeur.',
    sections: [
      {
        id: 'why',
        title: 'Pourquoi un VPS',
        html: `<p>La veille, l’arrêt, une coupure d’internet ou un MetaTrader fermé suspendent la copie. Un VPS (serveur privé virtuel) est un ordinateur Windows que vous louez dans un centre de données. Il reste allumé et en ligne : Pipkite et MetaTrader continuent de tourner pendant que votre PC est éteint.</p>
<p>Vous l’utilisez depuis votre PC avec le Bureau à distance, et vous y installez Pipkite et MetaTrader comme sur un PC.</p>`,
      },
      {
        id: 'need',
        title: 'Ce qu’il vous faut',
        html: `<ul>
<li>Un VPS Windows 64 bits : Windows Server 2019 ou plus récent, ou Windows 10 (22H2) ou 11. Sous Windows Server 2019, l’installeur peut vous demander d’installer d’abord le .NET Framework 4.8 de Microsoft.</li>
<li>Au moins 2 cœurs et 4 Go de RAM, comme pour un PC.</li>
<li>Vos identifiants MetaTrader 5 chez votre courtier, votre compte Telegram et une <a href="/license">clé de licence gratuite</a>.</li>
</ul>`,
      },
      {
        id: 'setup',
        title: 'Installation',
        html: `<ol>
<li>Obtenez un VPS Windows : commandez-en un ci-dessus, ou louez-en un chez un autre hébergeur. Si vous pouvez choisir son emplacement, prenez-en un proche des serveurs de votre courtier.</li>
<li>Connectez-vous avec le Bureau à distance. Avec Pipkite VPS, téléchargez le fichier Bureau à distance dans <a href="/vps/servers">Mes serveurs</a> ; chez un autre hébergeur, utilisez l’adresse, le nom d’utilisateur et le mot de passe qu’il vous donne.</li>
<li>Utilisez un mot de passe long que vous seul connaissez. Avec Pipkite VPS, <strong>Nouveau mot de passe</strong> dans Mes serveurs en crée un pour vous.</li>
<li>Sur le VPS, téléchargez Pipkite uniquement depuis <a href="/download">pipkite.com</a> ou notre page GitHub, puis installez-le.</li>
<li>Installez MetaTrader 5 depuis le site de votre courtier et connectez-vous.</li>
<li>Suivez l’assistant de Pipkite comme sur un PC. Le <a href="/telegram-to-mt5-copier">guide d’installation</a> montre chaque étape.</li>
<li>Essayez d’abord avec un compte démo.</li>
</ol>`,
      },
      {
        id: 'running',
        title: 'Le garder en marche',
        html: `<ul>
<li>Pour partir, fermez simplement la fenêtre du Bureau à distance : Pipkite et MetaTrader continuent de tourner. Ne choisissez pas <strong>Se déconnecter</strong> dans le menu Démarrer : cela ferme votre session, et eux avec.</li>
<li>Dans Pipkite, activez <strong>Démarrer Pipkite à l’ouverture de ma session Windows</strong> (Paramètres) et <strong>Démarrer MetaTrader automatiquement au lancement de Pipkite</strong> (page MetaTrader).</li>
<li>Après un redémarrage du VPS, par exemple pour les mises à jour Windows, connectez-vous une fois avec le Bureau à distance. L’ouverture de session lance Pipkite, et Pipkite lance MetaTrader.</li>
<li>Tant que Pipkite est arrêté, les trades ouverts restent chez votre courtier avec leur stop-loss et leur take-profit, mais aucun nouveau signal n’est copié.</li>
</ul>`,
      },
      {
        id: 'limits',
        title: 'Ce qu’un VPS ne change pas',
        html: `<ul>
<li>Un VPS garde la copie active. Il ne rend ni les signaux meilleurs ni les trades plus rentables.</li>
<li>La vitesse à laquelle les ordres arrivent chez votre courtier dépend de l’emplacement du VPS et des serveurs de votre courtier.</li>
<li>Vos données Pipkite, votre session Telegram et votre connexion MetaTrader sont sur le VPS, et c’est l’hébergeur qui gère ce serveur. Choisissez un hébergeur de confiance.</li>
</ul>`,
      },
      {
        id: 'safety',
        title: 'Rester en sécurité',
        html: `<ul>
<li>Utilisez un mot de passe long et unique pour le VPS et ne le partagez jamais. Le support Pipkite ne vous le demandera jamais.</li>
<li>Laissez Windows installer ses mises à jour et ne partagez pas le VPS avec d’autres personnes.</li>
<li>N’installez que des logiciels de confiance : le VPS contient votre session Telegram et votre connexion MetaTrader.</li>
</ul>`,
      },
    ],
    faqTitle: 'Questions',
    faq: [
      {
        q: 'Qui fait tourner les serveurs ?',
        a: 'GoVPSFX, un hébergeur de VPS pour traders, les fait tourner dans ses centres de données. Pipkite vend le service, encaisse le paiement et répond à vos questions à son sujet.',
      },
      {
        q: 'Avec quelles cryptos puis-je payer ?',
        a: 'USDT, BTC, ETH et bien d’autres, via NOWPayments. Les prix sont en dollars américains, et vous payez la même valeur dans la crypto de votre choix.',
      },
      {
        q: 'En combien de temps mon serveur est-il prêt ?',
        a: 'En général quelques minutes après la confirmation du paiement sur la blockchain. Si c’est plus long, nous vous écrivons. S’il n’est pas prêt sous 24 heures, nous vous remboursons intégralement.',
      },
      {
        q: 'Comment m’y connecter ?',
        a: 'Avec le Bureau à distance, inclus dans Windows ; Microsoft propose aussi des applications gratuites pour Mac, iPhone et Android. Mes serveurs affiche l’adresse, le nom d’utilisateur et le mot de passe, et vous donne un fichier Bureau à distance.',
      },
      {
        q: 'Que se passe-t-il à la fin de la période ?',
        a: 'Nous vous écrivons 7, 3 et 1 jour avant. Sans renouvellement, le serveur est arrêté et conservé peu de temps, puis supprimé avec tout son contenu. Le renouveler avant cela le remet tel qu’il était.',
      },
      {
        q: 'Puis-je être remboursé ?',
        a: 'Oui. Demandez-le dans les 3 jours suivant la livraison et nous vous remboursons intégralement. Les renouvellements ne sont pas remboursables. Les conditions donnent les détails.',
      },
      {
        q: 'Puis-je choisir où se trouve le serveur ?',
        a: 'Pas à la commande. Si vous avez besoin d’un pays précis, contactez-nous avant de commander.',
      },
      {
        q: 'Puis-je y faire tourner d’autres logiciels ?',
        a: 'Oui, c’est votre serveur Windows. Tout usage illégal ou abusif, comme le spam, les attaques ou le minage de crypto, est interdit et entraîne l’arrêt du serveur.',
      },
    ],
    termsLink: 'Conditions de Pipkite VPS',
  },

  vpsServers: {
    breadcrumb: 'Mes serveurs',
    h1: 'Mes serveurs',
    lead: 'Vos serveurs Pipkite VPS : leurs identifiants, leur date de fin et ce que vous pouvez en faire.',
    signInTitle: 'Connexion',
    signInLead: 'Saisissez l’e-mail utilisé pour la commande. Nous vous envoyons un lien de connexion, sans mot de passe.',
    email: 'E-mail',
    sendLink: 'M’envoyer un lien de connexion',
    linkSent: 'Si cet e-mail a un Pipkite VPS, un lien de connexion est en route. Il ne sert qu’une fois, pendant 15 minutes.',
    signingIn: 'Connexion en cours…',
    linkExpired: 'Ce lien de connexion a expiré ou a déjà servi. Demandez-en un nouveau ci-dessous.',
    signOut: 'Se déconnecter',
    signedInAs: 'Connecté en tant que',
    noServers: 'Aucun serveur pour cet e-mail pour l’instant.',
    orderOne: 'Commander un serveur',
    loading: 'Chargement…',
    signInAgain: 'Vous avez été déconnecté. Veuillez vous reconnecter.',
    orderTitle: 'Commande',
    renewalTitle: 'Renouvellement',
    orderStates: {
      awaiting_payment: { title: 'En attente de votre paiement', text: 'Terminez le paiement sur la page de paiement. Cette page se met à jour toute seule.' },
      confirming: { title: 'Paiement reçu', text: 'En attente de sa confirmation sur la blockchain. Cela peut prendre quelques minutes.' },
      partially_paid: { title: 'Il manque une partie du paiement', text: 'Seule une partie du montant est arrivée. Payez le reste sur la même page de paiement, ou contactez-nous avec votre numéro de commande.' },
      payment_failed: { title: 'Le paiement a expiré ou échoué', text: 'Si vous avez quand même envoyé des cryptos, contactez-nous avec votre numéro de commande. Sinon, vous pouvez commander à nouveau.' },
      preparing: { title: 'Paiement confirmé', text: 'Installation de votre serveur. Cela prend en général quelques minutes.' },
      ready: { title: 'Votre serveur est prêt', text: 'Voici ses identifiants. Vous les retrouvez aussi ici chaque fois que vous vous connectez avec votre e-mail.' },
      readyNoLogin: { title: 'Votre serveur est prêt', text: 'Connectez-vous avec votre e-mail pour voir ses identifiants.' },
      renewed: { title: 'Votre serveur est renouvelé', text: 'Sa nouvelle date de fin apparaît avec le serveur ci-dessous.' },
      delayed: { title: 'Cela prend plus de temps que d’habitude', text: 'Nous le savons et nous nous en occupons. Nous vous écrivons dès que votre serveur est prêt. S’il n’est pas prêt sous 24 heures, nous vous remboursons intégralement.' },
      refunded: { title: 'Cette commande a été remboursée', text: 'Contactez-nous si vous avez une question à son sujet.' },
    },
    openPayment: 'Ouvrir la page de paiement',
    forget: 'Masquer cette commande',
    status: { active: 'Actif', on_hold: 'Terminé', deleted: 'Supprimé' },
    power: { running: 'En marche', stopped: 'Arrêté' },
    paidUntil: 'Payé jusqu’au {date}',
    endedHold: 'Terminé. Renouvelez-le avant le {date} pour le garder.',
    ended: 'Terminé. Renouvelez-le vite pour le garder.',
    deletedNote: 'Ce serveur a été supprimé après sa date de fin.',
    address: 'Adresse',
    user: 'Nom d’utilisateur',
    password: 'Mot de passe',
    show: 'Afficher',
    hide: 'Masquer',
    rdp: 'Fichier Bureau à distance',
    rdpNote: 'Ouvrez le fichier, puis collez le mot de passe quand Windows le demande.',
    restart: 'Redémarrer',
    start: 'Démarrer',
    shutdown: 'Arrêter',
    newPassword: 'Nouveau mot de passe',
    renew: 'Renouveler',
    renewFor: 'Renouveler pour',
    confirm: {
      reboot: 'Redémarrer ce serveur ? Les programmes qui y tournent se ferment, et ne se rouvrent que s’ils démarrent avec Windows.',
      shutdown: 'Arrêter ce serveur ? Pipkite et MetaTrader s’arrêtent jusqu’à ce que vous le redémarriez.',
      password: 'Créer un nouveau mot de passe ? L’ancien ne fonctionnera plus.',
    },
    done: {
      reboot: 'Redémarrage en cours. Cela prend une ou deux minutes.',
      start: 'Démarrage en cours. Cela prend une ou deux minutes.',
      shutdown: 'Arrêt en cours.',
      password: 'Nouveau mot de passe défini.',
    },
    errors: {
      email: 'Saisissez une adresse e-mail valide.',
      limited: 'Trop d’essais. Patientez quelques minutes, puis réessayez.',
      verification: 'Nous n’avons pas pu vérifier que vous n’êtes pas un robot. Réessayez.',
      unavailable: 'Ce n’est pas disponible pour le moment. Réessayez dans quelques minutes.',
      provider: 'Le serveur n’a pas répondu. Réessayez dans quelques minutes, ou contactez-nous.',
      onHold: 'Renouvelez d’abord ce serveur.',
      noPassword: 'Nous n’avons pas ce mot de passe. Utilisez Nouveau mot de passe pour en créer un.',
      payment: 'La page de paiement n’a pas pu s’ouvrir. Réessayez dans quelques minutes.',
      failed: 'Une erreur s’est produite. Réessayez, ou contactez-nous.',
    },
    nextTitle: 'Étapes suivantes',
    nextHtml: `<ol>
<li>Ouvrez le fichier Bureau à distance et connectez-vous avec le mot de passe ci-dessus.</li>
<li>Sur le serveur, installez MetaTrader 5 depuis le site de votre courtier et <a href="/download">Pipkite</a>, puis suivez le <a href="/telegram-to-mt5-copier">guide d’installation</a>.</li>
<li>Dans Pipkite, activez <strong>Démarrer Pipkite à l’ouverture de ma session Windows</strong> et <strong>Démarrer MetaTrader automatiquement au lancement de Pipkite</strong>.</li>
<li>Pour partir, fermez la fenêtre du Bureau à distance. Ne vous déconnectez pas : cela ferme Pipkite et MetaTrader.</li>
</ol>`,
  },

  vpsTerms: {
    breadcrumb: 'Conditions',
    h1: 'Conditions de Pipkite VPS',
    lead: 'Les règles d’achat et d’utilisation d’un serveur Pipkite VPS, en termes simples.',
    sections: [
      {
        h: 'Votre interlocuteur',
        html: '<p>Pipkite vend Pipkite VPS et reste votre interlocuteur pour ce service. GoVPSFX, notre partenaire d’hébergement, fait tourner les serveurs dans ses centres de données. Vous payez Pipkite, et GoVPSFX ne reçoit de nous aucune de vos données personnelles.</p>',
      },
      {
        h: 'Ce que vous obtenez',
        html: '<p>Un serveur virtuel Windows avec les ressources de l’offre choisie, pour la durée payée, que vous utilisez avec le Bureau à distance. Nous l’installons dès la confirmation de votre paiement, en général en quelques minutes. S’il n’est pas prêt sous 24 heures, nous vous remboursons intégralement.</p>',
      },
      {
        h: 'Prix et paiement',
        html: '<p>Les prix sont en dollars américains et affichés avant le paiement. Vous payez en crypto via NOWPayments, sur sa propre page. Nous ne commençons l’installation qu’une fois le montant complet reçu ; si seule une partie arrive, payez le reste sur la même page ou contactez-nous. Les frais de réseau pour envoyer des cryptos sont à votre charge.</p>',
      },
      {
        h: 'Fin de la période',
        html: '<p>Nous vous écrivons 7, 3 et 1 jour avant la date de fin, et vous pouvez renouveler dans Mes serveurs. Sans renouvellement, le serveur est arrêté à la date de fin, conservé peu de temps, puis supprimé avec tout son contenu. Un serveur supprimé ne peut pas être récupéré.</p>',
      },
      {
        h: 'Remboursements',
        html: '<p>Demandez-le dans les 3 jours suivant la livraison et nous vous remboursons l’intégralité du prix payé en dollars américains, en USDT ou dans la crypto utilisée, à l’adresse que vous nous indiquez. Le serveur cesse alors d’être le vôtre. Les renouvellements ne sont pas remboursables.</p>',
      },
      {
        h: 'Utilisation du serveur',
        html: `<ul>
<li>Le serveur est à votre disposition. Gardez son mot de passe pour vous, et conservez vos propres copies de tout ce qui compte : nous ne sauvegardons pas vos données.</li>
<li>Ne l’utilisez pour rien d’illégal ou d’abusif, comme le spam, les attaques, le scan de réseaux, l’hameçonnage, les logiciels malveillants, la contrefaçon ou le minage de crypto. Nous arrêtons les serveurs utilisés ainsi, sans remboursement.</li>
<li>Nous-mêmes ou GoVPSFX pouvons redémarrer un serveur pour maintenance ou sécurité.</li>
</ul>`,
      },
      {
        h: 'Pas de garantie',
        html: '<p>Nous faisons en sorte que les serveurs tournent, mais nous ne pouvons pas promettre un service sans interruption. Un serveur ne rend pas le trading plus sûr ni plus rentable : le trading comporte un risque élevé de perte. Dans les limites permises par la loi, notre responsabilité se limite à ce que vous avez payé pour la période en cours.</p>',
      },
      {
        h: 'Modifications',
        html: '<p>Nous pouvons modifier ces conditions. La version affichée lors de votre commande ou de votre renouvellement s’applique à cette commande.</p>',
      },
      {
        h: 'Contact',
        html: '<p>Pour une question ou un remboursement, <a href="/contact">contactez-nous</a> avec votre numéro de commande.</p>',
      },
    ],
  },

  changelog: {
    breadcrumb: 'Journal des versions',
    h1: 'Journal des versions',
    lead: 'Les nouveautés de chaque version de Pipkite.',
    version: (v: string) => `Version ${v}`,
    firstRelease: 'Première version',
    downloadButton: (v: string) => `Télécharger la ${v}`,
    latest: "Dernière version",
    releases: {
      '1.1.4': [
        {
          h: "Nouveautés",
          items: [
            "Les signaux au marché sans prix d’entrée peuvent être tradés si vous l’autorisez : cochez « Entrer au prix actuel les signaux au marché sans prix d’entrée » dans Règles d’exécution. Le signal est alors pris au prix actuel, avec son stop loss et son take profit. Désactivé par défaut.",
            "Les signaux au marché en espagnol (« Compra por mercado en GainX 1200 ») et les indices synthétiques PainX / GainX sont lus.",
            "Les idées de trade comme « [Sell Limit] XAUUSD … We look to Sell at … », en anglais et en arabe, deviennent des ordres en attente. Leurs mises à jour « [Live Trade] » n’ouvrent jamais le même trade une deuxième fois.",
          ],
        },
        {
          h: "Corrections",
          items: [
            "Une expiration écrite sous forme de date (« Expires: 2026-12-22 06:00 ») ne fixe plus une mauvaise expiration d’ordre : votre propre expiration des ordres en attente est utilisée.",
            "« Limit Sell », avec le type d’ordre écrit en premier, est un ordre limite.",
          ],
        },
        {
          h: "À lire après la mise à jour",
          items: [
            "Les canaux qui utilisent un format intégré demandent à nouveau votre accord : sélectionnez chacun dans Règles des signaux et cliquez sur Lancer la copie.",
          ],
        },
      ],
      '1.1.3': [
        {
          h: 'Nouveautés',
          items: [
            'La fenêtre de Pipkite parle maintenant français, espagnol, allemand et russe. Elle suit la langue de Windows ; changez-la dans Paramètres > Langue.',
            'Ce site existe maintenant aussi en allemand et en russe.',
            'Une revue IA plus juste : un TP1 et un stop-loss proches l’un de l’autre par rapport aux variations d’une minute ont maintenant une chance plus proche de 50 %, car ces réglages serrés étaient trop bien notés. Le nouveau modèle a aussi été vérifié sur cinq autres années de prix de l’or.',
          ],
        },
        {
          h: 'Parsers',
          items: [
            'Nouvelle clé de signature des parsers : installez cette version pour recevoir les nouveaux parsers sur mesure. Les parsers que vous avez déjà continuent de fonctionner.',
          ],
        },
      ],
      '1.1.2': [
        {
          h: 'À lire après la mise à jour',
          items: [
            'Après la restauration d’une sauvegarde complète, saisissez à nouveau votre clé de licence dans Paramètres : les sauvegardes ne la contiennent plus.',
          ],
        },
        {
          h: 'Sécurité',
          items: [
            'Un texte venant d’un canal, ou une réponse mal formée de la revue IA ou du service de mises à jour, ne peut plus arrêter le moteur, et une règle de format piégée ne peut plus le bloquer au chargement.',
            'Votre clé de licence, l’API ID et le hash Telegram et votre numéro de téléphone sont désormais stockés chiffrés pour votre compte Windows, comme Paramètres l’indiquait déjà.',
            'Les sauvegardes ne contiennent plus votre clé de licence.',
            'Pipkite communique avec les serveurs uniquement en https (http simple seulement vers un serveur sur ce PC) et ne transmet jamais votre clé de licence quand un serveur le redirige vers une autre adresse.',
            'Pipkite ne lance lui-même que MetaTrader 5, jamais un autre programme indiqué par un réglage.',
            'Export CSV : un nom de canal ou un symbole commençant par = + - ou @ reste du texte simple dans un tableur.',
            'Les adresses e-mail sont entièrement retirées du texte envoyé pour l’aide au format ou au support, et l’adresse de votre propre fournisseur IA ne peut plus cacher un autre serveur après un @.',
            'Trouvé et signalé en privé par Amine Jeait. Merci !',
          ],
        },
      ],
      '1.1.1': [
        {
          h: 'À lire après la mise à jour',
          items: [
            'Les formats intégrés lisent désormais une présentation de plus : chaque canal qui en utilise un affiche Pas encore copié dans Règles des signaux. Sélectionnez-le pour voir ses derniers signaux tels que Pipkite les lit et, s’ils sont justes, cliquez sur Lancer la copie. Ses réglages sont conservés.',
          ],
        },
        {
          h: 'Corrections',
          items: [
            'Une entrée entre crochets après son libellé est lue : « Enter <3765-3755> » est une entrée à 3755–3765.',
          ],
        },
      ],
      '1.1.0': [
        {
          h: 'Nouveautés',
          items: [
            'Entrée automatique : chaque message décide comment il entre. Un message qui dit NOW entre tout de suite, BUY LIMIT ou SELL STOP à un seul prix devient un ordre en attente, et tout autre signal, un prix ou une zone comme « BUY 3622-3627 », attend que le prix y soit. C’est le choix par défaut d’un nouveau canal ; un canal existant garde le sien, et vous pouvez le passer en Automatique dans Règles des signaux → Réglages du canal → Mode d’entrée.',
            'Ordres au marché, pour les canaux qui n’écrivent jamais NOW mais veulent que chaque signal soit pris tout de suite : chaque signal entre immédiatement si le prix est à moins de l’Entry deviation du symbole par rapport à son entrée (à régler dans Limites par symbole, par exemple 3.00 pour l’or) et si le message n’est pas plus ancien que Max signal age. Plus loin, il est ignoré plutôt que poursuivi. Un LIMIT ou STOP à un seul prix devient toujours un ordre en attente.',
          ],
        },
      ],
      '1.0.9': [
        {
          h: 'À lire après la mise à jour',
          items: [
            'Les formats intégrés lisent désormais deux présentations de plus : chaque canal qui en utilise un affiche Pas encore copié dans Règles des signaux. Sélectionnez-le pour voir ses derniers signaux tels que Pipkite les lit et, s’ils sont justes, cliquez sur Lancer la copie. Ses réglages sont conservés.',
          ],
        },
        {
          h: 'Nouveautés et corrections',
          items: [
            'Une entrée écrite sur la ligne sous BUY ou SELL est lue : « XAUUSD BUY (ZONE) » suivi de « 3624-3614 » seul sur la ligne suivante est un achat à 3614–3624. Seule compte une ligne avec un ou deux prix et rien d’autre.',
            '« BUY LIMITS » et « SELL LIMITS » sont lus comme BUY LIMIT et SELL LIMIT.',
            'Apprendre à Pipkite accepte une zone d’entrée : surligner « 3624 - 3614 » comme entrée n’indique plus que ce n’est pas un nombre.',
            'Une revue IA plus précise : sa chance d’atteindre le TP1 avant le stop-loss est désormais calibrée sur un an de cours réels de l’or. Une entrée en surachat ou en survente et des objectifs au-delà de la plage récente ne changent plus cette chance.',
          ],
        },
      ],
      '1.0.8': [
        {
          h: 'À lire après la mise à jour',
          items: [
            'Les formats intégrés lisent désormais les zones d’entrée abrégées : chaque canal qui en utilise un affiche Pas encore copié dans Règles des signaux. Sélectionnez-le pour voir ses derniers signaux tels que Pipkite les lit et, s’ils sont justes, cliquez sur Lancer la copie. Ses réglages sont conservés.',
          ],
        },
        {
          h: 'Nouveautés et corrections',
          items: [
            'Les zones d’entrée abrégées sont lues : « BUY 3630/25 » donne 3625–3630 et « SELL 3630-34 » donne 3630–3634. Avant, ces signaux étaient refusés comme trop larges.',
            'Décocher un canal sur la page Telegram fonctionne à nouveau. Un canal en pause restait coché et semblait bloqué ; seuls les canaux copiés sont maintenant cochés.',
            'Site web : une page Contact pour envoyer une demande d’aide et recevoir un numéro de suivi, et un menu plus simple.',
          ],
        },
      ],
      '1.0.7': [
        {
          h: 'À lire après la mise à jour',
          items: [
            'Les formats intégrés lisent désormais un take profit situé dans la zone d’entrée : chaque canal qui en utilise un affiche Pas encore copié dans Règles des signaux. Sélectionnez-le pour voir ses derniers signaux tels que Pipkite les lit et, s’ils sont justes, cliquez sur Lancer la copie. Ses réglages sont conservés.',
          ],
        },
        {
          h: 'Corrections',
          items: [
            'Les signaux ne sont plus refusés avec « Market is closed » après la réouverture du marché. Quand MetaTrader s’était connecté marché fermé (week-end, pause quotidienne, jour férié), Pipkite le gardait jusqu’à la reconnexion de MetaTrader ; il voit maintenant le marché rouvert dès que les prix bougent.',
            'Un take profit dans la zone d’entrée est utilisé : Pipkite compare les objectifs au prix auquel il achète vraiment, laisse de côté ceux déjà dépassés et prend le suivant. Sans objectif au-delà du prix, rien n’est tradé.',
          ],
        },
      ],
      '1.0.6': [
        {
          h: 'À lire après la mise à jour',
          items: [
            'Les formats intégrés lisent désormais certains messages autrement : chaque canal qui en utilise un affiche Pas encore copié dans Règles des signaux. Sélectionnez-le pour voir ses derniers signaux tels que Pipkite les lit et, s’ils sont justes, cliquez sur Lancer la copie. Ses réglages sont conservés.',
          ],
        },
        {
          h: 'Stop-loss',
          items: [
            'Distance maximale du stop par symbole : si le stop d’un message est plus loin de l’entrée, Pipkite prend le plus proche. Un stop publié n’est jamais élargi. Pour l’or, 20.00 est suggéré.',
            'Désactivé par défaut : trader les signaux sans stop-loss, avec un stop placé à la distance maximale du symbole, seulement si tout le reste est clair.',
          ],
        },
        {
          h: 'Lecture des signaux',
          items: [
            'Un trade demande un vrai setup : un prix d’entrée, un stop-loss et un take-profit. Un BUY NOW ou SELL NOW sans prix passe en À vérifier et n’est jamais tradé.',
            'Les signaux de vente qui se terminent par une phrase comme « Money management is key to long term success » sont de nouveau bien lus.',
          ],
        },
        {
          h: 'Canaux',
          items: [
            'Configurer un canal se fait en un clic : Pipkite montre ses derniers signaux tels qu’il les lit, et Lancer la copie utilise ce format. Pas correct ? ouvre la fenêtre des formats. Détecter le format et les demandes de parser sont dans Afficher les outils avancés.',
            'Réglages du canal dans Règles des signaux : le symbole de courtier d’un canal, sa façon d’entrer (attendre le prix, tout de suite ou ordres en attente) et sa propre taille de position ou son take-profit.',
            'Les noms de courtier comme XAUUSD.m, GOLD# ou US30.cash dans Limites par symbole reçoivent maintenant les signaux correspondants, même d’un canal qui publie plusieurs symboles.',
            'Un canal réglé sur un seul symbole ne trade jamais un message pour un autre instrument.',
            'Décocher un chat le met en pause et garde ses réglages.',
          ],
        },
        {
          h: 'MetaTrader et réglages',
          items: [
            'Un symbole ajouté dans Limites par symbole reçoit ses prix tout de suite, sans reconnecter MetaTrader.',
            'Boutons Fermer les positions Pipkite et Annuler les ordres en attente Pipkite, uniquement pour ce que Pipkite a placé.',
            'Les heures de trading peuvent passer minuit, par exemple de 22:00 à 06:00.',
            'Les réglages n’affichent que ce qui s’applique à vos choix, et les pages tiennent dans une petite fenêtre sans défilement horizontal.',
          ],
        },
        {
          h: 'Revue IA',
          items: [
            'Le verdict dit maintenant à quel point un signal a des chances de fonctionner : le score est la chance estimée que le prix atteigne le TP1 avant le stop-loss, mesurée depuis l’entrée de Pipkite. Bon à partir de 60 %, Mauvais à 40 % ou moins. Un TP1 lointain rapporte plus mais est atteint en premier moins souvent, il peut donc être Mauvais.',
            'Sans les prix de MetaTrader, un signal est au mieux Incertain. Les ordres buy stop et sell stop ne sont plus marqués Mauvais tant que le prix est encore de l’autre côté du stop, avant la cassure.',
          ],
        },
        {
          h: 'Dépannage',
          items: [
            'Un journal détaillé, désactivé par défaut : cochez Tenir un journal détaillé pour le dépannage dans Paramètres et Pipkite écrit dans un fichier sur votre PC chaque message reçu, ce qu’il y a lu, pourquoi il a tradé ou non, les ordres et les réponses de MetaTrader, pour le support en cas de problème. Les mots de passe, codes de connexion et clés n’y sont jamais écrits.',
          ],
        },
      ],
      '1.0.5': [
        {
          h: 'Règles d’exécution',
          items: [
            'Les limites par symbole sont en haut de la page : choisissez un symbole dans la liste de votre courtier et réglez son spread maximal, son écart d’entrée et ses lots maximums.',
            'Des limites suggérées pour l’or, l’argent et les principales paires de devises : cliquez sur Utiliser les limites suggérées, vérifiez les chiffres, puis enregistrez. Rien n’est tradé avant l’enregistrement.',
          ],
        },
        {
          h: 'Tableau de bord et aide',
          items: [
            'Le flux en direct n’affiche que les signaux acceptés ou en cours. Les signaux rejetés, ignorés ou en attente de vérification sont dans l’historique.',
            'Une courte visite guidée sur chaque page, à la première ouverture, explique chaque bouton. Les paramètres proposent Réafficher les visites des pages.',
            'Les cartes du tableau de bord s’expliquent au survol de la souris.',
          ],
        },
        {
          h: 'Revue IA',
          items: [
            'Une seule revue par signal : quand un canal modifie ou republie un signal sans le changer, Pipkite réaffiche le premier avis au lieu de redemander.',
          ],
        },
      ],
      '1.0.4': [
        {
          h: "Mises à jour",
          items: [
            "Pipkite vous prévient quand une nouvelle version sort : une barre apparaît en haut de la fenêtre. Il vérifie à chaque démarrage et toutes les quelques heures.",
            "Mettre à jour télécharge la nouvelle version, vérifie qu’elle est signée par Pipkite, l’installe et rouvre Pipkite. Vos réglages et votre historique sont conservés, et les trades ouverts ne sont pas touchés.",
            "Les copies portables ont un bouton Download qui ouvre la page de la version.",
            "Installez cette version à la main une fois : la 1.0.3 et les précédentes ne peuvent pas se mettre à jour seules. Les versions suivantes se mettent à jour depuis l’application.",
          ],
        },
        {
          h: "Guide",
          items: [
            "Le guide du site explique comment Pipkite lit un signal, étape par étape, avec un exemple.",
          ],
        },
      ],
      '1.0.3': [
        {
          h: "Formats de signaux",
          items: [
            "Détecter le format : voyez ce que chaque format lit dans votre exemple et dans les messages récents du canal, puis choisissez-en un.",
            "Six formats sont inclus : Universal (9 langues ; or, forex, indices, crypto), Emoji labels, Comma decimals, Thousands separators, Turkish & Indonesian et Strict labels only.",
            "Apprendre à Pipkite : marquez le symbole, le sens, l’entrée, le SL et les TP dans un message, testez sur les messages récents, puis utilisez-le.",
            "Demander un format à l’IA : l’IA suggère des mots à ajouter et vous vérifiez le résultat d’abord. Utilise l’IA de Pipkite ou votre propre clé OpenAI, DeepSeek ou compatible.",
            "Les formats créés par d’autres utilisateurs de Pipkite pour le même canal sont listés, et vous pouvez partager les vôtres. Désactivable dans Paramètres.",
            "Lit plus de mises en page : EUR/USD et BTC/USDT, « Stop: 151.90 » comme stop-loss, un levier comme « LONG 20x », des TP séparés par / ou des virgules.",
          ],
        },
        {
          h: "Sécurité",
          items: [
            "Un format nouveau ou modifié ne trade pas tout de suite : ses signaux apparaissent dans l’historique jusqu’à ce que vous cliquiez sur Lancer la copie.",
            "Les ordres en attente à un prix loin du marché (comme 23.50 pour 2350) sont refusés comme mal lus.",
            "Un avertissement quand Pipkite ne lit plus les signaux récents d’un canal : sa mise en page a peut-être changé.",
          ],
        },
        {
          h: "Guides",
          items: [
            "Un guide d’utilisation plus simple, avec une liste de préparation, un tableau de dépannage et un lexique des mots du trading.",
          ],
        },
      ],
      '1.0.2': [
        {
          h: "Revue IA",
          items: [
            "La revue IA lit maintenant le marché : MetaTrader envoie les dernières bougies M1, M5, M15, H1 et H4 avec chaque signal.",
            "Elle vérifie la tendance en H4, H1 et M15, la position du prix par rapport à l’entrée, la taille du SL face à la volatilité, le spread et les derniers plus hauts et plus bas H1.",
            "Un signal dont le prix a déjà dépassé le TP1 ou le SL est jugé Mauvais.",
            "Des raisons plus claires, la plus importante en premier.",
            "Seuls des prix sont ajoutés : jamais les détails du compte, les discussions ni les messages.",
          ],
        },
        {
          h: "MetaTrader 5",
          items: [
            "Après la mise à jour, fermez MetaTrader et cliquez une fois sur « Démarrer MetaTrader » dans Pipkite pour installer le nouvel EA. D’ici là, la revue ne lit que le signal.",
          ],
        },
        {
          h: "Tableau de bord et parsers",
          items: [
            "« Bien démarrer » tient sur une ligne et le tableau de bord défile sur les petits écrans.",
            "Le verdict IA s’affiche à côté de « Side » dans le flux en direct.",
            "Un parser demandé arrive pendant que Pipkite tourne (vérifié toutes les 30 minutes), sans redémarrage.",
          ],
        },
      ],
      '1.0.1': [
        {
          h: "MetaTrader 5",
          items: [
            "Trouve MetaTrader 5 de n’importe quel courtier (HFM, IC Markets, …), y compris les installations portables et celles jamais ouvertes.",
            "MetaTrader n’apparaît pas ? « Choisir le dossier… » permet de choisir son dossier et vérifie que Pipkite peut l’utiliser. Après « Start », Pipkite confirme que MetaTrader est bien connecté.",
          ],
        },
        {
          h: "Configuration et parsers",
          items: [
            "Une fois la demande de parser envoyée pour un canal, vous pouvez terminer la configuration : le parser s’installe tout seul dès qu’il est prêt.",
            "Nouvelle clé de signature des parsers : installez cette version pour recevoir les nouveaux parsers. Ceux que vous avez déjà continuent de fonctionner.",
          ],
        },
        {
          h: "Licences et apparence",
          items: [
            "Les clés de licence commencent désormais par PK- et sont envoyées par e-mail.",
            "E-mail facultatif à chaque nouvelle version.",
            "Logo Pipkite sur les raccourcis du bureau et du menu Démarrer, et sur l’installateur.",
          ],
        },
      ],
      '1.0.0': [
        {
          h: 'Exécution',
          items: [
            'Moteur C++ natif qui ne perd jamais un signal en silence, même sous charge.',
            'Gestion de l’entrée : attendre la zone, entrer dans une tolérance, ou ordres en attente uniquement. BUY au ask, SELL au bid.',
            'Taille en lots fixes ou en % de risque toujours arrondie à l’inférieur, plafonds de spread et de déviation, objectifs fractionnés, horaires et limites de compte.',
            'Journal durable avant chaque ordre ; les résultats incertains sont réconciliés, jamais renvoyés à l’aveugle.',
            'Option d’entrée forcée pour les trades qui dépassent de peu la zone d’entrée.',
            'La copie est active dès qu’un compte MT5 est associé ; pause / reprise en un clic (barre du haut ou barre des tâches).',
          ],
        },
        {
          h: 'Vitesse',
          items: [
            `Une écriture disque par ordre au lieu de quatre : délai Telegram vers MT5 réduit de ${num(L, BENCH.ownOverheadBeforeP50Ms, 1)} ms à ${num(L, 4.3, 1)} ms (médiane).`,
            'Les zones d’entrée réagissent à chaque cotation ; l’EA récupère les ordres à chaque tick ainsi qu’avec son minuteur de 10 ms.',
            'Garde Windows éveillé pendant la copie (facultatif).',
          ],
        },
        {
          h: 'Parsers et sources',
          items: [
            'Copie depuis de nombreux canaux et groupes, chacun avec son parser, sa politique d’entrée et ses réglages de taille.',
            'Les parsers sont créés par l’équipe Pipkite : demandez-en un par canal depuis l’application, il arrive en mise à jour signée qui se charge sans redémarrage.',
            'Les parsers gèrent emojis, Markdown, tirets inhabituels, chiffres arabes-indiens et en exposant, et détectent commentaires et modifications.',
          ],
        },
        {
          h: 'Revue IA',
          items: [
            'Avis Bon / Incertain / Mauvais avec raisons pour chaque signal, affiché comme un conseil dans le flux en direct.',
            'Première version : elle peut se tromper et s’améliorera avec le temps.',
            'Seuls les champs du signal sont envoyés : jamais les détails du compte, les discussions ni le texte des messages.',
          ],
        },
        {
          h: 'Tableau de bord, données et sécurité',
          items: [
            'Flux en direct, cartes de compte et de profits du copieur, graphiques d’équité et de P/L, percentiles de latence.',
            'Base locale avec sauvegardes vérifiées et chiffrement facultatif par mot de passe.',
            'Modules et mises à jour signés (ECDSA P-256), secrets protégés par DPAPI, aucun identifiant journalisé.',
            'Thèmes sombre et clair soignés, info-bulles sur chaque bouton, guide utilisateur intégré.',
          ],
        },
      ],
    },
  },

  securityThanks: {
    h1: 'Remerciements sécurité',
    lead:
      'Ces personnes ont trouvé un problème de sécurité dans Pipkite et nous l’ont signalé en privé. Grâce à elles, tous ceux qui l’utilisent sont mieux protégés.',
    empty:
      'Personne pour l’instant. Trouvez un vrai problème de sécurité, signalez-le en privé, et votre nom pourra être le premier ici.',
    howTitle: 'Vous avez trouvé quelque chose ?',
    how: (policy: string, report: string) =>
      `<p>Lisez la <a href="${policy}">politique de sécurité</a> : elle indique ce que vous pouvez tester et les règles à suivre. Signalez ensuite le problème en privé sur <a href="${report}">GitHub</a>. Avec votre accord, nous ajoutons votre nom ici une fois le problème corrigé.</p>`,
    fixedIn: (version: string) => `Trouvé lors d’un audit de sécurité, corrigé dans Pipkite ${version}.`,
    showDetails: 'Voir ce qui a été trouvé',
    findings: {
      'audit-2026-12': [
        'Un texte venant d’un canal pouvait arrêter le moteur.',
        'Une réponse mal formée de la revue IA ou du serveur de mises à jour pouvait arrêter le moteur.',
        'Un réglage, par exemple venant d’une sauvegarde partagée, pouvait faire lancer à Pipkite un autre programme que MetaTrader 5.',
        'Les sauvegardes complètes contenaient la clé de licence.',
        'La clé de licence pouvait suivre une redirection vers une autre adresse, et les adresses http simples et file étaient acceptées.',
      ],
    },
  },
  privacy: {
    breadcrumb: 'Confidentialité',
    h1: 'Confidentialité',
    updated: 'Dernière mise à jour',
    shortTitle: 'En bref',
    short:
      'Vos données de trading, votre session Telegram et vos identifiants courtier restent sur votre PC. Les sections ci-dessous expliquent ce que reçoivent les services en ligne, y compris les données que vous choisissez de partager avec l’assistance. Nous ne vendons pas de données et n’utilisons pas d’outils d’analyse tiers.',
    support: {
      title: 'Demandes d’assistance',
      html: `<p>Lorsque vous contactez notre équipe depuis le site, nous utilisons votre adresse e-mail et les informations transmises pour traiter votre demande et vous répondre. Partagez uniquement ce qui nous aide à la traiter. Gardez vos mots de passe, clés de licence et données de compte privés.</p>`,
    },
    sections: [
      {
        h: 'Ce qui reste sur votre PC',
        html: `<ul>
<li>L’historique des signaux, les ordres, les réglages et les journaux, dans une base locale de votre profil Windows.</li>
<li>Votre API ID/hash et votre session Telegram, chiffrés avec Windows DPAPI. Les codes de connexion et mots de passe en deux étapes sont transmis à Telegram et jamais stockés.</li>
<li>Vos identifiants courtier, qui restent dans MetaTrader. Pipkite ne les demande jamais.</li>
</ul>`,
      },
      {
        h: 'Clés de licence',
        html: '<p>Quand vous générez une clé gratuite sur ce site, nous enregistrons votre nom, votre e-mail si vous le donnez, un identifiant de demande aléatoire, la clé et sa date d’émission. Ils servent à identifier votre clé et, si vous avez donné un e-mail, à vous envoyer la clé tout de suite (depuis support@pipkite.com via Microsoft 365) et à vous aider à la récupérer.</p>',
      },
      {
        h: 'Revue IA',
        html: '<p>Si la revue IA est activée, l’application envoie le symbole, le sens, le type d’ordre, l’entrée, le stop-loss et les take-profits du signal avec votre clé de licence. La clé est vérifiée, et le signal et son verdict sont conservés avec votre clé pour aider la revue IA à apprendre et à s’améliorer. Votre numéro de compte, votre solde, vos identifiants courtier, vos discussions et le texte des messages ne sont jamais envoyés.</p>',
      },
      {
        h: 'Demandes de parser',
        html: '<p>Quand vous cliquez sur « Demander un parseur sur mesure », l’application envoie l’identifiant et le titre du canal, votre note facultative et jusqu’à 15 messages récents de ce canal, sans liens, @pseudos, numéros de téléphone ni e-mails. Ils sont stockés avec votre clé de licence pour créer le parser et vous le livrer.</p>',
      },
      {
        h: 'Formats partagés entre utilisateurs',
        html: '<p>Quand Pipkite vérifie un canal (vous le cochez, le sélectionnez dans Règles des signaux ou ouvrez Détecter le format), l’application envoie l’ID de ce canal avec votre clé de licence pour trouver les formats que d’autres utilisateurs de Pipkite ont créés pour lui. Vous pouvez le désactiver dans Paramètres. Si vous cochez « Proposer ce format aux autres utilisateurs de Pipkite de ce canal », l’application envoie le format, le titre du canal et jusqu’à 10 messages d’exemple sans liens, @pseudos, numéros de téléphone ni e-mails. Nous les conservons avec une empreinte irréversible de votre clé de licence (pas la clé), pour compter combien d’utilisateurs se servent de chaque format. Les autres utilisateurs voient le format, le titre du canal et les exemples, jamais qui les a partagés.</p>',
      },
      {
        h: 'Aide de l’IA pour les formats',
        html: '<p>Quand vous cliquez sur « Demander un format à l’IA », l’application envoie jusqu’à 15 messages récents de ce canal, sans liens, @pseudos, numéros de téléphone ni e-mails, ainsi que les mots que son format connaît déjà. Avec l’IA de Pipkite, ils passent par notre serveur, qui les transmet à notre fournisseur d’IA (comme OpenAI ou DeepSeek) sans les conserver ; le fournisseur les traite selon ses propres conditions. Si vous utilisez votre propre clé d’IA, ils vont directement de votre PC au fournisseur choisi, et la clé reste sur votre PC, chiffrée avec Windows DPAPI. L’IA ne fait que proposer des mots pour un format : elle ne voit jamais votre compte et ne passe jamais d’ordre.</p>',
      },
      { h: 'Mises à jour', html: '<p>L’application envoie votre clé de licence lorsqu’elle vérifie et télécharge les mises à jour, pour que les bons parsers vous parviennent. À chaque démarrage, puis toutes les quelques heures, elle demande aussi à GitHub quelle est la dernière version de Pipkite ; GitHub voit votre adresse IP, comme pour tout site web. Rien d’autre n’est envoyé, pas même la clé de licence.</p>' },
      {
        h: 'Ce site',
        html: '<p>Le site compte les pages vues par page, langue et jour, et les clics de téléchargement par type de fichier. Le compteur de pages utilise votre adresse IP en mémoire pour la journée afin de limiter les abus. Chaque clic est compté. Si votre navigateur envoie Global Privacy Control ou Do Not Track, les pages vues ne sont pas comptées. Votre thème est conservé dans le navigateur. Notre hébergeur peut conserver des journaux serveur standard.</p>',
      },
      {
        h: 'Pipkite VPS',
        html: '<p>Quand vous commandez un serveur, nous conservons votre e-mail, votre commande (offre, durée, prix et état du paiement) ainsi que l’adresse, le nom d’utilisateur et le mot de passe de votre serveur, ce dernier chiffré. Nous nous en servons pour installer votre serveur, vous l’afficher dans Mes serveurs, vous envoyer ses e-mails (prêt, rappels, renouvellement) et vous aider. NOWPayments traite votre paiement sur sa propre page, selon sa propre politique de confidentialité, et nous indique seulement le montant et s’il a été payé. GoVPSFX, qui fait tourner les serveurs, ne reçoit de nous aucune donnée personnelle. La connexion dépose un cookie qui vous garde connecté jusqu’à 30 jours. Les liens de connexion et les sessions ne sont conservés que sous forme d’empreintes à sens unique et expirent d’eux-mêmes ; pour empêcher les abus, nous gardons brièvement une empreinte à clé de votre adresse réseau.</p>',
      },
      {
        h: 'Vos choix',
        html: `<ul>
<li>L’application s’ouvre sans clé de licence et lit les signaux avec ses formats intégrés ; la revue IA, les formats partagés, les parsers sur mesure et les mises à jour ont besoin d’une clé.</li>
<li>La revue IA peut être désactivée dans Règles d’exécution.</li>
<li>Vous pouvez effacer l’historique local à tout moment dans Paramètres.</li>
<li>La recherche et le partage de formats se désactivent dans Paramètres, sous Formats de signaux et aide de l’IA.</li>
<li>Pour savoir quelles données nous détenons au sujet de votre licence ou d’une demande d’assistance, ou demander leur suppression, {contact}</li>
</ul>`,
      },
    ],
    contactEmail: (email: string) => `écrivez à <a href="mailto:${email}">${email}</a>.`,
    contactFallback: 'contactez-nous depuis l’application.',
    englishPrevails: 'Cette page est une traduction ; en cas de divergence, la version anglaise fait foi.',
  },

  notFound: {
    code: '404',
    title: 'Ce signal n’a pas pu être lu',
    lead: 'La page que vous cherchez n’existe pas ou a été déplacée.',
    home: 'Retour à l’accueil',
    guide: 'Lire le guide',
  },
};
