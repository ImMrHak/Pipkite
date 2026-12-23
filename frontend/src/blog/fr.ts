import type { PostText } from './types';
import type { Slug } from './index';

export const fr: Record<Slug, PostText> = {
  'free-telegram-signal-copier-mt5': {
    title: 'Copieur de signaux Telegram gratuit pour MT5 : que vérifier ?',
    description:
      'Ce qu’un copieur de signaux Telegram gratuit pour MT5 doit savoir faire avant que vous lui confiiez vos trades : stops manquants, règles de risque, test en démo.',
    h1: 'Copieur de signaux Telegram gratuit pour MT5 : que vérifier avant de lui faire confiance',
    lead: 'Un copieur passe de vrais ordres sur votre compte. Son prix compte moins que son comportement quand un message n’est pas clair. Voici une liste à appliquer à n’importe quel copieur, y compris le nôtre.',
    short:
      'Un bon copieur gratuit de Telegram vers MT5 lit le format de votre canal, refuse les signaux incomplets, calcule la taille selon vos règles, n’ouvre jamais deux fois le même trade et laisse votre mot de passe de courtier dans MetaTrader. Testez-le en démo avec de vrais messages avant d’engager de l’argent. Pipkite est gratuit, open source et construit autour de ces règles.',
    sections: [
      {
        id: 'free',
        title: 'Que veut vraiment dire « gratuit » ?',
        html: `<p>« Gratuit » peut désigner une démo qui s’arrête, une version limitée à quelques trades ou un produit payé autrement. Avant d’installer quoi que ce soit, vérifiez :</p>
<ul>
<li>Y a-t-il une limite de durée, de trades, ou une carte à saisir ?</li>
<li>Qui l’édite, et pouvez-vous le contacter ?</li>
<li>Le code source est-il consultable ?</li>
<li>Faut-il ouvrir un compte chez un courtier précis ?</li>
</ul>
<p>Pour Pipkite : pas d’abonnement, d’essai ni de carte, la <a href="/license">clé de licence</a> est gratuite et n’expire pas, et l’appli fonctionne avec les courtiers chez qui vous pouvez déjà trader dans MT5. Son code est sur <a href="https://github.com/ImMrHak/Pipkite" rel="noopener">GitHub</a> sous licence GPL-3.0 : vous pouvez lire ce qu’elle fait. La partie en ligne (clés de licence et revue IA) n’est pas dans ce dépôt.</p>`,
      },
      {
        id: 'checklist',
        title: 'Sept points à vérifier dans tout copieur',
        html: `<ol>
<li><strong>Il lit le format de votre canal.</strong> Chaque fournisseur écrit à sa façon. Collez de vrais messages et comparez ce que lit le copieur avec ce que vous lisez.</li>
<li><strong>Il refuse les signaux incomplets.</strong> « BUY NOW » sans prix ni stop-loss ne devrait pas devenir un trade par défaut. Un copieur qui comble les trous devine avec votre argent.</li>
<li><strong>Il distingue les signaux des discussions.</strong> « TP1 hit, +40 pips » cite un objectif, mais ce n’est pas un nouveau trade.</li>
<li><strong>Il gère les messages modifiés.</strong> Une modification ne doit jamais ouvrir une deuxième position.</li>
<li><strong>Vous contrôlez la taille.</strong> Cherchez le lot fixe et le risque en pourcentage, avec un spread maximal et une limite de perte journalière.</li>
<li><strong>Il survit à un plantage.</strong> Après un redémarrage, le même signal ne doit pas repartir.</li>
<li><strong>Il s’explique.</strong> Quand un signal n’est pas copié, vous devez pouvoir savoir pourquoi.</li>
</ol>`,
      },
      {
        id: 'pipkite',
        title: 'Ce que fait Pipkite sur ces points',
        figure: {
          name: 'signal-rules',
          alt: 'Écran Règles des signaux de Pipkite avec les derniers messages d’un canal et ce qui y a été lu',
          caption: 'L’écran Règles des signaux montre ce que Pipkite lit dans un canal avant toute copie.',
        },
        html: `<ul>
<li><strong>Format :</strong> il essaie tous les formats sur les derniers messages du canal et vous montre le résultat. Si aucun ne convient, vous marquez les parties d’un signal pour le lui apprendre.</li>
<li><strong>Signaux incomplets :</strong> par défaut, un trade exige un symbole, un sens, un prix d’entrée, un stop-loss et un take-profit. Tout ce qui n’est pas clair passe dans « À vérifier » et n’est pas tradé.</li>
<li><strong>Votre accord d’abord :</strong> un canal n’est copié qu’après que vous avez vérifié ses signaux et cliqué sur <strong>Lancer la copie</strong>.</li>
<li><strong>Taille et limites :</strong> lot fixe ou pourcentage de risque, spread maximal par symbole, horaires de trading et limite de perte journalière.</li>
<li><strong>Plantages :</strong> chaque ordre est écrit sur le disque avant l’envoi, donc un redémarrage ne l’envoie pas deux fois.</li>
<li><strong>Raisons :</strong> l’Historique liste chaque message avec la décision et son motif.</li>
</ul>
<p>Il a aussi des limites. Pipkite tourne uniquement sur Windows 10 et 11, prend en charge MetaTrader 5 mais pas MT4, et demande un PC ou un VPS qui reste allumé. L’installateur n’est pas encore signé avec un certificat payant : Windows peut donc afficher un avertissement SmartScreen. S’il vous faut MT4 ou une solution uniquement sur téléphone, ce n’est pas le bon outil.</p>`,
      },
      {
        id: 'safe-download',
        title: 'Télécharger un copieur sans risque',
        html: `<p>Les outils de trading attirent les fausses copies. Téléchargez uniquement depuis le site ou le dépôt de l’éditeur, jamais depuis un fichier reçu dans une discussion Telegram. Si l’éditeur publie une empreinte SHA-256, comparez-la à votre fichier.</p>
<p>Pour Pipkite, les seules sources officielles sont la <a href="/download">page de téléchargement</a> et les versions publiées sur notre dépôt GitHub. Aucun copieur n’a besoin de votre mot de passe de courtier dans un message, et personne de Pipkite ne vous le demandera.</p>`,
      },
      {
        id: 'test',
        title: 'Testez-le en une soirée',
        html: `<ol>
<li>Ouvrez un compte démo chez votre courtier et connectez-le dans MetaTrader 5.</li>
<li>Connectez un seul canal et vérifiez comment ses derniers signaux sont lus.</li>
<li>Réglez un petit lot fixe et un spread maximal pour chaque symbole.</li>
<li>Laissez tourner, puis comparez chaque trade au message d’origine : sens, entrée, stop-loss et objectifs.</li>
<li>Regardez aussi les signaux <em>non</em> copiés et lisez les raisons.</li>
</ol>
<p>Passez au compte réel seulement quand les résultats correspondent à vos attentes. Le <a href="/telegram-to-mt5-copier">guide d’installation</a> détaille chaque étape avec des captures d’écran.</p>
<p><strong>Un dernier point :</strong> un copieur ne fait que copier. Il ne rend pas gagnant un canal perdant, et aucun logiciel ne peut promettre un profit.</p>`,
      },
    ],
    faq: [
      { q: "Existe-t-il un copieur Telegram vers MT5 gratuit ?", a: "Oui. Pipkite est un copieur gratuit de signaux Telegram vers MT5 pour Windows 10 et 11 : pas d’abonnement, d’essai ni de carte, et sa clé de licence n’expire pas. Il fonctionne avec tout courtier qui vous ouvre un compte MetaTrader 5." },
      { q: "Pipkite fonctionne-t-il avec MetaTrader 4 ?", a: "Non. Pipkite copie les signaux Telegram vers MetaTrader 5 uniquement. La plupart des courtiers qui proposent MT4 proposent aussi des comptes MT5." },
      { q: "Peut-on copier les signaux d’un canal Telegram privé ?", a: "Oui, si votre propre compte Telegram est membre du canal ou du groupe. Pipkite le lit via votre compte : inutile d’être administrateur ou d’ajouter un bot au canal." },
      { q: "Un copieur de signaux Telegram est-il sûr ?", a: "Cela dépend de ce qu’il fait quand un message n’est pas clair. Pipkite ne trade un signal que s’il lit sans conflit son symbole, son sens, son entrée, son stop-loss et son take-profit, et votre mot de passe de courtier reste dans MetaTrader. Testez tout copieur sur un compte démo d’abord : le trading comporte toujours des risques." },
    ],
  },

  'copy-gold-signals-telegram-mt5': {
    title: 'Copier les signaux or (XAUUSD) de Telegram vers MT5',
    description:
      'Comment copier les signaux or (XAUUSD) de Telegram vers MetaTrader 5 : nom du symbole, zones d’entrée, spread maximal et taille de lot, avec un exemple chiffré.',
    h1: 'Comment copier les signaux or (XAUUSD) de Telegram vers MT5',
    lead: 'L’or est l’un des symboles les plus courants dans les canaux de signaux, et l’un des plus faciles à mal copier. Voici les quatre réglages qui comptent le plus.',
    short:
      'Pour copier des signaux or de Telegram vers MT5, associez le « GOLD » du canal au symbole exact de votre courtier (XAUUSD ou XAUUSD.m, par exemple), fixez un spread maximal, décidez comment traiter les zones d’entrée et calculez chaque trade à partir de la distance au stop-loss. Pipkite, un copieur gratuit pour Windows, fait les quatre.',
    sections: [
      {
        id: 'symbol',
        title: '1. Associer GOLD au symbole de votre courtier',
        html: `<p>Un canal écrit GOLD, XAUUSD ou XAU. Votre courtier peut l’appeler <code>XAUUSD</code>, <code>XAUUSD.m</code> ou <code>GOLD#</code>. Si les noms ne correspondent pas, l’ordre ne peut pas être passé.</p>
<p>Dans MetaTrader 5, ouvrez l’Observation du marché et notez le nom exact, suffixe compris. Dans Pipkite, ouvrez <strong>Règles d’exécution → Limites par symbole</strong> et choisissez l’or dans la liste de votre courtier. Pipkite sait alors où envoyer chaque signal GOLD.</p>`,
      },
      {
        id: 'zone',
        title: '2. Décider quoi faire des zones d’entrée',
        html: `<p>Les signaux or donnent souvent une zone plutôt qu’un prix unique :</p>
<div class="sig-demo"><p class="sig-msg" dir="ltr"><span class="sig-symbol">GOLD</span> <span class="sig-side">BUY</span> <span class="sig-price">4299 – 4295</span><br><span class="sig-label">SL</span> <span class="sig-price">4282</span><br><span class="sig-label">TP1</span> <span class="sig-price">4307</span> <span class="sig-label">TP2</span> <span class="sig-price">4320</span></p><dl class="sig-read"><dt>Symbole</dt><dd>XAUUSD</dd><dt>Sens</dt><dd>Achat</dd><dt>Entrée</dt><dd>entre 4295 et 4299</dd><dt>Stop-loss</dt><dd>4282</dd><dt>Take-profits</dt><dd>4307 et 4320</dd></dl></div>
<p>Si l’or est à 4303 à l’arrivée du message, acheter tout de suite vous donne une moins bonne entrée et un stop plus large que prévu par le fournisseur. Pipkite attend que le prix soit dans la zone. Pour ne pas manquer les trades qui la dépassent de peu, <strong>l’entrée forcée</strong> tolère quelques pips que vous choisissez. Elle est désactivée par défaut.</p>
<p>Certains canaux attendent une entrée au marché à chaque fois. Pour ceux-là, réglez le canal sur <strong>Ordres au marché</strong>.</p>`,
      },
      {
        id: 'spread',
        title: '3. Plafonner le spread',
        figure: {
          name: 'execution-policy',
          alt: 'Écran Règles d’exécution de Pipkite avec limites par symbole, taille de lot et take-profits',
          caption: 'Règles d’exécution : limites par symbole, taille de lot, objectifs et horaires.',
        },
        html: `<p>Le spread sur l’or peut s’élargir fortement autour des grandes annonces et lors du changement de journée de marché. Avec un spread large, vous partez de plus loin, et un stop serré peut être touché par le spread seul.</p>
<p>Regardez le spread normal de votre compte aux heures actives, puis fixez un maximum légèrement au-dessus. Pipkite ne trade pas un symbole sans spread maximal. Pour l’or, <strong>Utiliser les limites suggérées</strong> remplit un point de départ : comparez-le à votre courtier avant d’enregistrer.</p>`,
      },
      {
        id: 'size',
        title: '4. Calculer la taille à partir du stop-loss',
        html: `<p>Chez beaucoup de courtiers, un lot d’or représente 100 onces : un mouvement de 1 $ vaut donc environ 100 $ par lot, soit 1 $ pour 0,01 lot. Vérifiez la taille du contrat dans la spécification du symbole, car elle varie.</p>
<p>Prenons le signal ci-dessus, entré à 4299 avec un stop à 4282. La distance est de 17 $ :</p>
<ul>
<li>0,01 lot risque environ 17 $</li>
<li>0,05 lot risque environ 85 $</li>
<li>0,10 lot risque environ 170 $</li>
</ul>
<p>Sur un compte de 1 000 $, 0,10 lot risquerait environ 17 % sur un seul trade. Pour risquer environ 2 %, il faudrait 0,01 lot. Ces chiffres n’incluent ni spread, ni slippage, ni commission.</p>
<p>Un lot fixe risque un montant différent à chaque fois, car les stops varient. Avec le risque en pourcentage, Pipkite calcule le lot d’après la distance au stop et arrondit vers le bas. Si même le plus petit lot de votre courtier est trop gros, il ignore le trade.</p>`,
      },
      {
        id: 'targets',
        title: 'Gérer TP1, TP2 et TP3',
        html: `<p>Vous pouvez viser un seul objectif ou répartir la position sur plusieurs. La répartition demande assez de volume : avec 0,01 lot chez un courtier dont le minimum est 0,01, il n’y a rien à répartir. Si le prix a déjà dépassé un objectif à l’ouverture, Pipkite le laisse de côté et prend le suivant.</p>`,
      },
      {
        id: 'start',
        title: 'Essayez d’abord en démo',
        html: `<p><a href="/download">Téléchargez Pipkite</a>, suivez le <a href="/telegram-to-mt5-copier">guide d’installation</a>, puis faites tourner votre canal or sur un compte démo pendant au moins une grande annonce économique. C’est là que se voient les spreads, le slippage et les mouvements rapides. Si des signaux ne sont pas copiés, lisez <a href="/blog/telegram-signal-copier-not-working">pourquoi un copieur ignore des signaux</a>.</p>
<p>L’or bouge vite, et l’effet de levier augmente les pertes autant que les gains. Ne tradez que l’argent que vous pouvez vous permettre de perdre.</p>`,
      },
    ],
    faq: [
      { q: "Quel est le symbole de l’or dans MT5 ?", a: "Le plus souvent XAUUSD, mais beaucoup de courtiers ajoutent un suffixe comme XAUUSD.m ou XAUUSDm. Utilisez le nom exact de l’Observation du marché dans MT5 : Pipkite y envoie alors chaque signal GOLD ou XAUUSD de votre canal." },
      { q: "Combien vaut 0,01 lot d’or par dollar de mouvement ?", a: "Avec le contrat courant de 100 onces, un mouvement de 1 $ sur l’or vaut environ 1 $ pour 0,01 lot et 100 $ pour 1 lot. La taille du contrat varie : vérifiez la spécification du symbole chez votre courtier." },
      { q: "Peut-on copier des signaux or avec TP1, TP2 et TP3 ?", a: "Oui. Dans Pipkite, vous pouvez utiliser un seul objectif (TP1 ou TP2, par exemple) ou répartir la taille du lot sur plusieurs objectifs dans les réglages de take-profit." },
      { q: "Et si le prix de l’or a déjà dépassé l’entrée ?", a: "Par défaut, Pipkite attend que le prix revienne dans la zone d’entrée et ne le poursuit jamais. L’entrée forcée, en option, prend quand même le trade si le prix n’a dépassé la zone que de quelques pips." },
    ],
  },

  'telegram-signal-copier-not-working': {
    title: 'Copieur de signaux Telegram MT5 : 9 solutions s’il ne marche pas',
    description:
      'Vos signaux Telegram ne sont pas copiés vers MT5 ? Neuf causes à vérifier dans l’ordre : MT5 hors ligne, Algo Trading, symboles, spread, format du signal, etc.',
    h1: 'Votre copieur de signaux Telegram ne marche pas sur MT5 ? Neuf points à vérifier',
    lead: 'Quand un signal ne devient pas un trade, la cause est presque toujours à l’un de ces trois endroits : Telegram, la lecture du message ou MetaTrader. Procédez dans cet ordre.',
    short:
      'Cherchez d’abord si le copieur a reçu le message. Si oui, trouvez pourquoi il a été ignoré : format inconnu, stop-loss manquant, symbole sans limites ou spread trop large. S’il a accepté le signal sans ouvrir de trade, vérifiez que MetaTrader 5 est ouvert, connecté et autorisé à trader. Dans Pipkite, l’Historique donne la raison pour chaque message.',
    sections: [
      {
        id: 'first',
        title: 'Commencez ici : où le signal s’est-il arrêté ?',
        figure: {
          name: 'history',
          alt: 'Écran Historique de Pipkite listant les messages avec la décision et la raison de chacun',
          caption: 'L’Historique montre chaque message, la décision et la raison.',
        },
        html: `<p>Ouvrez le journal ou l’historique de votre copieur et cherchez le message :</p>
<ul>
<li><strong>Il n’y est pas :</strong> le problème vient de Telegram. Voyez les points 1 à 3.</li>
<li><strong>Il y est, mais a été ignoré :</strong> le problème vient du message ou de vos règles. Voyez les points 4 à 7.</li>
<li><strong>Il a été accepté, sans trade :</strong> le problème vient de MetaTrader. Voyez les points 8 et 9.</li>
</ul>
<p>Les noms de boutons ci-dessous sont ceux de Pipkite, mais les causes sont les mêmes dans la plupart des copieurs.</p>`,
      },
      {
        id: 'telegram',
        title: 'Le message n’est jamais arrivé',
        html: `<ol>
<li><strong>Telegram n’est pas connecté.</strong> Si vous avez fermé des sessions dans la liste des appareils de Telegram, le copieur a été déconnecté aussi. Reconnectez-vous.</li>
<li><strong>La mauvaise discussion est cochée.</strong> Un canal et son groupe de commentaires portent souvent le même nom. Cochez celui qui publie les signaux.</li>
<li><strong>Le PC était en veille ou le copieur fermé.</strong> La veille et l’arrêt interrompent la copie. Gardez Windows éveillé ou <a href="/blog/copy-telegram-signals-mt5-vps">utilisez un VPS</a>.</li>
</ol>`,
      },
      {
        id: 'skipped',
        title: 'Le message est arrivé, mais a été ignoré',
        html: `<ol start="4">
<li><strong>Le format est inconnu ou a changé.</strong> Pipkite affiche alors <strong>Non pris en charge</strong>, ou vous avertit que des signaux récents n’ont pas pu être lus. Sélectionnez le canal dans <strong>Règles des signaux</strong>. Si la lecture est juste, cliquez sur <strong>Lancer la copie</strong>. Sinon, cliquez sur <strong>Pas correct ?</strong> pour choisir ou apprendre un autre format.</li>
<li><strong>Il manque quelque chose au signal.</strong> « BUY GOLD NOW » n’a ni prix d’entrée, ni stop-loss, ni objectif. Pipkite le classe volontairement dans « À vérifier ». Deux réglages peuvent assouplir cette règle, pour les signaux au marché sans prix d’entrée ou les signaux sans stop-loss. Lisez ce qu’ils font avant de les activer.</li>
<li><strong>Le symbole n’a pas de limites.</strong> Ouvrez <strong>Règles d’exécution</strong>, choisissez le symbole sous son nom exact chez votre courtier et fixez un spread maximal.</li>
<li><strong>Une règle l’a bloqué.</strong> Spread trop large, message trop ancien, heure hors de vos horaires, limite de perte journalière ou de positions ouvertes atteinte. Le copieur fait alors son travail. Ne changez la règle que si elle ne vous convient pas.</li>
</ol>`,
      },
      {
        id: 'mt5',
        title: 'Le signal est accepté, mais aucun trade ne s’ouvre',
        html: `<ol start="8">
<li><strong>MetaTrader est fermé, ou son Expert Advisor ne tourne pas.</strong> C’est ce que signifie « MT5 offline ». Fermez MT5, puis cliquez sur <strong>Démarrer MetaTrader</strong> dans Pipkite pour l’ouvrir avec l’Expert Advisor en place. Avec un autre copieur, vérifiez que l’EA est sur un graphique et que le <strong>trading algorithmique</strong> est activé.</li>
<li><strong>Le courtier a refusé, ou le prix n’est pas encore là.</strong> Un signal avec une zone d’entrée attend que le prix y arrive : « pas encore de trade » peut donc être normal. Sinon, regardez les onglets Trading et Journal de MT5 : fonds insuffisants, marché fermé, stops invalides ou trading désactivé. Vérifiez aussi que vous n’êtes pas connecté avec le mot de passe investisseur, en lecture seule.</li>
</ol>`,
      },
      {
        id: 'still',
        title: 'Toujours bloqué ?',
        html: `<p>Dans Pipkite, ouvrez Paramètres et cliquez sur <strong>Lancer le bilan de santé</strong>, qui vérifie tout d’un coup. Si cela ne suffit pas, cochez <strong>Tenir un journal détaillé pour le dépannage</strong>, attendez que le problème se reproduise, puis <a href="/contact">contactez-nous</a> avec le journal du jour. Il contient les messages reçus par Pipkite, mais jamais de mots de passe, de codes de connexion ni de clés.</p>
<p>Après toute correction, testez en démo avant de revenir à de l’argent réel.</p>`,
      },
    ],
    faq: [
      { q: "Pourquoi mon copieur Telegram ne copie-t-il pas les trades vers MT5 ?", a: "Les causes les plus fréquentes : MetaTrader 5 fermé ou le trading algorithmique désactivé, un symbole du canal qui ne correspond pas au nom chez votre courtier, un spread au-dessus de votre limite, ou un signal ignoré car incomplet. Dans Pipkite, l’Historique indique la raison de chaque message." },
      { q: "Pourquoi un signal est-il passé dans « À vérifier » au lieu d’être tradé ?", a: "Un trade exige un symbole, un sens, un prix d’entrée, un stop-loss et un take-profit lisibles sans conflit. « BUY NOW » seul n’est pas un setup : il passe donc dans « À vérifier ». Deux réglages facultatifs couvrent les signaux au marché sans prix d’entrée et les signaux sans stop-loss." },
      { q: "Faut-il laisser son PC allumé pour copier les signaux Telegram ?", a: "Oui. Pipkite et MetaTrader 5 doivent tourner tous les deux : la veille ou l’arrêt interrompt la copie. Gardez Windows éveillé pendant la copie, ou faites tourner les deux sur un VPS Windows pour copier 24 h/24." },
      { q: "Mettre Pipkite en pause ferme-t-il mes trades ouverts ?", a: "Non. La pause arrête seulement les nouveaux trades. Les positions ouvertes, avec leur stop-loss et leur take-profit, restent chez votre courtier." },
    ],
  },

  'copy-telegram-signals-mt5-vps': {
    title: 'Copier des signaux Telegram vers MT5 24 h/24 avec un VPS',
    description:
      'Copier les signaux Telegram vers MT5 quand votre PC est éteint : choisir et installer un VPS Windows, les limites du VPS intégré à MetaTrader et la sécurité.',
    h1: 'Comment copier des signaux Telegram vers MT5 24 h/24 avec un VPS',
    lead: 'Un copieur ne travaille que s’il tourne. Si vos signaux arrivent la nuit ou pendant vos heures de travail, il vous faut un ordinateur qui ne dort jamais.',
    short:
      'Pour copier des signaux Telegram vers MT5 quand votre PC est éteint, faites tourner MetaTrader 5 et votre copieur sur un VPS Windows, un ordinateur distant toujours allumé. Installez-y les deux, déconnectez-vous sans fermer la session Windows et contrôlez-le régulièrement. L’hébergement virtuel intégré à MetaTrader n’exécute que des Expert Advisors : il ne peut pas faire tourner une application Windows séparée comme Pipkite.',
    sections: [
      {
        id: 'need',
        title: 'Avez-vous besoin d’un VPS ?',
        html: `<p>Pas forcément. Si votre canal publie quand votre PC est allumé, laissez-le branché et cochez l’option qui garde Windows éveillé pendant la copie. Cela ne coûte rien.</p>
<p>Un VPS est utile si les signaux arrivent à toute heure, si votre courant ou votre connexion coupe souvent, ou si vous utilisez un portable que vous fermez et transportez.</p>`,
      },
      {
        id: 'types',
        title: 'VPS Windows ou VPS intégré à MetaTrader ?',
        html: `<p>Ce sont deux choses différentes :</p>
<ul>
<li><strong>L’hébergement virtuel de MetaTrader</strong> copie vos graphiques et vos Expert Advisors sur un serveur. Vous n’avez pas de bureau Windows et ne pouvez donc pas y installer un autre programme.</li>
<li><strong>Un VPS Windows</strong> est un PC distant complet, avec un bureau. Vous pouvez y installer MetaTrader 5, un copieur et le reste.</li>
</ul>
<p>Pipkite est une application Windows qui travaille avec un Expert Advisor dans MT5 : il lui faut le second type.</p>`,
      },
      {
        id: 'choose',
        title: 'Comment le choisir',
        html: `<ul>
<li><strong>Windows 10 ou 11, 64 bits.</strong> Pipkite est fait pour eux. Beaucoup d’offres viennent avec Windows Server : essayez sur une courte durée avant de payer un an.</li>
<li><strong>Au moins 4 Go de RAM</strong> pour MetaTrader et le copieur ensemble.</li>
<li><strong>Un emplacement proche du serveur de votre courtier.</strong> Survolez l’indicateur de connexion de MT5 pour voir votre ping. Le copieur lui-même ajoute environ 3 ms sur notre PC de test : le réseau compte donc généralement plus.</li>
<li><strong>Un paiement mensuel</strong>, pour pouvoir partir si le service n’est pas fiable.</li>
</ul>
<p>Certains courtiers offrent un VPS sous conditions. Lisez-les d’abord : trader davantage pour garder un VPS « gratuit » peut coûter plus cher que d’en louer un.</p>`,
      },
      {
        id: 'setup',
        title: 'L’installer',
        figure: {
          name: 'metatrader',
          alt: 'Écran MetaTrader de Pipkite avec la liste des terminaux, le bouton Démarrer MetaTrader et l’état de l’appairage',
          caption: 'Démarrez MetaTrader depuis Pipkite, puis approuvez l’appairage.',
        },
        html: `<ol>
<li>Connectez-vous au VPS avec le Bureau à distance.</li>
<li>Installez le MetaTrader 5 de votre courtier et connectez un <strong>compte démo</strong>.</li>
<li><a href="/download">Téléchargez Pipkite</a> sur le VPS et suivez l’assistant : Telegram, canaux, puis MetaTrader.</li>
<li>Dans Paramètres, activez le démarrage avec Windows. Sur l’écran MetaTrader, cochez <strong>Démarrer MetaTrader automatiquement au lancement de Pipkite</strong>.</li>
<li><strong>Déconnectez-vous sans fermer la session.</strong> Fermer la fenêtre du Bureau à distance laisse vos programmes tourner. Fermer la session Windows les arrête.</li>
<li>Reconnectez-vous une heure plus tard et vérifiez que tout est encore connecté.</li>
</ol>
<p>Ne laissez pas la copie active en même temps sur votre PC pour le même compte. Deux copieurs lancés ensemble peuvent chacun ouvrir le même trade.</p>`,
      },
      {
        id: 'safety',
        title: 'Rester en sécurité',
        html: `<ul>
<li>Utilisez un mot de passe long et unique pour le VPS. Il contient votre session Telegram et votre terminal de trading.</li>
<li>Activez la validation en deux étapes dans Telegram.</li>
<li>Installez les mises à jour Windows le week-end, quand la plupart des marchés sont fermés, et vérifiez tout après le redémarrage. Les programmes lancés avec Windows ne s’ouvrent qu’une fois une session ouverte.</li>
<li>Fixez une limite de perte journalière. Un copieur sans surveillance demande des limites plus strictes.</li>
<li>Regardez-le chaque jour. « Toujours allumé » ne veut pas dire « jamais à vérifier ».</li>
</ul>
<p>Si les signaux n’arrivent plus, suivez <a href="/blog/telegram-signal-copier-not-working">la liste de dépannage</a>. Vous débutez ? Commencez par le <a href="/telegram-to-mt5-copier">guide d’installation pas à pas</a>.</p>`,
      },
    ],
    faq: [
      { q: "Peut-on utiliser le VPS intégré de MetaTrader pour un copieur Telegram vers MT5 ?", a: "Pas pour Pipkite. L’hébergement virtuel de MetaTrader n’exécute que les graphiques et les Expert Advisors, sans bureau Windows : il ne peut pas faire tourner une application séparée. Prenez plutôt un VPS Windows." },
      { q: "Quel VPS faut-il pour copier les signaux Telegram 24 h/24 ?", a: "Un VPS Windows 10 ou 11 (64 bits) avec au moins 4 Go de RAM, proche du serveur de votre courtier, facturé au mois pour pouvoir partir s’il n’est pas fiable." },
      { q: "Les trades sont-ils encore copiés si je ferme le Bureau à distance ?", a: "Oui, si vous vous déconnectez sans fermer la session. Fermer la fenêtre du Bureau à distance laisse Pipkite et MT5 tourner ; fermer la session Windows les arrête." },
      { q: "Peut-on faire tourner Pipkite sur son PC et sur un VPS en même temps ?", a: "Pas pour le même compte et les mêmes canaux. Deux copies actives en même temps peuvent chacune ouvrir le même trade : gardez la copie active à un seul endroit." },
    ],
  },
};
