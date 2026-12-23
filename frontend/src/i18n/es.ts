import { BENCH, DOWNLOADS, VERSION } from '../config';
import type { Dict } from './en';
import { num } from './format';

const L = 'es' as const;
const ms = num(L, BENCH.ownOverheadP50Ms, 1);
const p95 = num(L, BENCH.ownOverheadP95Ms, 1);

export const es: Dict = {
  meta: {
    homeTitle: 'Pipkite: copiador gratis de señales de Telegram a MT5',
    homeDesc:
      'Pipkite es una app gratis para Windows que copia señales de trading de Telegram a MetaTrader 5 en unos 3 ms. Lee la mayoría de formatos, con revisión con IA.',
    downloadTitle: `Descargar Pipkite ${VERSION} – Copiador Telegram MT5 gratis`,
    downloadDesc: `Descarga Pipkite ${VERSION} para Windows 10/11: un copiador gratis de señales de Telegram a MetaTrader 5. Instalador o zip portátil, con SHA-256.`,
    licenseTitle: 'Licencia gratis de Pipkite (sin tarjeta, no caduca)',
    licenseDesc:
      'Genera en segundos una clave de licencia gratis de Pipkite. Nunca caduca y desbloquea la revisión con IA, los formatos compartidos, los parsers a medida y las actualizaciones firmadas.',
    guideTitle: 'Cómo copiar señales de Telegram a MT5 automáticamente (2026)',
    guideDesc:
      'Guía paso a paso para copiar señales de Telegram a MetaTrader 5: conecta Telegram y MT5, elige el formato de cada canal, fija tu riesgo y prueba.',
    vpsTitle: 'Pipkite VPS – VPS con Windows para MT5 y copiar Telegram',
    vpsDesc:
      'Un VPS con Windows de Pipkite para copiar señales de Telegram a MetaTrader 5 día y noche. Paga con cripto, se configura solo y lo gestionas en pipkite.com.',
    vpsServersTitle: 'Mis servidores – Pipkite VPS',
    vpsServersDesc: 'Inicia sesión para ver tus servidores Pipkite VPS, su acceso y su fecha de fin, y para reiniciarlos o renovarlos.',
    vpsTermsTitle: 'Condiciones de Pipkite VPS',
    vpsTermsDesc:
      'Las condiciones para comprar y usar un servidor Pipkite VPS: pago con cripto, entrega, renovación, reembolsos y uso permitido.',
    changelogTitle: `Novedades de Pipkite – Versión ${VERSION}`,
    changelogDesc: `Notas de versión de Pipkite, el copiador gratuito de Telegram a MT5. Última versión: ${VERSION}: órdenes pendientes a partir de ideas de trading en inglés y árabe, y señales a mercado sin precio de entrada.`,
    securityThanksTitle: 'Agradecimientos de seguridad – Quienes hicieron Pipkite más seguro',
    securityThanksDesc:
      'Las personas que encontraron e informaron en privado problemas de seguridad en Pipkite, el copiador gratuito de Telegram a MT5, y cómo informar uno tú mismo.',
    contactTitle: 'Contactar con el soporte de Pipkite',
    contactDesc: 'Contacta con el soporte de Pipkite para obtener ayuda con la instalación, la conexión a Telegram o MetaTrader 5 y los problemas técnicos.',
    privacyTitle: 'Privacidad – Qué recoge Pipkite y por qué',
    privacyDesc:
      'Qué guarda Pipkite en tu PC, qué reciben los servicios de licencia, revisión con IA y parsers, y qué no se recoge nunca. Explicado con claridad.',
    notFoundTitle: 'Página no encontrada | Pipkite',
    notFoundDesc: 'Esta página no existe. Vuelve a Pipkite, el copiador gratis de señales de Telegram a MT5.',
    ogAlt: `Pipkite: señales de Telegram a MetaTrader 5 en ${ms} ms`,
    appDescription:
      'App gratis para Windows que copia señales de trading de canales y grupos de Telegram a MetaTrader 5. Lee la mayoría de formatos de señales y aprende nuevos a partir de un ejemplo; las señales se comprueban con tus reglas de riesgo y se ejecutan en unos 3 ms.',
    featureList: [
      'Copia automática de señales de canales y grupos de Telegram a MetaTrader 5',
      `Unos ${ms} ms desde el mensaje de Telegram hasta la orden enviada (mediana, medida)`,
      'Formatos de señales incluidos en varios idiomas, más formatos aprendidos de un ejemplo o sugeridos por la IA',
      'Revisión consultiva con IA de cada señal: veredicto Buena, Mala o Incierta con motivos',
      'Tamaño por lotes fijos o % de riesgo, límites de spread y deslizamiento, horario de trading',
      'Espera a las zonas de entrada y puede forzar la entrada si el precio las rebasa por poco',
      'Varios take-profits, objetivos divididos',
      'Pausa y reanudación de la copia con un clic',
      'Registro de órdenes a prueba de fallos con reconciliación',
      'Panel de beneficios y latencia en directo',
    ],
  },

  common: {
    skip: 'Ir al contenido',
    home: 'Inicio',
    download: 'Descargar',
    freeKey: 'Clave gratis',
    downloadWindows: 'Descargar para Windows',
    getFreeKey: 'Obtener una clave gratis',
    getYourFreeKey: 'Obtén tu clave gratis',
    sourceCode: 'Código fuente en GitHub',
    copy: 'Copiar',
    copied: 'Copiado',
    themeToggle: 'Cambiar tema',
    openMenu: 'Abrir menú',
    language: 'Idioma',
    mainNav: 'Principal',
    mobileNav: 'Móvil',
    breadcrumb: 'Ruta de navegación',
    onThisPage: 'En esta página',
    illustration: 'Ilustración',
    homeAria: 'Inicio de Pipkite',
  },

  nav: { how: 'Cómo funciona', guide: 'Guía de instalación', vps: 'VPS', faq: 'Preguntas', contact: 'Contáctanos' },

  footer: {
    tagline: 'Copiador gratis de señales de Telegram a MetaTrader 5 para Windows. Lee la mayoría de formatos y aprende el resto.',
    versionLine: (v: string) => `Versión ${v} · Windows 10 / 11, 64 bits`,
    product: 'Producto',
    help: 'Ayuda',
    features: 'Funciones',
    performance: 'Rendimiento',
    changelog: 'Novedades',
    guide: 'Cómo copiar señales de Telegram a MT5',
    vps: 'Pipkite VPS',
    myServers: 'Mis servidores',
    faq: 'Preguntas frecuentes',
    privacy: 'Privacidad',
    security: 'Política de seguridad',
    securityThanks: 'Agradecimientos de seguridad',
    riskTitle: 'Aviso de riesgo.',
    risk: 'Operar con productos apalancados como forex y CFD conlleva un alto riesgo de pérdida. Pipkite copia señales; no puede garantizar ejecuciones ni beneficios, y la revisión con IA es una primera versión que puede equivocarse. Prueba primero en una cuenta demo.',
    legal: (year: number) =>
      `© ${year} Pipkite. MetaTrader es una marca de MetaQuotes Ltd. Telegram es una marca de Telegram FZ-LLC. Pipkite no está afiliado a ninguna de ellas.`,
  },

  hero: {
    badgeNew: 'Nuevo',
    badge: (v: string) => `Ya está aquí la versión ${v}. Gratis para Windows`,
    title: 'Pipkite copia señales de Telegram a MetaTrader 5 en',
    unit: 'ms',
    lead: 'Pipkite lee los canales que eliges, entiende cada señal, la comprueba con tus reglas y coloca la orden en MT5 antes de que puedas desbloquear el móvil.',
    leadStrong: '100 % gratis.',
    checks: ['Gratis para siempre, sin tarjeta', 'Lee la mayoría de formatos', 'Sin permisos de administrador', 'Windows 10 / 11'],
    shotAlt: 'El panel de Pipkite: conexiones, cuenta y beneficios, feed en directo y latencia',
    cardNow: 'ahora',
    aiReview: 'Revisión IA',
    good: 'Buena',
    rr: 'probabilidad de TP1 68 %',
    orderSent: 'Orden enviada a MT5',
    downloadsCount: '{n} descargas',
  },

  how: {
    eyebrow: 'Cómo funciona',
    title: 'Del mensaje a la orden sin mover un dedo',
    lead: 'Se acabó copiar y pegar precios y perder entradas mientras duermes. Esto es lo que pasa cuando llega una señal.',
    step1: '1 · Llega el mensaje',
    step2: '2 · Entendida y comprobada',
    step3: '3 · Orden en MetaTrader 5',
    fields: { symbol: 'Símbolo', side: 'Dirección', entry: 'Entrada', entryNote: 'espera a la zona', sl: 'Stop-loss', tps: 'Take-profits' },
    aiGood: 'IA: Buena',
    checksOk: 'Spread OK · Riesgo OK',
    volume: 'Volumen',
    sent: 'Enviada',
    illustration: 'Ilustración. El tamaño, los objetivos y la entrada siguen tus propias reglas.',
    setupTitle: 'Configúralo una vez, con un asistente guiado',
    steps: [
      { title: 'Conecta Telegram', text: 'Inicia sesión con tu propia cuenta de Telegram y marca los canales o grupos a copiar. Los códigos de acceso nunca se guardan.' },
      { title: 'Conecta MetaTrader 5', text: 'Pulsa «Iniciar MetaTrader». Pipkite instala su Expert Advisor, abre tu terminal y se empareja con él.' },
      { title: 'Revisa las señales de cada canal', text: 'Pipkite prueba cada formato con los últimos mensajes del canal y muestra sus señales tal como las lee. Si están bien, pulsa Empezar a copiar. Si no, elige otro formato o enséñaselo a Pipkite con una sola señal.' },
      { title: 'Fija tus reglas', text: 'Lotes o % de riesgo, spread máximo, horario, zonas de entrada. La copia funciona en cuanto MT5 está emparejado; pausa o reanuda con un clic.' },
    ],
  },

  features: {
    eyebrow: 'Funciones',
    title: 'Todo lo que necesita un copiador serio',
    lead: 'C++ nativo en Windows. Sin extensiones de navegador, sin relés en la nube entre tú y tu bróker, sin cuotas mensuales.',
    parserTitle: 'Entiende señales desordenadas',
    parserText:
      'Emojis, Markdown, dígitos arábigo-índicos o en superíndice, guiones raros, varios take-profits, muchos idiomas. Pipkite relaciona cada valor con el texto original y no adivina con comentarios, ediciones ni «TP1 alcanzado».',
    legend: { symbol: 'símbolo', side: 'dirección', label: 'etiqueta', ignored: 'ignorado' },
    entry: 'entrada',
    valid: 'Válida',
    rangeTitle: 'Espera tu entrada',
    rangeText: 'Con «buy 4299–4295» espera a que el precio entre en la zona y reacciona a cada cotización. La entrada forzada atrapa operaciones que la rebasan por poco.',
    filled: 'ejecutada',
    small: [
      { title: 'Ejecuta con tus reglas', text: 'Lotes fijos o % de riesgo (siempre redondeado a la baja), límites de spread y deslizamiento, horario, límites de cuenta, take-profits divididos.' },
      { title: 'A prueba de fallos', text: 'Cada orden se registra en disco antes de salir. Tras un fallo o un corte de luz, las órdenes dudosas se reconcilian, nunca se reenvían a ciegas.' },
      { title: 'Pausa y reanuda con un clic', text: 'La copia funciona en cuanto MT5 está emparejado. Un clic detiene al instante las nuevas operaciones y las reanuda igual de rápido. La pausa nunca cierra posiciones abiertas.' },
      { title: 'Aprende formatos nuevos', text: '¿Ningún formato sirve para un canal? Marca las partes de una señal, o deja que la IA sugiera un formato, y compruébalo con los mensajes recientes. O pide un parser a medida a nuestro equipo.' },
    ],
    dashTitle: 'Un panel que dice la verdad',
    dashText:
      'Saldo, equity, P/L flotante y realizado neto de comisiones, un feed en directo de las señales que se copian, y percentiles de latencia medidos en tu propio PC. Los datos del bróker mandan.',
    equity: 'Equity',
    floating: 'P/L flotante',
    latency: 'Latencia p95',
  },

  speed: {
    eyebrow: 'Velocidad',
    title: 'Medido, no prometido.',
    leadHtml: `En el copy trading, cada milisegundo es precio. Todo el recorrido de Pipkite, desde el mensaje de Telegram hasta la orden que sale hacia tu bróker, funciona en código nativo con una sola escritura duradera, y tarda unos <strong>${ms} ms</strong>.`,
    proof: 'No hace falta que nos creas: el panel muestra en directo los percentiles de latencia medidos en tu propio PC.',
    stats: [
      { label: 'Telegram → envío a MT5', note: `tiempo propio de Pipkite, mediana (p95 ${p95} ms)` },
      { label: 'Para leer una señal', note: `tiempo de análisis mediano, p95 ${num(L, BENCH.parseP95Us, 1)} µs` },
      { label: 'Señales por segundo', note: 'rendimiento del parser sin conexión' },
      { label: 'Escritura en disco por orden', note: `antes ${BENCH.flushesBefore}, sigue siendo a prueba de fallos` },
    ],
    chartTitle: 'Mensaje de Telegram → orden enviada a MT5',
    chartSub: 'Mediana, en milisegundos. Menos es mejor.',
    fastest: 'El más rápido probado',
    rowUs: 'Pipkite 1.0',
    rowBefore: 'Antes de optimizar',
    improvementStrong: '3,6× más rápido que nuestra primera versión.',
    improvement: 'Una escritura en disco por orden en lugar de cuatro, las escrituras críticas van primero y las zonas de entrada reaccionan a cada cotización en lugar de a un temporizador de 100 ms.',
    reference: `Equipo de referencia: ${BENCH.machine}, compilación Release, registro duradero activado. La entrega de Telegram, tu bróker y tu red añaden su propio tiempo.`,
  },

  ai: {
    exampleLabel: 'Ejemplo de revisión con IA',
    reasons: ['Alrededor de un 68 % de probabilidad de alcanzar el TP1 antes del stop-loss', 'La tendencia acompaña esta COMPRA (H4, H1 y M15 al alza)', 'Stop-loss y objetivos en el lado correcto y en orden'],
    good: 'Buena',
    eyebrow: 'IA incluida',
    title: 'Una segunda opinión sobre cada señal, gratis',
    lead: 'El backend de IA de Pipkite ya está funcionando. Nada que instalar ni clave de API que comprar: añade tu clave de licencia gratis y cada señal recibe una segunda opinión.',
    points: [
      { title: 'Veredictos claros y razonados', text: 'La probabilidad estimada de que el precio alcance el TP1 antes del stop-loss: Buena desde el 60 %, Mala con el 40 % o menos, con los motivos.' },
      { title: 'Consejo, no órdenes', text: 'El veredicto aparece junto a cada señal en el feed en directo para ayudarte a juzgar a un proveedor. Actívalo o desactívalo en Política de ejecución.' },
      { title: 'Solo la señal y los precios del mercado', text: 'Símbolo, dirección, entrada, SL y TP, más las velas de precio recientes de ese símbolo. Nunca tu cuenta, saldo, acceso al bróker, chats ni el texto de los mensajes. Las señales se guardan para que la IA aprenda.' },
    ],
    warnStrong: 'Aún es pronto: la IA puede equivocarse.',
    warn: 'Es una estimación a partir de las distancias de la señal y del mercado, así que puede equivocarse, y su puntuación es una probabilidad, no una promesa de beneficio. La mejoramos en cada versión; tómala como una segunda opinión, nunca como una garantía.',
  },

  screens: {
    eyebrow: 'Echa un vistazo',
    title: 'Limpia, tranquila y fácil de leer',
    lead: 'Temas oscuro y claro (cambia el tema de esta web para ver ambos), una ayuda en cada botón y una guía completa integrada.',
    tablist: 'Pantallas de la app',
    screenAlt: (label: string, text: string) => `Pantalla ${label} de Pipkite. ${text}`,
    items: {
      dashboard: { label: 'Panel', text: 'Conexiones, cuenta y beneficios, feed en directo y latencia, en una sola pantalla.' },
      history: { label: 'Historial', text: 'Cada mensaje, cómo se leyó y qué se hizo, con el motivo. Exporta a CSV o JSON.' },
      metatrader: { label: 'MetaTrader', text: 'Abre MT5 con el EA, aprueba el emparejamiento y elige el símbolo de cada canal.' },
      'execution-policy': { label: 'Reglas de ejecución', text: 'Tamaño, take-profits, tiempos y límites. Cada opción tiene un «?» que la explica.' },
      'signal-rules': { label: 'Formatos', text: 'Lo que Pipkite lee en cada canal, y Empezar a copiar con un clic. Elige otro formato o enseña uno si no lee bien.' },
    },
    note: 'Las pantallas muestran la interfaz en inglés; la app también está en francés, español, alemán y ruso.',
  },

  free: {
    eyebrow: 'Precio',
    title: 'Gratis. Ni prueba, ni freemium.',
    lead: 'Sin suscripción, sin tarjeta, sin plan «pro» que esconda lo mejor. Descárgalo, consigue tu clave gratis y úsalo todo.',
    price: '0 €',
    forever: 'para siempre',
    included: [
      'La app completa, sin límites',
      'Canales y señales de Telegram ilimitados',
      'Formatos para todos tus canales',
      'Revisión con IA de cada señal',
      'Actualizaciones automáticas firmadas',
      'Panel de beneficios y latencia en directo',
    ],
    privacyEyebrow: 'Privacidad y seguridad',
    privacyTitle: 'Gratis no significa que tú seas el producto',
    privacy: [
      { title: 'Tus datos se quedan en tu PC', text: 'Historial, ajustes y registros viven en una base de datos local. Los secretos se cifran con Windows DPAPI.' },
      { title: 'Nunca tus contraseñas del bróker', text: 'Tu acceso al bróker se queda en MetaTrader. Pipkite nunca lo pide.' },
      { title: 'Módulos y actualizaciones firmados', text: 'Cada módulo de parser y cada versión van firmados con ECDSA y se verifican antes de cargarse.' },
    ],
  },

  faq: {
    eyebrow: 'Preguntas',
    title: 'Preguntas y respuestas',
    leadHtml:
      '¿Nuevo en esto? Lee la <a href="/telegram-to-mt5-copier">guía paso a paso</a>. La app incluye además una guía completa con capturas de cada pantalla.',
    items: [
      {
        q: '¿Qué es Pipkite?',
        a: `Pipkite es una app gratis para Windows que copia señales de trading de canales y grupos de Telegram a MetaTrader 5. Lee cada mensaje nuevo, encuentra el símbolo, la dirección, la entrada, el stop-loss y los take-profits, los comprueba con tus reglas de riesgo y coloca la orden en tu propio terminal MT5 en unos ${ms} ms. Una revisión opcional con IA da una segunda opinión sobre cada señal.`,
      },
      {
        q: '¿Pipkite es realmente gratis?',
        a: 'Sí. La app, los formatos, la revisión con IA y las actualizaciones son gratis, sin suscripción, prueba ni tarjeta. La clave de licencia también es gratis; identifica tu instalación ante los servicios en línea (IA, formatos compartidos, parsers a medida, actualizaciones).',
      },
      {
        q: '¿Cómo copio señales de Telegram a MT5 automáticamente?',
        a: 'Instala Pipkite, inicia sesión con tu cuenta de Telegram y marca los canales a copiar, pulsa «Iniciar MetaTrader» para adjuntar el Expert Advisor de Pipkite y aprueba el emparejamiento, luego fija tu tamaño de lote o % de riesgo. Cada canal muestra sus últimas señales tal como Pipkite las lee: si están bien, pulsa «Empezar a copiar». Desde entonces, las nuevas señales se colocan solas en MT5. Pausa o reanuda la copia con un clic.',
      },
      {
        q: '¿Qué tan rápido es, de verdad?',
        a: `La parte propia de Pipkite, desde que Telegram entrega el mensaje hasta que la orden se envía a MT5, tarda unos ${ms} ms (mediana) en el PC de referencia. La entrega de Telegram, tu bróker y tu conexión añaden su propio tiempo. El panel muestra la latencia medida en tu equipo.`,
      },
      {
        q: '¿Funciona con mi bróker?',
        a: 'Pipkite coloca las órdenes mediante un Expert Advisor dentro de tu propio terminal de escritorio MetaTrader 5 en Windows, así que funciona con los brókers con los que operas en MT5. Tu acceso se queda en MetaTrader. Asocia cada símbolo del canal (por ejemplo GOLD) al nombre de tu bróker (por ejemplo XAUUSD).',
      },
      { q: '¿Funciona con MetaTrader 4?', a: 'No. Pipkite solo es compatible con MetaTrader 5.' },
      {
        q: '¿Puede copiar de canales y grupos privados?',
        a: 'Sí. Pipkite inicia sesión en Telegram como tú, así que puede leer cualquier canal o grupo del que tu cuenta sea miembro, incluidos los privados. Solo se copian los mensajes que llegan después de iniciar sesión; el historial nunca se convierte en órdenes.',
      },
      {
        q: '¿Puedo probarlo sin arriesgar dinero?',
        a: 'Sí. Conecta primero una cuenta demo de MT5: la copia funciona exactamente igual sin nada en juego. El asistente también tiene un paso «Test a sample» que muestra lo que Pipkite lee de un mensaje pegado sin enviar nada. La copia está activa en cuanto MT5 está emparejado, y la pausa detiene al instante las nuevas operaciones.',
      },
      {
        q: '¿Tengo que configurar o escribir un parser?',
        a: 'No. Pipkite incluye formatos que leen la mayoría de las señales (varios idiomas, emojis, rangos de entrada, varios TP). Cuando marcas un canal, Pipkite prueba cada formato con sus mensajes recientes, incluidos los formatos que otros usuarios de Pipkite crearon para ese mismo canal, y muestra sus señales tal como las lee el mejor. Si ninguno las lee bien, marca las partes de una señal para enseñárselo a Pipkite, o deja que la IA proponga un formato, y compruébalo con los mensajes recientes. También puedes pedir un parser a medida al equipo de Pipkite. Un canal solo se copia cuando has revisado sus primeras señales y pulsado «Empezar a copiar».',
      },
      {
        q: '¿La revisión con IA siempre acierta?',
        a: 'No. Estima la probabilidad de que el precio alcance el TP1 antes del stop-loss: primero a partir de las distancias de la propia señal (un TP1 a la mitad de distancia que el stop se alcanza primero unas dos veces de cada tres) y luego un poco a partir de la tendencia en H4, H1 y M15; un TP1 y un stop muy juntos en comparación con los movimientos de un minuto la acercan al 50 %. Buena significa 60 % o más; Mala, 40 % o menos. Es una estimación, no una promesa de beneficio; se muestra como consejo junto a cada señal y la mejoramos con el tiempo.',
      },
      {
        q: '¿La IA ve mi cuenta?',
        a: 'No. Solo se envían los campos de la señal (símbolo, dirección, tipo de orden, entrada, stop-loss y take-profits), más las velas de precio públicas recientes de ese símbolo (M1 a H4) para que la revisión lea el mercado. Nunca tu número de cuenta, saldo, acceso al bróker, chats ni el texto de los mensajes. La señal y su veredicto se guardan con tu clave de licencia para ayudar a la IA a aprender.',
      },
      {
        q: '¿Qué idiomas están disponibles?',
        a: 'Esta web está disponible en inglés, francés, español, alemán, ruso y árabe. La app Pipkite está en inglés, francés, español, alemán y ruso; sigue el idioma de Windows, y puedes cambiarlo en Ajustes > Idioma. Las señales pueden estar en varios idiomas: el formato Universal lee inglés, francés, alemán, italiano, español, portugués, árabe, persa y ruso, otro lee turco e indonesio, y puedes enseñarle a Pipkite cualquier otro.',
      },
      {
        q: '¿Mi PC tiene que estar encendido?',
        a: 'Sí. Pipkite y MetaTrader funcionan en tu PC con Windows, así que la suspensión, el apagado o un terminal MT5 cerrado pausan la copia. Pipkite puede mantener Windows despierto mientras copia; para copiar 24/7, usa un VPS con Windows.',
        link: { path: '/vps', text: 'Consigue un VPS con Windows de Pipkite' },
      },
      {
        q: 'Windows muestra un aviso de SmartScreen. ¿Es normal?',
        a: 'Esta primera versión aún no está firmada con un certificado de pago, así que Windows puede avisarte. Elige «Más información → Ejecutar de todas formas». Puedes verificar el archivo con la suma SHA-256 de la página de descarga.',
      },
    ],
  },

  contact: {
    lead: 'Envíanos un mensaje y te responderemos por correo electrónico.',
    troubleshooting: 'Guía de solución de problemas',
    name: 'Nombre',
    optional: '(opcional)',
    email: 'Correo electrónico',
    category: 'Tipo de problema',
    select: 'Elige una categoría',
    categories: {
      INSTALLATION: 'Instalación', LICENSE: 'Clave de licencia', CONNECTION: 'Telegram o MetaTrader',
      TECHNICAL: 'Problema técnico', OTHER: 'Otro',
    },
    message: 'Describe el problema',
    submit: 'Enviar solicitud de soporte',
    useEmail: 'Usa el correo electrónico de esta página para contactarnos.',
    received: 'Solicitud recibida',
    receivedNote: 'Guarda esta referencia. Nuestro equipo puede responder al correo que proporcionaste.',
    reference: 'Número de referencia',
    sendAnother: 'Enviar otra solicitud',
    status: {
      sending: 'Enviando tu solicitud…',
      failed: 'No pudimos confirmar tu solicitud. Intenta enviarla de nuevo.',
      limited: 'Se han enviado demasiadas solicitudes. Inténtalo más tarde.',
      invalid: 'Revisa los campos e inténtalo de nuevo.',
      verification: 'No se pudo completar la verificación. Inténtalo de nuevo.',
    },
  },

  ideas: {
    title: 'Ayúdanos a mejorar Pipkite',
    lead: '¿Echas en falta una función o tienes una idea para mejorar Pipkite? Propónla en GitHub. Leemos cada solicitud e incorporamos las mejores en las próximas versiones.',
    suggest: 'Proponer una idea',
  },
  cta: {
    title: 'Deja de perder entradas. Copia en milisegundos.',
    lead: 'Descarga gratis, clave gratis y un asistente de configuración guiado.',
  },

  donate: {
    title: 'Apoya a Pipkite',
    nav: 'Donar',
    lead: 'Ayúdanos a mantener Pipkite gratis, mejorar la experiencia y construir lo que viene.',
    optional: ['100 % opcional', 'Cada aporte ayuda'],
    coins: {
      btc: { name: 'Bitcoin', network: 'Red principal de Bitcoin' },
      sol: { name: 'Solana', network: 'Red principal de Solana' },
      eth: { name: 'Ethereum', network: 'Red principal de Ethereum' },
    },
    send: 'Envía la moneda indicada por la red correspondiente. Comprueba la dirección completa en tu cartera antes de confirmar.',
    address: 'Dirección de recepción',
    copy: 'Copiar dirección',
    copyFailed: 'El portapapeles no está disponible. Selecciona y copia la dirección de arriba.',
    openWallet: 'Abrir en la cartera',
    qr: (coin: string) => `Código QR de la dirección de ${coin} de Pipkite`,
    scan: 'Mostrar el código QR',
    public: 'Las transferencias se registran en una cadena de bloques pública.',
    comingSoon: 'Dirección de la cartera muy pronto',
    notYet: 'Aún no disponible',
    banner: {
      before: 'Cada apoyo marca la ',
      accent: 'diferencia',
      after: '',
      text: 'Tu apoyo ayuda a mantener el servicio y a financiar futuras mejoras.',
      button: 'Apoya a Pipkite',
      note: ['Donación opcional', 'Gracias por apoyar el software independiente'],
    },
  },

  download: {
    breadcrumb: 'Descargar',
    h1: 'Descarga el copiador gratis de Telegram a MT5',
    sub: (v: string) => `Pipkite ${v} para Windows 10 y 11. Publicado el`,
    whatsNew: 'Novedades',
    installer: { title: 'Instalador', badge: 'Recomendado', text: 'Se instala solo para ti, sin permisos de administrador. Añade un acceso directo al menú Inicio y la guía de usuario.' },
    portable: { title: 'Zip portátil', text: 'Descomprímelo donde puedas escribir y ejecuta Pipkite.Launcher.exe. No se instala nada.' },
    sha: 'SHA-256',
    checkHint: 'Comprueba una descarga en PowerShell:',
    stepsTitle: 'Listo en tres pasos',
    steps: [
      { title: 'Ejecuta el instalador', text: `Abre ${DOWNLOADS.installer.name}. Si aparece SmartScreen, elige «Más información → Ejecutar de todas formas».` },
      { title: 'Añade tu clave gratis', text: 'El asistente de bienvenida te pide la clave de licencia. Pégala y pulsa «Validar y guardar».' },
      { title: 'Sigue el asistente', text: 'Conecta Telegram, abre MetaTrader, elige tus canales y su formato, y prueba una señal.' },
    ],
    noKey: '¿Aún no tienes clave? Consigue una gratis',
    reqTitle: 'Requisitos del sistema',
    req: [
      'Windows 11 o Windows 10 22H2, 64 bits',
      '2 núcleos o más, 4 GB de RAM, SSD recomendado',
      'MetaTrader 5, con sesión iniciada en tu bróker',
      'Una cuenta de Telegram',
      '.NET Framework 4.8 (incluido en Windows 10/11)',
    ],
    reqNote: 'La suspensión, el apagado o un terminal MT5 cerrado pausan la copia. Para copiar 24/7, usa un VPS con Windows. La app está en inglés, francés, español, alemán y ruso.',
    vpsLink: 'Consigue un VPS con Windows de Pipkite',
  },

  license: {
    breadcrumb: 'Clave de licencia gratis',
    h1: 'Tu clave, gratis y para siempre',
    lead: 'Sin pago y sin tarjeta. La clave conecta tu instalación con los servicios en línea de Pipkite:',
    unlocks: ['Revisión con IA de cada señal', 'Formatos compartidos por otros usuarios y ayuda de la IA con los formatos', 'Parsers a medida y actualizaciones automáticas firmadas'],
    skipHtml: 'La app se abre sin clave y lee las señales con sus formatos incluidos, pero la revisión con IA, los formatos compartidos, los parsers a medida y las actualizaciones la necesitan. Añádela en el asistente de bienvenida o más tarde en <strong>Ajustes → IA y licencia</strong>.',
    name: 'Tu nombre',
    namePh: 'Ana Trader',
    email: 'Correo electrónico',
    nameOpt: "(opcional)",
    emailPh: 'tu@ejemplo.com',
    submit: "Recibir mi clave gratis por email",
    generating: "Enviando…",
    detailsUse: "Solo usamos tu email para enviarte la clave y, si marcas la casilla, las novedades.",
    privacy: 'Privacidad',
    ready: "Revisa tu bandeja de entrada",
    updates: "Avisarme por email cuando salga una nueva versión de Pipkite",
    updatesHint: "Pocos emails al año. Te das de baja con un clic.",
    emailSentHtml: "Enviamos tu clave de licencia gratuita a <strong></strong>. Si no llega en unos minutos, revisa la carpeta de spam.",
    done: 'Listo',
    afterHtml: [
      "Abre el email de Pipkite y copia tu clave.",
      'Abre Pipkite (o <a href="/download">descárgalo</a>).',
      'Pega la clave en el asistente de bienvenida o en Ajustes → IA y licencia.',
      'Pulsa <strong>Validar y guardar</strong>. El estado se pone en verde.',
    ],
    errors: {
      name: 'Escribe tu nombre.',
      email: "Escribe un email válido. Te enviamos la clave allí.",
      bad: 'Revisa tus datos e inténtalo de nuevo.',
      rate: 'Demasiadas solicitudes. Espera un minuto e inténtalo de nuevo.',
      server: 'El servicio de licencias tiene problemas. Inténtalo de nuevo en un momento.',
      mail: "No pudimos enviar el email. Revisa la dirección e inténtalo de nuevo.",
      unexpected: 'El servicio de licencias devolvió una respuesta inesperada.',
      network: 'No se pudo contactar con el servicio de licencias. Revisa tu conexión e inténtalo de nuevo.',
    },
  },

  guide: {
    breadcrumb: 'Guía de Telegram a MT5',
    h1: 'Cómo copiar señales de Telegram a MetaTrader 5 automáticamente',
    lead: 'Una guía completa y práctica: de una señal publicada en un canal de Telegram a una orden en tu terminal MT5, sin copiar precios a mano.',
    updated: 'Actualizado el',
    by: 'Por el equipo de Pipkite',
    readTime: '7 min de lectura',
    shortTitle: 'Respuesta corta',
    short: `Para copiar señales de Telegram a MT5 automáticamente, instala un copiador de Telegram a MT5 como Pipkite, inicia sesión con tu cuenta de Telegram, elige los canales a copiar, adjunta el Expert Advisor del copiador a tu terminal MetaTrader 5, elige el formato de señal de cada canal y fija tu tamaño de lote o % de riesgo. Cada nueva señal se lee y se coloca como orden por sí sola, en unos ${ms} ms. Un clic pausa o reanuda la copia.`,
    figures: {
      metatrader: { alt: 'Pantalla MetaTrader de Pipkite con la lista de terminales, el botón Iniciar MetaTrader y el estado del emparejamiento', caption: 'La pantalla MetaTrader: abre el terminal, aprueba el emparejamiento, asocia símbolos.' },
      'signal-rules': { alt: 'Pantalla Reglas de señales de Pipkite con los canales y las últimas señales del canal seleccionado tal como Pipkite las lee', caption: 'Reglas de señales: lo que Pipkite lee en cada canal.' },
      'execution-policy': { alt: 'Pantalla Política de ejecución de Pipkite con tamaño de posición, take-profits y tiempos', caption: 'Política de ejecución: cuánto, qué objetivos y cuándo no operar.' },
    },
    sections: [
      {
        id: 'what-is',
        title: '¿Qué es un copiador de Telegram a MT5?',
        html: `<p>Un copiador de Telegram a MT5 es un programa que vigila canales o grupos de Telegram y convierte cada señal de trading en una orden en MetaTrader 5. Una señal como «GOLD BUY 4299–4295, SL 4282, TP 4307» se lee, se extraen el símbolo, la dirección, la entrada, el stop-loss y los take-profits, tus propias reglas deciden el tamaño y la orden se envía a tu bróker a través de MT5.</p>
<p>Copiar a mano es lento y propenso a errores: para cuando desbloqueas el móvil, lees el mensaje y escribes la orden, el precio ya se ha movido. Un copiador elimina ese retraso y los errores de tecleo, y sigue trabajando mientras duermes.</p>
<p>Pipkite es un copiador de Telegram a MT5 gratis para Windows 10 y 11. Esta guía lo instala y configura de principio a fin.</p>`,
      },
      {
        id: 'need',
        title: 'Qué necesitas',
        html: `<ul>
<li>Un PC con Windows 10 (22H2) o Windows 11, de 64 bits, con 4 GB de RAM. Un <a href="/vps">VPS con Windows</a> sirve para copiar 24/7.</li>
<li>MetaTrader 5 (escritorio) con sesión iniciada en tu bróker. Una cuenta demo es lo mejor para empezar.</li>
<li>Tu cuenta de Telegram, miembro de los canales o grupos que quieres copiar.</li>
<li>Un API ID y un hash de Telegram gratis en <code>my.telegram.org</code> (un minuto).</li>
<li>Pipkite y una <a href="/license">clave de licencia gratis</a> para la revisión con IA, los formatos compartidos, los parsers a medida y las actualizaciones.</li>
</ul>`,
      },
      {
        id: 'step-1',
        title: 'Paso 1: instala Pipkite',
        html: `<p><a href="/download">Descarga el instalador</a> y ejecútalo. Se instala solo para tu usuario de Windows, sin permisos de administrador. Si aparece Windows SmartScreen, elige <strong>Más información → Ejecutar de todas formas</strong>; puedes comprobar el archivo con la suma SHA-256 de la página de descarga. Al abrirlo por primera vez, un breve asistente te guía por cada paso de abajo, con un estado en directo para cada uno. La app sigue el idioma de Windows (español, inglés, francés, alemán o ruso).</p>`,
      },
      {
        id: 'step-2',
        title: 'Paso 2: conecta Telegram',
        html: `<ol>
<li>Ve a <code>my.telegram.org</code>, abre <strong>API development tools</strong> y copia el API ID y el API hash.</li>
<li>Pega ambos en Pipkite y pulsa <strong>Guardar credenciales</strong>. Se cifran en tu PC con Windows DPAPI y nunca se registran.</li>
<li>Escribe tu número, pulsa <strong>Enviar código</strong> e introduce el código que te envía Telegram (y tu contraseña de verificación en dos pasos si la usas).</li>
<li>Marca los canales y grupos a copiar: cada uno se añade en cuanto lo marcas. Los canales privados también funcionan, siempre que tu cuenta sea miembro.</li>
</ol>
<p>Solo se copian los mensajes que llegan después de iniciar sesión. El historial nunca se convierte en órdenes.</p>`,
      },
      {
        id: 'step-3',
        title: 'Paso 3: conecta MetaTrader 5',
        figure: 'metatrader',
        html: `<ol>
<li>En la pantalla <strong>MetaTrader</strong>, elige tu terminal y pulsa <strong>Iniciar MetaTrader</strong>. Pipkite instala su Expert Advisor, abre MT5 con él en un gráfico y activa los ajustes necesarios. Antes te lo pregunta.</li>
<li>Inicia sesión en tu bróker dentro de MetaTrader como siempre. Pipkite nunca pide la contraseña del bróker.</li>
<li>De vuelta en Pipkite, pulsa <strong>Aprobar emparejamiento</strong> y escribe tu número de cuenta para confirmar. Empareja primero una <strong>cuenta demo</strong>: en cuanto hay una cuenta emparejada, la copia está activa.</li>
<li>Asocia el símbolo de cada canal al nombre de tu bróker, por ejemplo «GOLD» del canal a «XAUUSD» de tu bróker.</li>
</ol>`,
      },
      {
        id: 'step-4',
        title: 'Paso 4: elige el formato de cada canal',
        figure: 'signal-rules',
        html: `<p>Cada proveedor escribe sus señales a su manera. Pipkite necesita conocer el <em>formato</em> de cada canal antes de copiarlo.</p>
<ol>
<li>Marca un canal en <strong>Fuentes de Telegram</strong>, o selecciónalo en <strong>Reglas de señales</strong>. Pipkite prueba cada formato con los últimos mensajes del canal, incluidos los formatos que otros usuarios de Pipkite crearon para ese canal, y muestra sus señales tal como las lee el mejor: dirección, símbolo, entrada, SL y TP.</li>
<li>Si se leen bien, pulsa <strong>Empezar a copiar</strong>.</li>
<li>¿No es correcto? Pulsa <strong>¿No es correcto?</strong> para ver lo que lee cada formato y elegir otro, marca el símbolo, la dirección, la entrada, el SL y los TP de una señal para enseñárselo a Pipkite, o pulsa <strong>Pedir un formato a la IA</strong>. Comprueba el resultado con los mensajes recientes antes de usarlo.</li>
<li>¿Sigues sin conseguirlo? Marca <strong>Mostrar herramientas avanzadas</strong> y pulsa <strong>Pedir un parser a medida</strong>: el equipo de Pipkite crea uno, que se instala solo sin reiniciar.</li>
</ol>
<p>No se copia nada hasta que pulsas <strong>Empezar a copiar</strong>. Un formato que eliges o enseñas en la ventana de formatos también lo espera; mientras tanto, las señales del canal aparecen en Historial con lo que Pipkite habría hecho.</p>`,
      },
      {
        id: 'how-it-reads',
        title: 'Cómo lee Pipkite una señal',
        html: `<p>Pipkite nunca adivina. Cada mensaje nuevo pasa por los mismos cuatro pasos, y solo un mensaje en el que todo está claro puede convertirse en una operación. Este es un ejemplo típico y lo que Pipkite lee de él:</p>
<div class="sig-demo"><p class="sig-msg" dir="ltr"><span class="sig-symbol">GOLD</span> <span class="sig-side">BUY</span> <span class="sig-price">4299 – 4295</span><br><span class="sig-label">🛑 SL</span> <span class="sig-price">4282</span><br><span class="sig-label">🎯 TP1</span> <span class="sig-price">4307</span> <span class="sig-label">TP2</span> <span class="sig-price">4320</span><br><span class="sig-skip">Good luck traders 🚀</span></p><p class="sig-legend">Azul: símbolo · Verde: compra o venta · Naranja: etiquetas · Gris: precios · Tachado: ignorado</p><dl class="sig-read"><dt>Símbolo</dt><dd>XAUUSD (el canal escribió GOLD)</dd><dt>Dirección</dt><dd>Compra</dd><dt>Entrada</dt><dd>entre 4295 y 4299 (Pipkite espera a que el precio llegue ahí)</dd><dt>Stop-loss</dt><dd>4282</dd><dt>Take-profits</dt><dd>4307 y 4320</dd><dt>Ignorado</dt><dd>«Good luck traders 🚀»</dd></dl></div>
<ol>
<li><strong>Limpiar.</strong> Los emojis, el texto en negrita, las letras estilizadas como 𝐆𝐎𝐋𝐃, los guiones raros y los dígitos como ٤٢٩٩ o ⁴²⁹⁹ se convierten en texto normal. Pipkite recuerda de dónde sale cada valor, así siempre puedes ver qué palabras leyó.</li>
<li><strong>Encontrar las partes.</strong> El <em>formato</em> del canal dice qué significa cada palabra: compra y venta (BUY, COMPRA, ACHAT, شراء y más), etiquetas como SL, TP o 🎯, y nombres como GOLD para XAUUSD. La entrada es un precio o un rango; se le puede añadir NOW / market para entrar al momento.</li>
<li><strong>Comprobar que tiene sentido.</strong>
<ul>
<li>Deben estar el símbolo, compra o venta, un precio de entrada, el stop-loss y un take-profit. Un BUY NOW sin precio no es un setup. Solo puede faltar el stop-loss, si lo permites en Política de ejecución: Pipkite lo coloca entonces a tu distancia máxima de stop.</li>
<li>Dos valores distintos para lo mismo nunca se adivinan: el mensaje pasa a Revisar.</li>
<li>Los precios deben cuadrar: en una compra, el stop-loss va por debajo de la entrada y los objetivos por encima; en una venta, al revés. Un precio pendiente lejos del mercado de hoy (como 23.50 por 2350) se rechaza como mal leído, igual que un stop-loss u objetivo por debajo de la mitad o por encima del doble de la entrada (un stop escrito en pips, como «SL 30 pips», tampoco es un precio).</li>
<li>Las preguntas, la charla y los resultados como «TP1 alcanzado» no son señales. Un mensaje editado nunca abre una segunda operación.</li>
</ul></li>
<li><strong>Decidir.</strong> <strong>Señal</strong>: todo está claro y la operación pasa a tus reglas. <strong>Revisar</strong>: falta algo o no está claro; aparece en el historial y nunca se opera. <strong>Ignorado</strong>: no es una operación.</li>
</ol>
<p><strong>De dónde sale el formato de un canal.</strong> Elige uno de los formatos incluidos en Pipkite, enséñale uno marcando las partes de un mensaje, deja que la IA sugiera uno, usa el que otro usuario de Pipkite creó para el mismo canal o pide un parser a medida al equipo de Pipkite. Elijas lo que elijas, primero lo compruebas con los mensajes del propio canal, y un formato nuevo solo opera después de pulsar <strong>Empezar a copiar</strong>.</p>
<p><strong>Después de leer.</strong> Una Signal pasa luego por tus reglas (tamaño de lote, spread, horario y lo demás), su símbolo se asocia al nombre que usa tu bróker y la orden se envía a MetaTrader 5.</p>`,
      },
      {
        id: 'step-5',
        title: 'Paso 5: fija tus reglas de riesgo',
        figure: 'execution-policy',
        html: `<ul>
<li><strong>Tamaño de posición:</strong> un lote fijo, o un porcentaje del equity arriesgado hasta el stop-loss. El cálculo por riesgo siempre redondea a la baja al paso de lote de tu bróker; si incluso el lote mínimo es demasiado, la operación se omite en lugar de forzarse.</li>
<li><strong>Take-profits:</strong> un solo objetivo, o la posición repartida entre varios. Los objetivos que el precio ya superó al abrirse la operación (un take-profit dentro de la zona de entrada) se dejan fuera y se usa el siguiente.</li>
<li><strong>Límites por símbolo:</strong> arriba de la página, elige cada símbolo que operas de la lista de tu bróker y fija su spread máximo, su desviación de entrada y su tamaño de lote. Un símbolo sin spread máximo nunca se opera. El oro, la plata y los principales pares de divisas traen límites sugeridos: pulsa <em>Usar los límites sugeridos</em>, revísalos y guarda.</li>
<li><strong>Otros límites:</strong> antigüedad máxima de la señal, posiciones abiertas, pérdida diaria y horario de trading.</li>
<li><strong>Zonas de entrada:</strong> con señales «buy 4299–4295», Pipkite espera a que el precio entre en la zona. La opción <em>force-enter</em> abre la operación si el precio la rebasó por unos pocos pips que tú eliges. Con <em>Órdenes a mercado</em>, para canales que nunca escriben NOW, cada señal entra de inmediato si el precio está dentro de tu desviación de entrada.</li>
<li><strong>Revisión con IA:</strong> activa «review every signal» para ver una opinión Buena / Incierta / Mala junto a cada señal en el feed en directo.</li>
</ul>`,
      },
      {
        id: 'step-6',
        title: 'Paso 6: prueba y deja que copie',
        html: `<p>No hay un modo de vista previa aparte: en cuanto MT5 está emparejado y pulsas «Empezar a copiar» para un canal, sus señales válidas se copian. Así que prueba antes de arriesgar dinero:</p>
<ul>
<li>En el paso <strong>Test a sample</strong> del asistente, pega un mensaje real del canal para ver exactamente lo que Pipkite lee. No se envía nada.</li>
<li>Empieza en una <strong>cuenta demo</strong> y observa algunas señales reales. El panel muestra las que se están copiando; el historial muestra cada mensaje con su decisión, así que una señal rechazada te dice por qué (sin stop-loss, símbolo sin asociar, spread demasiado amplio, etc.).</li>
<li>Usa <strong>Pausar la copia</strong> en la barra superior (o el icono de la bandeja) para detener al instante las nuevas operaciones, y <strong>Reanudar la copia</strong> para continuar. La pausa nunca cierra posiciones abiertas.</li>
</ul>`,
      },
      {
        id: 'formats',
        title: '¿Qué formatos de señal funcionan?',
        html: `<p>La mayoría de formatos que un proveedor use de forma constante. Los formatos incluidos leen muchos idiomas, emojis, Markdown, guiones inusuales, dígitos arábigo-índicos y en superíndice, decimales con coma y varios take-profits, e ignoran comentarios como «TP1 alcanzado» en lugar de adivinar. Para lo demás, enséñale el formato a Pipkite con una señal o deja que la IA sugiera uno. Si un proveedor cambia su forma de publicar, Pipkite te avisa cuando ya no lee sus señales: selecciona el canal en Reglas de señales y elige o enseña un formato nuevo.</p>`,
      },
      {
        id: 'ai',
        title: '¿Qué hace la revisión con IA?',
        html: `<p>La revisión con IA da una segunda opinión sobre cada señal: <strong>Buena</strong>, <strong>Incierta</strong> o <strong>Mala</strong>, según la probabilidad estimada de que el precio alcance el TP1 antes del stop-loss (Buena desde el 60 %, Mala con el 40 % o menos). Los motivos muestran las distancias, la tendencia y el spread. Solo se envían los campos de la señal, nunca tu cuenta ni tus mensajes.</p>
<p><strong>Puede equivocarse.</strong> Su puntuación es una estimación, no una promesa de beneficio. Tómala como un consejo; mejora con cada versión.</p>`,
      },
      {
        id: 'speed',
        title: '¿Qué tan rápida es la copia?',
        html: `<p>El procesamiento propio de Pipkite, desde que Telegram entrega el mensaje hasta que la orden se envía a MT5, tarda unos <strong>${ms} ms</strong> (mediana; ${p95} ms en el percentil 95) en el PC de referencia (${BENCH.machine}), con una escritura de registro a prueba de fallos antes de cada orden. Leer una señal tarda unos ${num(L, BENCH.parseP50Us, 1)} µs. La entrega de Telegram, tu bróker y tu red añaden su propio tiempo, y el panel muestra la latencia medida en tu equipo. Más detalles en la <a href="/#speed">sección de rendimiento</a>.</p>`,
      },
      {
        id: 'safety',
        title: 'Con seguridad',
        html: `<ul>
<li>Empareja primero una cuenta demo; pasa a una cuenta real solo cuando los resultados sean los que esperas.</li>
<li>Mantén siempre una regla de stop-loss y límites de spread por símbolo. Los símbolos sin límites no se operan.</li>
<li>Mantén tu PC despierto (Pipkite puede hacerlo) o usa un <a href="/vps">VPS</a>: la suspensión y el apagado pausan la copia.</li>
<li>Ningún copiador puede garantizar ejecuciones ni beneficios, y la revisión con IA puede equivocarse.</li>
</ul>`,
      },
      {
        id: 'troubleshooting',
        title: 'Solución de problemas',
        html: `<dl>
<dt>«Telegram: Sin configurar»</dt><dd>Introduce tu API ID y hash, y después inicia sesión con tu número.</dd>
<dt>«MT5 offline»</dt><dd>MetaTrader no está abierto o el Expert Advisor no está en un gráfico. Pulsa Iniciar MetaTrader; si MT5 ya está abierto, ciérralo y vuelve a pulsar Start.</dd>
<dt>Una señal aparece como «No admitida»</dt><dd>Ese canal aún no tiene formato. Selecciónalo en la pantalla Reglas de señales: si Pipkite lo lee bien, pulsa «Empezar a copiar».</dd>
<dt>Una señal aparece como Rechazada o Revisar</dt><dd>Abre la fila en el historial para ver por qué. No se envió nada.</dd>
<dt>La solicitud de emparejamiento nunca aparece</dt><dd>Abre MetaTrader e inicia sesión en tu bróker primero; después aprueba el emparejamiento.</dd>
</dl>`,
      },
      {
        id: 'words',
        title: 'Palabras que verás',
        html: `<dl>
<dt>Señal</dt><dd>Una idea de operación publicada en un canal: qué comprar o vender, a qué precio, con un stop-loss y take-profits.</dd>
<dt>Símbolo</dt><dd>Lo que se opera, como XAUUSD (oro) o EURUSD. Los brókeres a veces lo llaman de otra forma.</dd>
<dt>Entrada</dt><dd>El precio al que abrir la operación. Un rango como 4299–4295 significa en cualquier punto entre ambos.</dd>
<dt>Stop-loss (SL)</dt><dd>El precio al que la operación se cierra para limitar una pérdida.</dd>
<dt>Take-profit (TP)</dt><dd>El precio al que la operación se cierra con ganancia. Una señal puede tener varios.</dd>
<dt>Lote</dt><dd>El tamaño de una operación en MetaTrader.</dd>
<dt>Spread</dt><dd>La diferencia entre el precio de compra y el de venta. Un spread amplio encarece la operación.</dd>
<dt>Formato</dt><dd>Cómo lee Pipkite la forma de escribir señales de un canal.</dd>
<dt>Expert Advisor (EA)</dt><dd>Un pequeño complemento dentro de MetaTrader. El EA de Pipkite coloca las órdenes.</dd>
<dt>Cuenta demo</dt><dd>Una cuenta de práctica con dinero ficticio. Prueba ahí primero.</dd>
</dl>`,
      },
    ],
    ctaTitle: '¿Listo para copiar tu primera señal?',
    ctaText: 'Descarga gratis, clave gratis y un asistente que hace el trabajo pesado.',
    ctaButton: 'Descargar gratis',
  },

  vps: {
    breadcrumb: 'Pipkite VPS',
    eyebrow: 'Pipkite VPS',
    h1: 'Un VPS con Windows para Pipkite y MetaTrader 5',
    lead: 'Sigue copiando señales día y noche con tu PC apagado. Paga con cripto, recibe tu servidor minutos después de que se confirme el pago y gestiónalo aquí.',
    poweredBy: 'Con la tecnología de',
    points: ['Listo minutos después de confirmarse el pago', 'Archivo de Escritorio remoto y acceso en Mis servidores', 'Avisos antes de que termine, renovación con un clic'],
    seePlans: 'Ver planes',
    myServers: 'Mis servidores',
    plansTitle: 'Elige un plan',
    plansLead: 'Precios en dólares estadounidenses. Pagas con cripto a través de NOWPayments.',
    period: 'Periodo',
    months: (n: number) => (n === 1 ? '1 mes' : `${n} meses`),
    save: 'Ahorra {n} %',
    perMonth: '{price} al mes',
    total: '{total} por {period}',
    recommended: 'Recomendado',
    recommendedNote: 'El tamaño que recomendamos para Pipkite y MT5',
    cpu: '{n} vCPU',
    ram: '{n} GB de RAM',
    disk: '{n} GB de disco',
    order: 'Pedir',
    loading: 'Cargando planes…',
    noScript: 'Activa JavaScript para ver los planes y hacer un pedido.',
    closedTitle: 'Pipkite VPS no está disponible ahora mismo',
    closedText: 'Vuelve pronto. También puedes usar Pipkite en un VPS con Windows de otro proveedor: la guía está más abajo.',
    closedButton: 'Leer la guía',
    dialog: {
      title: 'Pedir {plan}',
      email: 'Email',
      emailHint: 'Los datos de tu servidor y los enlaces de acceso llegan a esta dirección.',
      total: 'Total',
      termsHtml: 'Acepto las <a href="/vps/terms" target="_blank">condiciones de Pipkite VPS</a> y quiero que mi servidor se prepare ya.',
      pay: 'Pagar con cripto',
      payNote: 'En la página siguiente pagas con USDT, BTC, ETH u otra moneda.',
      cancel: 'Cancelar',
    },
    status: {
      sending: 'Creando tu pedido…',
      opening: 'Abriendo la página de pago…',
      email: 'Escribe un email válido.',
      terms: 'Acepta las condiciones.',
      verification: 'No pudimos comprobar que no eres un robot. Inténtalo de nuevo.',
      limited: 'Demasiados intentos. Espera unos minutos y vuelve a intentarlo.',
      closed: 'Pipkite VPS no está disponible ahora mismo.',
      payment: 'No se pudo abrir la página de pago. Inténtalo de nuevo en unos minutos.',
      failed: 'Algo salió mal. Inténtalo de nuevo o contáctanos.',
    },
    howTitle: 'Cómo funciona',
    how: [
      { title: 'Pide y paga', text: 'Elige un plan y un periodo, escribe tu email y paga con cripto.' },
      { title: 'Lo preparamos', text: 'Tu servidor Windows suele estar listo unos minutos después de confirmarse el pago. Te avisamos por email.' },
      { title: 'Conéctate', text: 'Abre Mis servidores, descarga el archivo de Escritorio remoto e inicia sesión. Después instala MetaTrader 5 y Pipkite.' },
      { title: 'Mantenlo en marcha', text: 'Te escribimos 7, 3 y 1 día antes de la fecha de fin. Renueva con un clic en Mis servidores.' },
    ],
    guideTitle: 'Instalar Pipkite en un VPS',
    guideLead: 'Estos pasos sirven para Pipkite VPS y para un VPS con Windows de cualquier otro proveedor.',
    sections: [
      {
        id: 'why',
        title: 'Por qué un VPS',
        html: `<p>La suspensión, el apagado, un corte de internet o un MetaTrader cerrado pausan la copia. Un VPS (servidor privado virtual) es un ordenador con Windows que alquilas en un centro de datos. Siempre está encendido y conectado, así que Pipkite y MetaTrader siguen funcionando mientras tu PC está apagado.</p>
<p>Lo usas desde tu PC con Escritorio remoto, e instalas Pipkite y MetaTrader en él igual que en un PC.</p>`,
      },
      {
        id: 'need',
        title: 'Qué necesitas',
        html: `<ul>
<li>Un VPS con Windows de 64 bits: Windows Server 2019 o posterior, o Windows 10 (22H2) u 11. En Windows Server 2019, el instalador puede pedirte que instales antes .NET Framework 4.8 de Microsoft.</li>
<li>2 o más núcleos y 4 GB de RAM, lo mismo que para un PC.</li>
<li>Tu acceso de MetaTrader 5 del bróker, tu cuenta de Telegram y una <a href="/license">clave de licencia gratuita de Pipkite</a>.</li>
</ul>`,
      },
      {
        id: 'setup',
        title: 'Instalación',
        html: `<ol>
<li>Consigue un VPS con Windows: pide uno arriba o alquílalo a otro proveedor. Si puedes elegir dónde está, escoge uno cerca de los servidores de tu bróker.</li>
<li>Conéctate con Escritorio remoto. En Pipkite VPS, descarga el archivo de Escritorio remoto en <a href="/vps/servers">Mis servidores</a>; con otro proveedor, usa la dirección, el usuario y la contraseña que te dé.</li>
<li>Usa una contraseña larga que solo tú conozcas. En Pipkite VPS, <strong>Nueva contraseña</strong> en Mis servidores crea una por ti.</li>
<li>En el VPS, descarga Pipkite solo desde <a href="/download">pipkite.com</a> o nuestra página de GitHub, e instálalo.</li>
<li>Instala MetaTrader 5 desde tu bróker e inicia sesión.</li>
<li>Sigue el asistente de Pipkite como en un PC. La <a href="/telegram-to-mt5-copier">guía de instalación</a> muestra cada paso.</li>
<li>Pruébalo primero con una cuenta demo.</li>
</ol>`,
      },
      {
        id: 'running',
        title: 'Mantenerlo en marcha',
        html: `<ul>
<li>Para salir, cierra la ventana de Escritorio remoto: Pipkite y MetaTrader siguen funcionando. No elijas <strong>Cerrar sesión</strong> en el menú Inicio: eso los cierra.</li>
<li>En Pipkite, activa <strong>Iniciar Pipkite al iniciar sesión en Windows</strong> (Ajustes) e <strong>Iniciar MetaTrader automáticamente al iniciar Pipkite</strong> (página MetaTrader).</li>
<li>Después de que el VPS se reinicie, por ejemplo por actualizaciones de Windows, conéctate una vez con Escritorio remoto. Al iniciar sesión se abre Pipkite, y Pipkite abre MetaTrader.</li>
<li>Mientras Pipkite está cerrado, las operaciones abiertas siguen en tu bróker con su stop loss y take profit, pero no se copian señales nuevas.</li>
</ul>`,
      },
      {
        id: 'limits',
        title: 'Lo que un VPS no cambia',
        html: `<ul>
<li>Un VPS mantiene la copia activa. No mejora las señales ni hace las operaciones más rentables.</li>
<li>La rapidez con que las órdenes llegan a tu bróker depende de dónde estén el VPS y los servidores de tu bróker.</li>
<li>Tus datos de Pipkite, tu sesión de Telegram y tu acceso a MetaTrader están en el VPS, y la empresa de hosting gestiona ese servidor. Elige un proveedor de confianza.</li>
</ul>`,
      },
      {
        id: 'safety',
        title: 'Mantente seguro',
        html: `<ul>
<li>Usa una contraseña larga y única para el VPS y no la compartas nunca. El soporte de Pipkite nunca te la pedirá.</li>
<li>Deja que Windows instale sus actualizaciones y no compartas el VPS con otras personas.</li>
<li>Instala solo software de confianza: el VPS guarda tu sesión de Telegram y tu acceso a MetaTrader.</li>
</ul>`,
      },
    ],
    faqTitle: 'Preguntas',
    faq: [
      {
        q: '¿Quién opera los servidores?',
        a: 'GoVPSFX, un proveedor de VPS para traders, los opera en sus centros de datos. Pipkite vende el servicio, cobra el pago y responde a tus preguntas sobre él.',
      },
      {
        q: '¿Con qué criptomonedas puedo pagar?',
        a: 'USDT, BTC, ETH y muchas más, a través de NOWPayments. Los precios están en dólares estadounidenses y pagas el mismo valor en la moneda que elijas.',
      },
      {
        q: '¿Cuándo estará listo mi servidor?',
        a: 'Normalmente unos minutos después de que el pago se confirme en la blockchain. Si tarda más, te escribimos. Si no está listo en 24 horas, te devolvemos todo el dinero.',
      },
      {
        q: '¿Cómo me conecto?',
        a: 'Con Escritorio remoto, que viene con Windows; Microsoft también tiene apps gratuitas para Mac, iPhone y Android. Mis servidores muestra la dirección, el usuario y la contraseña, y te da un archivo de Escritorio remoto.',
      },
      {
        q: '¿Qué pasa cuando termina el periodo?',
        a: 'Te escribimos 7, 3 y 1 día antes. Si no renuevas, el servidor se detiene y se guarda poco tiempo; después se borra con todo lo que contiene. Si renuevas antes, vuelve tal como estaba.',
      },
      {
        q: '¿Puedo pedir un reembolso?',
        a: 'Sí. Pídelo dentro de los 3 días siguientes a la entrega y te devolvemos todo. Las renovaciones no se reembolsan. Las condiciones tienen los detalles.',
      },
      {
        q: '¿Puedo elegir dónde está el servidor?',
        a: 'No al hacer el pedido. Si necesitas un país concreto, contáctanos antes de pedir.',
      },
      {
        q: '¿Puedo usar otros programas en él?',
        a: 'Sí, es tu servidor Windows. Cualquier uso ilegal o abusivo, como spam, ataques o minería de criptomonedas, no está permitido y hace que detengamos el servidor.',
      },
    ],
    termsLink: 'Condiciones de Pipkite VPS',
  },

  vpsServers: {
    breadcrumb: 'Mis servidores',
    h1: 'Mis servidores',
    lead: 'Tus servidores Pipkite VPS: su acceso, su fecha de fin y lo que puedes hacer con ellos.',
    signInTitle: 'Iniciar sesión',
    signInLead: 'Escribe el email con el que hiciste el pedido. Te enviaremos un enlace de acceso, sin contraseña.',
    email: 'Email',
    sendLink: 'Envíame un enlace de acceso',
    linkSent: 'Si este email tiene un Pipkite VPS, el enlace de acceso va de camino. Sirve una vez, durante 15 minutos.',
    signingIn: 'Iniciando sesión…',
    linkExpired: 'Este enlace de acceso caducó o ya se usó. Pide uno nuevo abajo.',
    signOut: 'Cerrar sesión',
    signedInAs: 'Sesión iniciada como',
    noServers: 'Todavía no hay servidores para este email.',
    orderOne: 'Pedir un servidor',
    loading: 'Cargando…',
    signInAgain: 'Se cerró tu sesión. Vuelve a iniciarla.',
    orderTitle: 'Pedido',
    renewalTitle: 'Renovación',
    orderStates: {
      awaiting_payment: { title: 'Esperando tu pago', text: 'Termina de pagar en la página de pago. Esta página se actualiza sola.' },
      confirming: { title: 'Pago recibido', text: 'Esperando a que la blockchain lo confirme. Puede tardar unos minutos.' },
      partially_paid: { title: 'Falta parte del pago', text: 'Solo llegó parte del importe. Paga el resto en la misma página de pago o contáctanos con tu número de pedido.' },
      payment_failed: { title: 'El pago caducó o falló', text: 'Si aun así enviaste monedas, contáctanos con tu número de pedido. Si no, puedes volver a pedir.' },
      preparing: { title: 'Pago confirmado', text: 'Preparando tu servidor. Suele tardar unos minutos.' },
      ready: { title: 'Tu servidor está listo', text: 'Aquí tienes su acceso. También lo encuentras aquí siempre que inicies sesión con tu email.' },
      readyNoLogin: { title: 'Tu servidor está listo', text: 'Inicia sesión con tu email para ver su acceso.' },
      renewed: { title: 'Tu servidor está renovado', text: 'Su nueva fecha de fin aparece con el servidor, más abajo.' },
      delayed: { title: 'Esto está tardando más de lo normal', text: 'Lo sabemos y nos estamos ocupando. Te escribiremos en cuanto tu servidor esté listo. Si no está listo en 24 horas, te devolvemos todo el dinero.' },
      refunded: { title: 'Este pedido se reembolsó', text: 'Contáctanos si tienes alguna pregunta sobre él.' },
    },
    openPayment: 'Abrir la página de pago',
    forget: 'Ocultar este pedido',
    status: { active: 'Activo', on_hold: 'Terminado', deleted: 'Borrado' },
    power: { running: 'Encendido', stopped: 'Apagado' },
    paidUntil: 'Pagado hasta el {date}',
    endedHold: 'Terminado. Renuévalo antes del {date} para conservarlo.',
    ended: 'Terminado. Renuévalo pronto para conservarlo.',
    deletedNote: 'Este servidor se borró después de su fecha de fin.',
    address: 'Dirección',
    user: 'Usuario',
    password: 'Contraseña',
    show: 'Mostrar',
    hide: 'Ocultar',
    rdp: 'Archivo de Escritorio remoto',
    rdpNote: 'Abre el archivo y pega la contraseña cuando Windows la pida.',
    restart: 'Reiniciar',
    start: 'Encender',
    shutdown: 'Apagar',
    newPassword: 'Nueva contraseña',
    renew: 'Renovar',
    renewFor: 'Renovar por',
    confirm: {
      reboot: '¿Reiniciar este servidor? Los programas se cierran y solo vuelven a abrirse si arrancan con Windows.',
      shutdown: '¿Apagar este servidor? Pipkite y MetaTrader se detienen hasta que lo enciendas de nuevo.',
      password: '¿Crear una contraseña nueva? La anterior dejará de funcionar.',
    },
    done: {
      reboot: 'Reiniciando. Tarda uno o dos minutos.',
      start: 'Encendiendo. Tarda uno o dos minutos.',
      shutdown: 'Apagando.',
      password: 'Nueva contraseña creada.',
    },
    errors: {
      email: 'Escribe un email válido.',
      limited: 'Demasiados intentos. Espera unos minutos y vuelve a intentarlo.',
      verification: 'No pudimos comprobar que no eres un robot. Inténtalo de nuevo.',
      unavailable: 'Esto no está disponible ahora mismo. Inténtalo de nuevo en unos minutos.',
      provider: 'El servidor no respondió. Inténtalo de nuevo en unos minutos o contáctanos.',
      onHold: 'Renueva primero este servidor.',
      noPassword: 'No tenemos esta contraseña. Usa Nueva contraseña para crear una.',
      payment: 'No se pudo abrir la página de pago. Inténtalo de nuevo en unos minutos.',
      failed: 'Algo salió mal. Inténtalo de nuevo o contáctanos.',
    },
    nextTitle: 'Siguientes pasos',
    nextHtml: `<ol>
<li>Abre el archivo de Escritorio remoto e inicia sesión con la contraseña de arriba.</li>
<li>En el servidor, instala MetaTrader 5 de tu bróker y <a href="/download">Pipkite</a>, y sigue la <a href="/telegram-to-mt5-copier">guía de instalación</a>.</li>
<li>En Pipkite, activa <strong>Iniciar Pipkite al iniciar sesión en Windows</strong> e <strong>Iniciar MetaTrader automáticamente al iniciar Pipkite</strong>.</li>
<li>Para salir, cierra la ventana de Escritorio remoto. No cierres sesión: eso cierra Pipkite y MetaTrader.</li>
</ol>`,
  },

  vpsTerms: {
    breadcrumb: 'Condiciones',
    h1: 'Condiciones de Pipkite VPS',
    lead: 'Las reglas para comprar y usar un servidor Pipkite VPS, en lenguaje sencillo.',
    sections: [
      {
        h: 'Con quién tratas',
        html: '<p>Pipkite vende Pipkite VPS y es tu contacto para este servicio. GoVPSFX, nuestro socio de hosting, opera los servidores en sus centros de datos. Pagas a Pipkite, y GoVPSFX no recibe de nosotros ninguno de tus datos personales.</p>',
      },
      {
        h: 'Qué recibes',
        html: '<p>Un servidor virtual con Windows con los recursos del plan que elegiste, durante el periodo que pagaste, que usas con Escritorio remoto. Lo preparamos en cuanto se confirma tu pago, normalmente en minutos. Si no está listo en 24 horas, te devolvemos todo el dinero.</p>',
      },
      {
        h: 'Precios y pago',
        html: '<p>Los precios están en dólares estadounidenses y se muestran antes de pagar. Pagas con cripto a través de NOWPayments, en su propia página. Solo empezamos a preparar tu servidor cuando llega el importe completo; si solo llega una parte, paga el resto en la misma página o contáctanos. Las comisiones de red por enviar cripto corren de tu cuenta.</p>',
      },
      {
        h: 'Fin del periodo',
        html: '<p>Te escribimos 7, 3 y 1 día antes de la fecha de fin, y puedes renovar en Mis servidores. Si no renuevas, el servidor se detiene en la fecha de fin, se guarda poco tiempo y después se borra con todo lo que contiene. Un servidor borrado no se puede recuperar.</p>',
      },
      {
        h: 'Reembolsos',
        html: '<p>Pídelo dentro de los 3 días siguientes a la entrega y te devolvemos el precio completo que pagaste en dólares, en USDT o en la moneda con la que pagaste, a la dirección que nos indiques. El servidor deja entonces de ser tuyo. Las renovaciones no se reembolsan.</p>',
      },
      {
        h: 'Uso del servidor',
        html: `<ul>
<li>El servidor es tuyo para usarlo. Guarda su contraseña en privado y conserva tus propias copias de todo lo importante: no hacemos copias de seguridad de tus datos.</li>
<li>No lo uses para nada ilegal o abusivo, como spam, ataques, escaneos, phishing, malware, infracción de derechos de autor o minería de criptomonedas. Detenemos los servidores usados así, sin reembolso.</li>
<li>Nosotros o GoVPSFX podemos reiniciar un servidor por mantenimiento o seguridad.</li>
</ul>`,
      },
      {
        h: 'Sin garantías',
        html: '<p>Trabajamos para que los servidores sigan funcionando, pero no podemos prometer un servicio sin interrupciones. Un servidor no hace el trading más seguro ni más rentable: operar conlleva un alto riesgo de pérdidas. En la medida en que la ley lo permita, nuestra responsabilidad se limita a lo que pagaste por el periodo en curso.</p>',
      },
      {
        h: 'Cambios',
        html: '<p>Podemos actualizar estas condiciones. Se aplica a cada pedido la versión que se mostraba al pedir o renovar.</p>',
      },
      {
        h: 'Contacto',
        html: '<p>Para una pregunta o un reembolso, <a href="/contact">contáctanos</a> con tu número de pedido.</p>',
      },
    ],
  },

  changelog: {
    breadcrumb: 'Novedades',
    h1: 'Novedades',
    lead: 'Lo nuevo en cada versión de Pipkite.',
    version: (v: string) => `Versión ${v}`,
    firstRelease: 'Primera versión',
    downloadButton: (v: string) => `Descargar ${v}`,
    latest: "Última versión",
    releases: {
      '1.1.4': [
        {
          h: "Novedades",
          items: [
            "Las señales a mercado sin precio de entrada pueden operarse si lo permites: marca «Entrar al precio actual en señales a mercado sin precio de entrada» en Política de ejecución. La señal se abre entonces al precio actual, con su stop loss y su take profit. Desactivado por defecto.",
            "Se leen las señales a mercado en español («Compra por mercado en GainX 1200») y los índices sintéticos PainX / GainX.",
            "Las ideas de trading como «[Sell Limit] XAUUSD … We look to Sell at …», en inglés y en árabe, se convierten en órdenes pendientes. Sus actualizaciones «[Live Trade]» nunca abren la misma operación por segunda vez.",
          ],
        },
        {
          h: "Correcciones",
          items: [
            "Una expiración escrita como fecha («Expires: 2026-12-22 06:00») ya no fija una expiración de orden incorrecta: se usa tu propia expiración de órdenes pendientes.",
            "«Limit Sell», con el tipo de orden escrito primero, es una orden limitada.",
          ],
        },
        {
          h: "Léelo después de actualizar",
          items: [
            "Los canales que usan un formato integrado vuelven a pedir tu aprobación: selecciona cada uno en Reglas de señales y haz clic en Empezar a copiar.",
          ],
        },
      ],
      '1.1.3': [
        {
          h: 'Novedades',
          items: [
            'La ventana de Pipkite ahora habla francés, español, alemán y ruso. Sigue el idioma de Windows; cámbialo en Ajustes > Idioma.',
            'Esta web ahora también está en alemán y ruso.',
            'Una revisión de IA más precisa: un TP1 y un stop-loss muy juntos en comparación con los movimientos de un minuto ahora reciben una probabilidad más cercana al 50 %, porque esas configuraciones ajustadas se valoraban demasiado alto. El nuevo modelo también se comprobó con otros cinco años de precios del oro.',
          ],
        },
        {
          h: 'Parsers',
          items: [
            'Nueva clave de firma de parsers: actualiza a esta versión para recibir nuevos parsers a medida. Los parsers que ya tienes siguen funcionando.',
          ],
        },
      ],
      '1.1.2': [
        {
          h: 'Léelo después de actualizar',
          items: [
            'Después de restaurar una copia de seguridad completa, vuelve a introducir tu clave de licencia en Ajustes: las copias de seguridad ya no la contienen.',
          ],
        },
        {
          h: 'Seguridad',
          items: [
            'Un texto de un canal, o una respuesta mal formada de la revisión de IA o del servicio de actualizaciones, ya no puede detener el motor, y una regla de formato manipulada ya no puede bloquearlo al cargarla.',
            'Tu clave de licencia, el API ID y el hash de Telegram y tu número de teléfono ahora se guardan cifrados para tu cuenta de Windows, como ya decía Ajustes.',
            'Las copias de seguridad ya no contienen tu clave de licencia.',
            'Pipkite se comunica con los servidores solo por https (http simple solo con un servidor en este PC) y nunca pasa tu clave de licencia cuando un servidor lo redirige a otra dirección.',
            'Pipkite solo abre MetaTrader 5 por sí mismo, nunca otro programa que indique un ajuste.',
            'Exportación CSV: un nombre de canal o un símbolo que empieza por = + - o @ queda como texto simple en una hoja de cálculo.',
            'Las direcciones de correo se eliminan por completo del texto enviado para la ayuda de formato o el soporte, y la dirección de tu propio proveedor de IA ya no puede ocultar otro servidor después de una @.',
            'Encontrado y comunicado en privado por Amine Jeait. ¡Gracias!',
          ],
        },
      ],
      '1.1.1': [
        {
          h: 'Léelo después de actualizar',
          items: [
            'Los formatos integrados ahora leen una forma más de escribir una señal, así que cada canal que usa uno muestra Aún no se copia en Reglas de señales. Selecciónalo allí para ver sus últimas señales tal como Pipkite las lee y, si están bien, pulsa Empezar a copiar. Se conservan sus ajustes.',
          ],
        },
        {
          h: 'Correcciones',
          items: [
            'Se lee una entrada entre corchetes después de su etiqueta: «Enter <3765-3755>» es una entrada en 3755–3765.',
          ],
        },
      ],
      '1.1.0': [
        {
          h: 'Novedades',
          items: [
            'Entrada automática: cada mensaje decide cómo entra. Un mensaje que dice NOW entra de inmediato, BUY LIMIT o SELL STOP a un solo precio se convierte en una orden pendiente, y cualquier otra señal, un precio o una zona como «BUY 3622-3627», espera a que el precio esté dentro. Es lo predeterminado para un canal nuevo; un canal que ya tenías mantiene su elección, y puedes cambiarlo a Automático en Reglas de señales → Ajustes del canal → Cómo entra.',
            'Órdenes a mercado, para canales que nunca escriben NOW pero quieren que cada señal se tome al momento: cada señal entra de inmediato si el precio está dentro de la Entry deviation del símbolo respecto a su entrada (configúrala en Límites por símbolo, por ejemplo 3.00 para el oro) y el mensaje no es más antiguo que Max signal age. Más lejos, se omite en lugar de perseguirla. Un LIMIT o STOP a un solo precio sigue siendo una orden pendiente.',
          ],
        },
      ],
      '1.0.9': [
        {
          h: 'Léelo después de actualizar',
          items: [
            'Los formatos integrados ahora leen dos formas más de escribir una señal, así que cada canal que usa uno muestra Aún no se copia en Reglas de señales. Selecciónalo allí para ver sus últimas señales tal como Pipkite las lee y, si están bien, pulsa Empezar a copiar. Se conservan sus ajustes.',
          ],
        },
        {
          h: 'Novedades y correcciones',
          items: [
            'Se lee una entrada en la línea debajo de BUY o SELL: «XAUUSD BUY (ZONE)» con «3624-3614» sola en la línea siguiente es una compra en 3614–3624. Solo cuenta una línea con uno o dos precios y nada más.',
            '«BUY LIMITS» y «SELL LIMITS» se leen como BUY LIMIT y SELL LIMIT.',
            'Enseñar a Pipkite acepta una zona de entrada: marcar «3624 - 3614» como entrada ya no dice que no es un número.',
            'Una revisión con IA más precisa: su probabilidad de alcanzar el TP1 antes del stop-loss ahora se calibra con un año de precios reales del oro. Una entrada en sobrecompra o sobreventa y los objetivos más allá del rango reciente ya no cambian esa probabilidad.',
          ],
        },
      ],
      '1.0.8': [
        {
          h: 'Léelo después de actualizar',
          items: [
            'Los formatos integrados ahora leen zonas de entrada abreviadas, así que cada canal que usa uno muestra Aún no se copia en Reglas de señales. Selecciónalo allí para ver sus últimas señales tal como Pipkite las lee y, si están bien, pulsa Empezar a copiar. Se conservan sus ajustes.',
          ],
        },
        {
          h: 'Novedades y correcciones',
          items: [
            'Se leen las zonas de entrada abreviadas: «BUY 3630/25» es 3625–3630 y «SELL 3630-34» es 3630–3634. Antes, estas señales se rechazaban por demasiado amplias.',
            'Desmarcar un canal en la página de Telegram vuelve a funcionar. Un canal en pausa seguía marcado y parecía bloqueado; ahora solo se marcan los canales que se copian.',
            'Sitio web: una página de contacto para enviar una solicitud de ayuda y recibir un número de referencia, y un menú más sencillo.',
          ],
        },
      ],
      '1.0.7': [
        {
          h: 'Léelo después de actualizar',
          items: [
            'Los formatos integrados ahora leen un take profit dentro de la zona de entrada, así que cada canal que usa uno muestra Aún no se copia en Reglas de señales. Selecciónalo allí para ver sus últimas señales tal como Pipkite las lee y, si están bien, pulsa Empezar a copiar. Se conservan sus ajustes.',
          ],
        },
        {
          h: 'Correcciones',
          items: [
            'Las señales ya no se rechazan con «Market is closed» después de que el mercado reabre. Si MetaTrader se conectaba con el mercado cerrado (fin de semana, pausa diaria, festivo), Pipkite lo mantenía hasta que MetaTrader se reconectaba; ahora ve el mercado abierto en cuanto se mueven los precios.',
            'Se usa un take profit dentro de la zona de entrada: Pipkite compara los objetivos con el precio al que realmente compra, deja fuera los ya superados y usa el siguiente. Si ningún objetivo está más allá del precio, no se opera.',
          ],
        },
      ],
      '1.0.6': [
        {
          h: 'Léelo después de actualizar',
          items: [
            'Los formatos integrados ahora leen algunos mensajes de otra forma, así que cada canal que usa uno muestra Aún no se copia en Reglas de señales. Selecciónalo allí para ver sus últimas señales tal como Pipkite las lee y, si están bien, pulsa Empezar a copiar. Sus ajustes se conservan.',
          ],
        },
        {
          h: 'Stop-loss',
          items: [
            'Distancia máxima del stop por símbolo: si el stop de un mensaje está más lejos de la entrada, Pipkite usa el más cercano. Un stop publicado nunca se amplía. Para el oro se sugiere 20.00.',
            'Desactivado por defecto: operar señales sin stop-loss, con el stop a la distancia máxima del símbolo, solo cuando todo lo demás está claro.',
          ],
        },
        {
          h: 'Lectura de señales',
          items: [
            'Una operación necesita un setup real: un precio de entrada, un stop-loss y un take-profit. Un BUY NOW o SELL NOW sin precio pasa a Revisar y nunca se opera.',
            'Las señales de venta que terminan con una frase como «Money management is key to long term success» vuelven a leerse bien.',
          ],
        },
        {
          h: 'Canales',
          items: [
            'Configurar un canal es un clic: Pipkite muestra sus últimas señales tal como las lee, y Empezar a copiar usa ese formato. ¿No es correcto? abre la ventana de formatos. Detectar formato y las solicitudes de parser están en Mostrar herramientas avanzadas.',
            'Ajustes del canal en Reglas de señales: el símbolo del bróker de un canal, cómo entra (esperar el precio, al momento u órdenes pendientes) y su propio tamaño de posición o take-profit.',
            'Los nombres del bróker como XAUUSD.m, GOLD# o US30.cash en Límites por símbolo reciben ahora las señales que les corresponden, también de canales que publican varios símbolos.',
            'Un canal fijado a un símbolo nunca opera un mensaje de otro instrumento.',
            'Desmarcar un chat lo pausa y conserva sus ajustes.',
          ],
        },
        {
          h: 'MetaTrader y ajustes',
          items: [
            'Un símbolo añadido en Límites por símbolo recibe sus precios al momento, sin reconectar MetaTrader.',
            'Botones Cerrar posiciones de Pipkite y Cancelar órdenes pendientes de Pipkite, solo para lo que colocó Pipkite.',
            'El horario de trading puede cruzar la medianoche, por ejemplo de 22:00 a 06:00.',
            'Los ajustes muestran solo lo que se aplica a tus elecciones, y las páginas caben en una ventana pequeña sin desplazamiento lateral.',
          ],
        },
        {
          h: 'Revisión con IA',
          items: [
            'El veredicto ahora indica qué tan probable es que una señal funcione: la puntuación es la probabilidad estimada de que el precio alcance el TP1 antes del stop-loss, medida desde donde entra Pipkite. Buena desde el 60 %, Mala con el 40 % o menos. Un TP1 lejano paga más pero se alcanza primero con menos frecuencia, así que puede ser Mala.',
            'Sin los precios de MetaTrader, una señal es como mucho Incierta. Las órdenes buy stop y sell stop ya no se marcan como Malas mientras el precio sigue al otro lado del stop, antes de la ruptura.',
          ],
        },
        {
          h: 'Solución de problemas',
          items: [
            'Un registro detallado, desactivado por defecto: marca Guardar un registro detallado para resolver problemas en Ajustes y Pipkite escribe en un archivo de tu PC cada mensaje que recibe, lo que leyó, por qué operó o no, las órdenes y las respuestas de MetaTrader, para soporte cuando algo falle. Nunca se escriben contraseñas, códigos de acceso ni claves.',
          ],
        },
      ],
      '1.0.5': [
        {
          h: 'Reglas de ejecución',
          items: [
            'Los límites por símbolo están arriba de la página: elige un símbolo de la lista de tu bróker y fija su spread máximo, su desviación de entrada y sus lotes máximos.',
            'Límites sugeridos para el oro, la plata y los principales pares de divisas: pulsa Usar los límites sugeridos, revisa los números y guarda. No se opera nada hasta que guardes.',
          ],
        },
        {
          h: 'Panel y ayuda',
          items: [
            'El feed en directo solo muestra las señales aceptadas o en curso. Las rechazadas, ignoradas o retenidas están en el historial.',
            'Un breve recorrido en cada página, la primera vez que la abres, explica cada botón. En Ajustes está Volver a mostrar los recorridos.',
            'Las tarjetas del panel se explican al pasar el ratón por encima.',
          ],
        },
        {
          h: 'Revisión con IA',
          items: [
            'Una sola revisión por señal: si un canal edita o vuelve a publicar una señal sin cambiarla, Pipkite muestra la primera opinión en lugar de preguntar otra vez.',
          ],
        },
      ],
      '1.0.4': [
        {
          h: "Actualizaciones",
          items: [
            "Pipkite te avisa cuando sale una versión nueva: aparece una barra en la parte superior de la ventana. Lo comprueba en cada inicio y cada pocas horas.",
            "Actualizar ahora descarga la versión nueva, comprueba que está firmada por Pipkite, la instala y vuelve a abrir Pipkite. Se conservan tus ajustes y tu historial, y las operaciones abiertas no se tocan.",
            "Las copias portables tienen un botón Download que abre la página de la versión.",
            "Instala esta versión a mano una vez: la 1.0.3 y anteriores no pueden actualizarse solas. Las versiones siguientes se actualizan desde la app.",
          ],
        },
        {
          h: "Guía",
          items: [
            "La guía de la web explica cómo lee Pipkite una señal, paso a paso, con un ejemplo.",
          ],
        },
      ],
      '1.0.3': [
        {
          h: "Formatos de señales",
          items: [
            "Detectar formato: mira lo que cada formato lee en tu ejemplo y en los mensajes recientes del canal, y elige uno.",
            "Seis formatos incluidos: Universal (9 idiomas; oro, forex, índices, cripto), Emoji labels, Comma decimals, Thousands separators, Turkish & Indonesian y Strict labels only.",
            "Enseñar a Pipkite: marca el símbolo, la dirección, la entrada, el SL y los TP en un mensaje, pruébalo con los mensajes recientes y úsalo.",
            "Pedir un formato a la IA: la IA sugiere palabras que añadir y tú compruebas el resultado antes. Usa la IA de Pipkite o tu propia clave de OpenAI, DeepSeek o compatible.",
            "Se muestran los formatos que otros usuarios de Pipkite crearon para el mismo canal, y puedes compartir los tuyos. Se puede desactivar en Ajustes.",
            "Lee más diseños: EUR/USD y BTC/USDT, «Stop: 151.90» como stop-loss, apalancamiento como «LONG 20x», listas de TP separadas por / o comas.",
          ],
        },
        {
          h: "Seguridad",
          items: [
            "Un formato nuevo o cambiado no opera enseguida: sus señales aparecen en el historial hasta que pulsas Empezar a copiar.",
            "Las órdenes pendientes a un precio lejos del mercado (como 23.50 por 2350) se rechazan como mal leídas.",
            "Un aviso cuando Pipkite ya no lee las señales recientes de un canal: puede haber cambiado su formato.",
          ],
        },
        {
          h: "Guías",
          items: [
            "Una guía de uso más sencilla, con una lista de preparación, una tabla de problemas y un glosario de palabras de trading.",
          ],
        },
      ],
      '1.0.2': [
        {
          h: "Revisión con IA",
          items: [
            "La revisión con IA ahora lee el mercado: MetaTrader envía las últimas velas M1, M5, M15, H1 y H4 con cada señal.",
            "Comprueba la tendencia en H4, H1 y M15, dónde está el precio respecto a la entrada, el tamaño del SL frente a la volatilidad, el spread y los últimos máximos y mínimos de H1.",
            "Una señal cuyo precio ya pasó el TP1 o el SL se marca como Mala.",
            "Motivos más claros, el más importante primero.",
            "Solo se añaden precios: nunca datos de la cuenta, chats ni mensajes.",
          ],
        },
        {
          h: "MetaTrader 5",
          items: [
            "Tras actualizar, cierra MetaTrader y pulsa una vez «Iniciar MetaTrader» en Pipkite para instalar el nuevo EA. Hasta entonces la revisión solo lee la señal.",
          ],
        },
        {
          h: "Panel y parsers",
          items: [
            "«Primeros pasos» ocupa una sola línea y el panel se desplaza en pantallas pequeñas.",
            "El veredicto de la IA aparece junto a «Side» en el feed en directo.",
            "Un parser que pediste llega mientras Pipkite está abierto (se comprueba cada 30 minutos), sin reiniciar.",
          ],
        },
      ],
      '1.0.1': [
        {
          h: "MetaTrader 5",
          items: [
            "Encuentra MetaTrader 5 de cualquier bróker (HFM, IC Markets, …), incluidas las instalaciones portables y las que nunca se han abierto.",
            "¿MetaTrader no aparece? «Elegir carpeta…» elige su carpeta y comprueba que Pipkite puede usarla. Tras «Start», Pipkite confirma que MetaTrader se conectó de verdad.",
          ],
        },
        {
          h: "Configuración y parsers",
          items: [
            "Una vez enviada la solicitud de parser de un canal puedes terminar la configuración: el parser se instala solo cuando está listo.",
            "Nueva clave de firma de parsers: instala esta versión para recibir parsers nuevos. Los que ya tienes siguen funcionando.",
          ],
        },
        {
          h: "Licencias y aspecto",
          items: [
            "Las claves de licencia ahora empiezan por PK- y se envían a tu email.",
            "Email opcional cuando sale una nueva versión.",
            "Logo de Pipkite en los accesos directos del escritorio y del menú Inicio, y en el instalador.",
          ],
        },
      ],
      '1.0.0': [
        {
          h: 'Ejecución',
          items: [
            'Motor nativo en C++ que nunca pierde una señal en silencio, ni siquiera con mucha carga.',
            'Gestión de la entrada: esperar a la zona, entrar dentro de una tolerancia o solo órdenes pendientes. BUY al ask, SELL al bid.',
            'Tamaño por lotes fijos o % de riesgo siempre redondeado a la baja, límites de spread y desviación, objetivos divididos, horario y límites de cuenta.',
            'Registro duradero antes de cada orden; los resultados dudosos se reconcilian, nunca se reintentan a ciegas.',
            'Opción de entrada forzada para operaciones que rebasan por poco la zona de entrada.',
            'La copia está activa en cuanto se empareja una cuenta MT5; pausa / reanuda con un clic (barra superior o bandeja).',
          ],
        },
        {
          h: 'Velocidad',
          items: [
            `Una escritura en disco por orden en lugar de cuatro: el tiempo de Telegram a MT5 baja de ${num(L, BENCH.ownOverheadBeforeP50Ms, 1)} ms a ${num(L, 4.3, 1)} ms (mediana).`,
            'Las zonas de entrada reaccionan a cada cotización; el EA recoge las órdenes en cada tick además de con su temporizador de 10 ms.',
            'Mantiene Windows despierto mientras copia (opcional).',
          ],
        },
        {
          h: 'Parsers y fuentes',
          items: [
            'Copia de muchos canales y grupos, cada uno con su parser, política de entrada y ajustes de tamaño.',
            'Los parsers los crea el equipo de Pipkite: pide uno por canal desde la app y llega como actualización firmada que se carga sin reiniciar.',
            'Los parsers manejan emojis, Markdown, guiones raros, dígitos arábigo-índicos y en superíndice, y detectan comentarios y ediciones.',
          ],
        },
        {
          h: 'Revisión con IA',
          items: [
            'Opinión Buena / Incierta / Mala con motivos para cada señal, mostrada como consejo en el feed en directo.',
            'Primera versión: puede equivocarse y mejorará con el tiempo.',
            'Solo se envían los campos de la señal: nunca datos de la cuenta, chats ni el texto de los mensajes.',
          ],
        },
        {
          h: 'Panel, datos y seguridad',
          items: [
            'Feed en directo, tarjetas de cuenta y de beneficios del copiador, gráficos de equity y P/L, percentiles de latencia.',
            'Base de datos local con copias de seguridad verificadas y cifrado opcional con contraseña.',
            'Módulos y actualizaciones firmados (ECDSA P-256), secretos protegidos con DPAPI, sin registrar credenciales.',
            'Temas oscuro y claro cuidados, ayudas en cada botón, guía de usuario integrada.',
          ],
        },
      ],
    },
  },

  securityThanks: {
    h1: 'Agradecimientos de seguridad',
    lead:
      'Estas personas encontraron un problema de seguridad en Pipkite y nos lo comunicaron en privado. Gracias a ellas, todos los que lo usan están más seguros.',
    empty:
      'Nadie todavía. Encuentra un problema de seguridad real, infórmalo en privado y tu nombre puede ser el primero aquí.',
    howTitle: '¿Encontraste algo?',
    how: (policy: string, report: string) =>
      `<p>Lee la <a href="${policy}">política de seguridad</a>: indica qué puedes probar y las reglas. Después informa del problema en privado en <a href="${report}">GitHub</a>. Con tu permiso, añadimos tu nombre aquí cuando esté corregido.</p>`,
    fixedIn: (version: string) => `Encontrado en una auditoría de seguridad, corregido en Pipkite ${version}.`,
    showDetails: 'Ver lo que se encontró',
    findings: {
      'audit-2026-12': [
        'Un texto de un canal podía detener el motor.',
        'Una respuesta mal formada de la revisión de IA o del servidor de actualizaciones podía detener el motor.',
        'Un ajuste, por ejemplo de una copia de seguridad compartida, podía hacer que Pipkite abriera un programa distinto de MetaTrader 5.',
        'Las copias de seguridad completas contenían la clave de licencia.',
        'La clave de licencia podía seguir una redirección a otra dirección, y se aceptaban direcciones http simples y file.',
      ],
    },
  },
  privacy: {
    breadcrumb: 'Privacidad',
    h1: 'Privacidad',
    updated: 'Última actualización',
    shortTitle: 'En resumen',
    short:
      'Tus datos de trading, tu sesión de Telegram y tu acceso al bróker se quedan en tu PC. Abajo se explica qué reciben los servicios en línea, incluidos los datos que elijas compartir con soporte. No vendemos datos ni usamos analítica de terceros.',
    support: {
      title: 'Solicitudes de soporte',
      html: `<p>Cuando contactas con nuestro equipo desde el sitio, usamos tu correo electrónico y los datos que compartes para gestionar tu solicitud y responderte. Comparte solo lo necesario. Mantén en privado tus contraseñas, claves de licencia y datos de cuenta.</p>`,
    },
    sections: [
      {
        h: 'Lo que se queda en tu PC',
        html: `<ul>
<li>El historial de señales, las órdenes, los ajustes y los registros, en una base de datos local de tu perfil de Windows.</li>
<li>Tu API ID/hash y tu sesión de Telegram, cifrados con Windows DPAPI. Los códigos de acceso y las contraseñas de dos pasos se pasan a Telegram y nunca se guardan.</li>
<li>Tu acceso al bróker, que se queda en MetaTrader. Pipkite nunca lo pide.</li>
</ul>`,
      },
      {
        h: 'Claves de licencia',
        html: '<p>Cuando generas una clave gratis en esta web guardamos tu nombre, tu correo si lo das, un identificador de solicitud aleatorio, la clave y la fecha de emisión. Los usamos para identificar tu clave y, si diste un correo, para enviarte la clave al momento (desde support@pipkite.com mediante Microsoft 365) y ayudarte a recuperarla.</p>',
      },
      {
        h: 'Revisión con IA',
        html: '<p>Si la revisión con IA está activada, la app envía el símbolo, la dirección, el tipo de orden, la entrada, el stop-loss y los take-profits de la señal junto con tu clave de licencia. Se comprueba la clave, y la señal y su veredicto se guardan con tu clave para que la revisión con IA aprenda y mejore. Tu número de cuenta, saldo, acceso al bróker, chats y el texto de los mensajes nunca se envían.</p>',
      },
      {
        h: 'Solicitudes de parser',
        html: '<p>Cuando pulsas «Pedir un parser a medida», la app envía el identificador y el título del canal, tu nota opcional y hasta 15 mensajes recientes de ese canal, sin enlaces, @usuarios, teléfonos ni correos. Se guardan con tu clave de licencia para crear el parser y entregártelo.</p>',
      },
      {
        h: 'Formatos compartidos entre usuarios',
        html: '<p>Cuando Pipkite revisa un canal (lo marcas, lo seleccionas en Reglas de señales o abres Detectar formato), la aplicación envía el ID de ese canal con tu clave de licencia para encontrar los formatos que otros usuarios de Pipkite crearon para él. Puedes desactivarlo en Ajustes. Si marcas «Ofrecer este formato a otros usuarios de Pipkite de este canal», la aplicación envía el formato, el título del canal y hasta 10 mensajes de ejemplo sin enlaces, @usuarios, teléfonos ni correos. Los guardamos con una huella irreversible de tu clave de licencia (no la clave), para contar cuántos usuarios usan cada formato. Los demás usuarios ven el formato, el título del canal y los ejemplos, nunca quién los compartió.</p>',
      },
      {
        h: 'Ayuda de la IA con los formatos',
        html: '<p>Cuando pulsas «Pedir un formato a la IA», la aplicación envía hasta 15 mensajes recientes de ese canal, sin enlaces, @usuarios, teléfonos ni correos, y las palabras que su formato ya conoce. Con la IA de Pipkite pasan por nuestro servidor, que los envía a nuestro proveedor de IA (como OpenAI o DeepSeek) sin guardarlos; el proveedor los trata según sus propias condiciones. Si usas tu propia clave de IA, van directamente de tu PC al proveedor que elijas, y la clave se queda en tu PC, cifrada con Windows DPAPI. La IA solo propone palabras para un formato: nunca ve tu cuenta ni abre operaciones.</p>',
      },
      { h: 'Actualizaciones', html: '<p>La app envía tu clave de licencia al buscar y descargar actualizaciones, para que te lleguen los parsers correctos. Cada vez que se abre, y luego cada pocas horas, también pregunta a GitHub cuál es la última versión de Pipkite; GitHub ve tu dirección IP, como cualquier web. No se envía nada más, tampoco la clave de licencia.</p>' },
      {
        h: 'Esta web',
        html: '<p>La web cuenta las páginas vistas por página, idioma y día, y los clics de descarga por tipo de archivo. El contador de páginas usa tu dirección IP en memoria durante el día para evitar abusos. Se cuentan todos los clics de descarga. Si tu navegador indica Global Privacy Control o Do Not Track, se omiten las páginas vistas. El tema se guarda en el navegador. El proveedor de alojamiento puede conservar registros estándar del servidor.</p>',
      },
      {
        h: 'Pipkite VPS',
        html: '<p>Cuando pides un servidor guardamos tu email, tu pedido (plan, periodo, precio y estado del pago) y la dirección, el usuario y la contraseña de tu servidor, esta última cifrada. Los usamos para preparar tu servidor, mostrártelo en Mis servidores, enviarte sus emails (listo, recordatorios, renovación) y ayudarte. NOWPayments gestiona tu pago en su propia página, con su propia política de privacidad, y solo nos indica el importe y si se pagó. GoVPSFX, que opera los servidores, no recibe de nosotros ningún dato personal. Al iniciar sesión se guarda una cookie que mantiene la sesión hasta 30 días. Los enlaces de acceso y las sesiones solo se guardan como hashes de un solo sentido y caducan solos, y para evitar abusos guardamos por poco tiempo un hash con clave de tu dirección de red.</p>',
      },
      {
        h: 'Tus opciones',
        html: `<ul>
<li>La app se abre sin clave de licencia y lee las señales con sus formatos incluidos; la revisión con IA, los formatos compartidos, los parsers a medida y las actualizaciones necesitan una clave.</li>
<li>La revisión con IA se puede desactivar en Política de ejecución.</li>
<li>Puedes borrar el historial local cuando quieras en Ajustes.</li>
<li>La búsqueda y el uso compartido de formatos se desactivan en Ajustes, en Formatos de señales y ayuda de la IA.</li>
<li>Para consultar qué datos guardamos de tu licencia o de una solicitud de soporte, o pedir que se eliminen, {contact}</li>
</ul>`,
      },
    ],
    contactEmail: (email: string) => `escribe a <a href="mailto:${email}">${email}</a>.`,
    contactFallback: 'contáctanos desde la app.',
    englishPrevails: 'Esta página es una traducción; en caso de discrepancia, prevalece la versión en inglés.',
  },

  notFound: {
    code: '404',
    title: 'Esta señal no se pudo leer',
    lead: 'La página que buscas no existe o se ha movido.',
    home: 'Volver al inicio',
    guide: 'Leer la guía',
  },
};
