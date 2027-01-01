import type { Article, ArticleBlock } from '@/lib/articles';
import { COACH_ARTICLES } from '@/lib/coachSeo';
import { MORE_COACH_ARTICLES } from '@/lib/coachSeo2';
import { INTEGRATION_PAGES, INTEGRATIONS } from '@/lib/integrations';

// Spanish versions of every coach SEO page (Jan 2027), served under /es/. Structure (section, hub, tool,
// downloads, related pages) comes from the English page; only the words are here. Links written as
// [texto](@english-slug) point at the Spanish page for that English slug. Coach quotes are translated
// from the English originals in voc-scout voc.db, and each page with quotes says so at the end.
// CalBudge Pro, its demo and its emails are English, and the pages say so.

const EN = [...COACH_ARTICLES, ...MORE_COACH_ARTICLES, ...INTEGRATION_PAGES];
const SEC = { guides: 'guias', tools: 'herramientas', templates: 'plantillas', integrations: 'integraciones' } as const;

/** English slug → Spanish slug. */
export const ES_SLUG: Record<string, string> = {
  'coaching-crm': 'guia-crm-para-entrenadores',
  'client-data-for-coaches': 'datos-de-clientes-para-entrenadores',
  'coaching-payment-tracking': 'control-de-pagos-para-entrenadores',
  'client-retention-strategies-for-personal-trainers': 'retencion-de-clientes-entrenador-personal',
  'crm-for-personal-trainers': 'crm-para-entrenadores-personales',
  'how-to-track-client-progress-online-coaching': 'como-seguir-el-progreso-de-clientes-online',
  'client-check-in-form-questions': 'preguntas-revision-semanal-clientes',
  'how-to-chase-late-payments-personal-trainer': 'como-reclamar-pagos-atrasados-entrenador',
  'how-to-track-client-payments-personal-trainer': 'como-controlar-pagos-de-clientes-entrenador',
  'how-to-get-more-online-coaching-clients': 'como-conseguir-clientes-entrenamiento-online',
  'personal-trainer-client-policies': 'normas-para-clientes-entrenador-personal',
  'how-much-do-personal-trainers-make': 'cuanto-gana-un-entrenador-personal',
  'client-onboarding-process-online-coaching': 'proceso-de-alta-de-clientes-entrenamiento-online',
  'how-much-to-charge-for-online-coaching': 'cuanto-cobrar-por-entrenamiento-online',
  'best-apps-for-online-fitness-coaches': 'mejores-apps-para-entrenadores-online',
  'trainerize-alternatives': 'alternativas-a-trainerize',
  'truecoach-alternatives': 'alternativas-a-truecoach',
  'everfit-alternatives': 'alternativas-a-everfit',
  'trainerize-vs-truecoach': 'trainerize-o-truecoach',
  'personal-trainer-income-calculator': 'calculadora-de-ingresos-entrenador-personal',
  'fitness-ideal-client-profile-generator': 'generador-de-cliente-ideal-fitness',
  'client-email-generator': 'generador-de-mensajes-para-clientes',
  'client-retention-rate-calculator': 'calculadora-de-retencion-de-clientes',
  'personal-trainer-pricing-calculator': 'calculadora-de-precios-entrenador-personal',
  'personal-trainer-invoice-generator': 'generador-de-facturas-entrenador-personal',
  tools: 'herramientas',
  'personal-trainer-finance-tracker': 'plantilla-finanzas-entrenador-personal',
  'client-tracking-spreadsheet': 'plantilla-seguimiento-de-clientes',
  'personal-training-client-intake-form': 'formulario-inicial-de-clientes',
  'coaching-sales-and-payment-funnel-tracker': 'plantilla-embudo-de-ventas-y-pagos',
  'coaching-calendar-template': 'plantilla-calendario-semanal-entrenador',
  'personal-trainer-invoice-template': 'plantilla-de-factura-entrenador-personal',
  'personal-training-consultation-form': 'formulario-de-consulta-inicial',
  templates: 'plantillas',
  integrations: 'integraciones',
  ...Object.fromEntries(INTEGRATIONS.map(i => [i.slug, i.kind === 'move' ? `migrar-desde-${i.slug}` : i.kind === 'template' ? 'importar-desde-google-sheets-y-excel' : `conectar-${i.slug}`])),
};

function esPath(enSlug: string) {
  const a = EN.find(x => x.slug === enSlug);
  const slug = ES_SLUG[enSlug];
  if (!a || !slug) throw new Error(`coachSeoEs: no Spanish page for ${enSlug}`);
  const sec = a.section ?? 'guides';
  return sec === 'root' ? `/es/${slug}` : `/es/${SEC[sec]}/${slug}`;
}
/** A CTA path: English article paths become the Spanish page; /pro and /coaches stay (English only). */
function mapPath(p: string) {
  if (p.startsWith('/pro') || p === '/coaches') return p;
  const slug = p.split('/').pop()!;
  return ES_SLUG[slug] ? esPath(slug) : p;
}
const link = (s: string) => s.replace(/\]\(@([a-z0-9-]+)\)/g, (_, slug: string) => `](${esPath(slug)})`);
const linkBlock = (b: ArticleBlock): ArticleBlock =>
  'p' in b ? { p: link(b.p) } : 'tip' in b ? { tip: link(b.tip) } : 'list' in b ? { list: b.list.map(link) } : b;

type Tx = Pick<Article, 'linkLabel' | 'title' | 'description' | 'h1' | 'dek' | 'ogTitle' | 'ogSubtitle' | 'shortAnswer' | 'body'> & {
  faqs?: Article['faqs'];
  cta: string;
  downloads?: { label: string; note: string }[];
};

const QUOTES_NOTE: ArticleBlock = { p: 'Las citas de entrenadores están traducidas del inglés. Vienen de publicaciones públicas (sobre todo en Reddit) y no son reseñas de CalBudge.' };

function es(enSlug: string, t: Tx): Article {
  const en = EN.find(x => x.slug === enSlug);
  if (!en) throw new Error(`coachSeoEs: missing English page ${enSlug}`);
  const body = t.body.map(linkBlock);
  if (JSON.stringify(t.body).includes('«')) body.push(QUOTES_NOTE);
  return {
    ...en,
    slug: ES_SLUG[enSlug],
    lang: 'es',
    en: enSlug,
    linkLabel: t.linkLabel,
    title: t.title,
    description: t.description,
    h1: t.h1,
    dek: t.dek,
    ogTitle: t.ogTitle,
    ogSubtitle: t.ogSubtitle,
    shortAnswer: link(t.shortAnswer),
    body,
    faqs: (t.faqs ?? []).map(f => ({ q: f.q, a: link(f.a) })),
    related: en.related.filter(r => ES_SLUG[r]).map(r => ES_SLUG[r]),
    calculator: { path: mapPath(en.calculator.path), label: t.cta },
    downloads: en.downloads?.map((d, i) => ({ href: d.href.replace(/\.csv$/, '-es.csv'), label: t.downloads![i].label, note: t.downloads![i].note })),
  };
}

const DEMO = 'Ver la demo de CalBudge Pro (en inglés)';
const SOON = 'Llega pronto (en inglés por ahora).';

// ---------------------------------------------------------------- shared comparison pieces

const COST_ES = {
  columns: ['Clientes', 'CalBudge Pro (pronto)', 'Trainerize', 'TrueCoach', 'Everfit'],
  rows: [
    ['3', '0 € (plan gratis)', '25 $ (Pro, 5 clientes)', '29,98 $ (Starter, 5)', '0 $ (Starter, 5)'],
    ['10', '29 € (Solo, 30)', '50 $ (Pro, 15)', '69,98 $ (Standard, 20)', '29 $ (Pro, 10)'],
    ['25', '29 € (Solo, 30)', '79 $ (Pro, 30)', '164,98 $ (Pro, 50)', '75 $ (Pro, 35)'],
    ['40', '39 € (Solo + 10 × 1 €)', '135 $ (Pro, 50)', '164,98 $ (Pro, 50)', '95 $ (Pro, 50)'],
  ],
  caption: 'Facturación mensual, sin complementos. Trainerize, TrueCoach y Everfit en dólares según sus páginas de precios a finales de 2026; CalBudge Pro en euros con sus precios de lanzamiento. Revisado en enero de 2027. Los precios cambian: consulta la página de cada empresa.',
};
const EXPORT_ES = {
  columns: ['App', 'Lo que su exportación de clientes deja fuera'],
  rows: [
    ['Trainerize', 'No exporta en bloque registros de entrenos, medidas ni planes de comidas'],
    ['TrueCoach', 'La exportación deja fuera objetivos, notas privadas, fotos de progreso, nutrición y mensajes'],
    ['Everfit', 'No documenta una exportación de clientes en todas las cuentas; el soporte puede enviarte un CSV'],
  ],
  caption: 'Según las páginas de ayuda de cada app, revisadas en diciembre de 2026.',
};
const FEATURES_ES = {
  columns: ['', 'CalBudge Pro (pronto)', 'Trainerize', 'TrueCoach', 'Everfit'],
  rows: [
    ['Precio al crecer', '1 € por cliente extra, sin saltos de plan', 'Tramos por número de clientes', 'Saltos de plan a los 5, 20 y 50 clientes', 'Subidas por tramo de clientes'],
    ['Cobrar a clientes', 'Incluido, 0% de comisión de CalBudge', 'Pagos con Stripe: complemento de 10 $/mes', 'Sin comisiones extra publicadas', 'Complemento de pagos desde 9 $/mes'],
    ['Plan gratis', 'Hasta 3 clientes de pago', '1 cliente', 'No', 'Hasta 5 clientes'],
    ['Prueba gratis', '14 días, sin tarjeta', '30 días, sin tarjeta', '14 días, sin tarjeta', 'Prueba gratis, sin tarjeta'],
  ],
  caption: 'Datos de las páginas de precios revisados el 29 de diciembre de 2026. Donde un competidor va por delante, lo decimos.',
};
const COMPARE_FAQS = [
  { q: '¿CalBudge Pro ya está disponible?', a: 'Llega pronto: abre en febrero de 2027, en inglés. Los entrenadores fundadores que se apuntan a la lista ven la demo primero y mantienen su precio de lanzamiento de por vida.' },
  { q: '¿Puedo traer a mis clientes desde mi app actual?', a: 'Sí. La herramienta gratuita de migración de CalBudge Pro acepta la exportación de clientes de Trainerize, TrueCoach, Everfit, Kahunas, My PT Hub, PT Distinction o una hoja de cálculo, y envía a cada cliente un formulario para lo que la app anterior no pudo exportar.' },
];

function alternativas(app: 'Trainerize' | 'TrueCoach' | 'Everfit', enSlug: string, strengths: string, pricing: string, gap: string, voices: string): Article {
  return es(enSlug, {
    linkLabel: `Alternativas a ${app}`,
    title: `Alternativas a ${app} para entrenadores (2027): precio, funciones y fiabilidad | CalBudge`,
    description: `¿Buscas una alternativa a ${app}? ${app}, CalBudge Pro y otras apps de entrenamiento comparadas por precio al crecer, lo que hace bien cada una y lo que te puedes llevar si te vas.`,
    h1: `Alternativas a ${app}: precio, funciones y fiabilidad`,
    dek: `Dónde destaca ${app}, por qué algunos entrenadores buscan otra cosa y cuánto cuesta a medida que creces.`,
    ogTitle: `Alternativas a ${app}`,
    ogSubtitle: 'Precio, funciones y fiabilidad',
    shortAnswer: `${app} es una app de entrenamiento sólida y consolidada: ${strengths} Los entrenadores buscan alternativas sobre todo por los saltos de precio al añadir clientes y por pagar herramientas aparte para clientes potenciales y cobros. Everfit y Trainerize tienen planes de entrada gratis; CalBudge Pro (abre en febrero de 2027, en inglés) cobra 1 € por cliente extra en lugar de saltos de plan y se queda con el 0% de los pagos de tus clientes.`,
    body: [
      { h2: `Dónde destaca ${app}` },
      { p: `${strengths} Ya funciona hoy, con apps para tus clientes, mientras que CalBudge Pro llega pronto. Si te funciona y el precio te encaja, no hace falta cambiar.` },
      { h2: `Lo que dicen los entrenadores de ${app}` },
      { p: voices },
      { h2: 'El precio a medida que creces' },
      { p: pricing },
      { table: COST_ES },
      { h2: 'Qué hace cada una' },
      { table: FEATURES_ES },
      { h2: 'Fiabilidad: ¿puedes irte con tus datos?' },
      { p: 'La fiabilidad no es solo que la app no se caiga. Es que el historial de tus clientes sea tuyo. ' + gap },
      { table: EXPORT_ES },
      { p: 'Antes de comprometerte con cualquier app, exporta tu lista de clientes el primer día y guárdala. Es tu red de seguridad uses lo que uses.' },
      { h2: 'Cuál elegir' },
      { list: [
        `**Quédate en ${app}** si hace lo que necesitas y el siguiente plan no te duele.`,
        '**Everfit** si quieres un plan gratis de hasta 5 clientes y no te importa pagar complementos después.',
        '**TrueCoach** si quieres una app centrada en el entrenamiento y tu número de clientes cabe cómodo en un plan.',
        '**CalBudge Pro** si tu semana se va en seguimientos y en reclamar pagos, y quieres clientes potenciales, datos de clientes y pagos en un solo sitio. Abre en febrero (en inglés); apúntate para ver la demo primero.',
      ] },
    ],
    faqs: COMPARE_FAQS,
    cta: DEMO,
  });
}

// ---------------------------------------------------------------- pages

const PAGES_ES: Article[] = [
  // hubs
  es('coaching-crm', {
    linkLabel: 'CRM para entrenadores',
    title: 'CRM para entrenadores personales y online: guías y herramientas gratis | CalBudge',
    description: 'Guías, plantillas y herramientas gratis para gestionar clientes potenciales y clientes como entrenador personal u online: seguimientos, retención y a quién escribir hoy.',
    h1: 'Clientes potenciales y clientes: la guía de CRM para entrenadores',
    dek: 'Cómo mantener vivos a los clientes potenciales y evitar que tus clientes se vayan sin hacer ruido, con plantillas y herramientas gratis.',
    ogTitle: 'La guía de CRM para entrenadores',
    ogSubtitle: 'Clientes potenciales, seguimientos y retención',
    shortAnswer: 'Para un entrenador, un CRM es una lista de cada cliente potencial y cada cliente con lo que toca después: a quién hacer seguimiento, quién no ha mandado su revisión, a quién le toca renovar. Puedes empezar con una hoja de cálculo. Las guías de abajo explican cómo, y las herramientas gratis hacen la parte pesada.',
    body: [
      { p: 'Los clientes no se van de un día para otro. Los mensajes se acortan, se salta una revisión, y cuando te das cuenta ya se han ido. Un CRM, aunque sea sencillo, es lo que te permite verlo en la semana 3 y no en la 6.' },
      { p: 'Empieza por las guías, descarga una plantilla y usa las herramientas gratis. Cada página enlaza con la siguiente.' },
    ],
    cta: DEMO,
  }),
  es('client-data-for-coaches', {
    linkLabel: 'Datos de clientes para entrenadores',
    title: 'Datos de clientes para entrenadores: progreso, revisiones y wearables | CalBudge',
    description: 'Guías y plantillas para seguir el progreso de tus clientes como entrenador: formularios de revisión, hojas de progreso, datos de relojes y qué mirar cada semana.',
    h1: 'Datos de clientes: la guía de seguimiento para entrenadores',
    dek: 'Revisiones, progreso y datos del reloj en un solo sitio por cliente, y qué mirar cada semana.',
    ogTitle: 'La guía de datos de clientes',
    ogSubtitle: 'Revisiones, progreso y wearables',
    shortAnswer: 'Ten una ficha por cliente con sus revisiones, la tendencia de su peso, su entrenamiento y, si lleva reloj o anillo, sus datos. Revísala siempre el mismo día con las mismas preguntas. Las guías de abajo explican qué seguir, y las plantillas te dan la hoja y el formulario de revisión.',
    body: [
      { p: 'Un entrenador describía su semana como «intentar recordar lo que hicieron 8 personas distintas el martes pasado». La solución no es tener más datos. Son los mismos datos, en el mismo sitio, cada semana.' },
    ],
    cta: DEMO,
  }),
  es('coaching-payment-tracking', {
    linkLabel: 'Control de pagos para entrenadores',
    title: 'Control de pagos para entrenadores personales: guías, plantillas y herramientas | CalBudge',
    description: 'Cómo controlan los entrenadores personales y online los pagos de sus clientes, cómo reclamar los atrasados con educación y cuánto ganan de verdad, con plantillas gratis y una calculadora de ingresos.',
    h1: 'Pagos: la guía de dinero para entrenadores',
    dek: 'Quién ha pagado, quién va tarde y cuánto ganas de verdad, sin un maratón de hojas de cálculo a final de mes.',
    ogTitle: 'La guía de pagos para entrenadores',
    ogSubtitle: 'Control, reclamaciones e ingresos',
    shortAnswer: 'Apunta a cada cliente con su precio, su fecha de cobro y si ha pagado, revísalo el mismo día cada semana y manda un recordatorio breve y educado el día que un pago se retrasa. Las guías de abajo tienen los mensajes, las plantillas el registro y la calculadora de ingresos te dice cuánto vale de verdad tu lista de clientes.',
    body: [
      { p: 'Un entrenador escribió en internet: «Me siento agotado de perseguir pagos, recordatorios y cancelaciones». La mayor parte de ese desgaste viene de no saber quién debe qué. Arregla la lista primero y reclamar se vuelve rápido.' },
    ],
    cta: 'Abrir la calculadora de ingresos',
  }),

  // guides
  es('client-retention-strategies-for-personal-trainers', {
    linkLabel: 'Retención de clientes para entrenadores',
    title: 'Estrategias de retención de clientes para entrenadores personales: detéctalo antes de que se alejen | CalBudge',
    description: 'Los clientes rara vez se despiden en voz alta: se van apagando. Siete estrategias de retención para entrenadores personales y online, con las señales a vigilar y qué enviar.',
    h1: 'Retención de clientes para entrenadores personales: detéctalo antes de que se alejen',
    dek: 'Los clientes rara vez se despiden en voz alta. Las revisiones se acortan y luego desaparecen. Así lo ves en la semana 3, no en la 6.',
    ogTitle: 'Que no se te apaguen los clientes',
    ogSubtitle: 'Estrategias de retención para entrenadores',
    shortAnswer: 'La mayoría de clientes no se dan de baja: se van apagando. Revisiones más cortas, una semana perdida, respuestas más lentas. Retener es notar ese alejamiento pronto y escribirles personalmente antes de que decidan irse. Vigila cada semana la longitud de las revisiones, la adherencia y el tiempo de respuesta, y escribe a quien falle en dos de las tres.',
    body: [
      { h2: 'Por qué se van los clientes (casi nunca es el programa)' },
      { p: 'Los entrenadores suelen culpar al precio o a los resultados. Pero lo que cuentan en sus propias publicaciones es más silencioso. Semana 1, todas las revisiones a tiempo. Semana 3, más cortas. Semana 5, nada. Un entrenador escribió en internet: «entrené a una clienta durante 6 semanas antes de darme cuenta de que la estaba perdiendo entre sesión y sesión».' },
      { p: 'Otro, después de «unos cuantos cientos de clientes», lo explicaba así: «el trabajo de verdad pasa en los huecos entre medias, ese martes cualquiera tres semanas después en el que no pasa nada malo pero tampoco nada tira hacia delante, y si nadie aparece en ese momento el hábito no sobrevive». Su conclusión: «**la motivación es un pésimo predictor de la retención**».' },
      { p: 'Cuando un cliente te dice que se va, lo decidió hace semanas. **La retención ocurre en las semanas anteriores al email de baja**, no después.' },
      { h2: 'Las tres señales tempranas' },
      { list: [
        '**Revisiones cada vez más cortas.** Tres líneas donde antes había diez.',
        '**La adherencia baja.** Menos entrenos, comidas o pasos registrados de lo habitual.',
        '**Respuestas más lentas.** Un día se convierte en tres.',
      ] },
      { p: 'Una señal es una mala semana. **Dos señales a la vez es un cliente en riesgo.** Es el momento de escribirle tú, hoy.' },
      { h2: 'Siete estrategias de retención que funcionan' },
      { list: [
        '**Revisa a todos el mismo día.** Mismo día, mismas tres señales. Con un registro sencillo son minutos ([plantilla gratis](@client-tracking-spreadsheet)).',
        '**Manda una nota personal, no un recordatorio.** «He visto que la semana pasada fue complicada. ¿Qué se interpuso?» funciona mejor que «¡No olvides tu revisión!».',
        '**Añade un contacto a mitad de semana.** Un entrenador escribió: «Lo que funcionó mejor fue una revisión sencilla por mensaje, yo mandando una sola línea a mitad de semana». Cubre el hueco entre revisiones, que es donde los clientes se alejan.',
        '**Reduce lo que pides.** Si le cuesta, deja el plan en un solo hábito durante una semana. Una victoria pequeña reactiva el impulso.',
        '**Enséñale el progreso que no ve.** Tendencias de 6 a 8 semanas, no el número de la báscula de esta semana.',
        '**Prepara pronto la conversación de renovación.** Habla del siguiente bloque dos semanas antes de que acabe el actual.',
        '**Pregunta a los que se van por qué.** Una pregunta corta. Tras tres o cuatro respuestas aparecen patrones.',
      ] },
      { tip: '¿No sabes qué escribir? El [generador de mensajes gratis](@client-email-generator) tiene un mensaje para el cliente que se ha alejado que puedes editar y enviar.' },
      { h2: 'Llevar el control sin más papeleo' },
      { p: 'Una hoja de cálculo funciona hasta cierto punto. A partir de 15 o 20 clientes, la revisión semanal es lo primero que se salta, justo cuando más falta hace. Como reconocía un entrenador: «se me pasaban las revisiones cuando estaba cansado u ocupado». Para eso estamos construyendo CalBudge Pro: **una lista de quién se ha alejado, a quién le baja la adherencia y quién se ha estancado**, para que le escribas en la semana 3. ' + SOON + ' Tienes la demo abajo.' },
    ],
    faqs: [
      { q: '¿Cuál es una buena tasa de retención para un entrenador personal?', a: 'No hay una cifra fiable para todo el sector, y cambia según la oferta (un programa de 12 semanas termina por diseño). Mide la tuya: de los clientes activos al empezar el mes, cuántos siguen al final. Y trabaja para que suba. La [calculadora de retención](@client-retention-rate-calculator) lo hace por ti.' },
      { q: '¿Cada cuánto debo revisar a mis clientes?', a: 'En entrenamiento online lo habitual es semanal: una revisión estructurada y respuestas rápidas entre medias. Lo que más importa es revisar a todos el mismo día, para que nadie se escape.' },
    ],
    cta: DEMO,
  }),
  es('crm-for-personal-trainers', {
    linkLabel: 'CRM para entrenadores personales',
    title: 'CRM para entrenadores personales: qué debe hacer de verdad (y cómo empezar gratis) | CalBudge',
    description: 'Lo que necesita un CRM para entrenadores personales y online: clientes potenciales, seguimientos, estado de cada cliente y pagos. Cómo llevarlo en una hoja de cálculo y cuándo dar el salto.',
    h1: 'CRM para entrenadores personales: qué debe hacer de verdad',
    dek: 'No necesitas un software de ventas pensado para concesionarios. Necesitas una lista que te diga a quién escribir hoy.',
    ogTitle: 'CRM para entrenadores personales',
    ogSubtitle: 'Qué debe hacer y cómo empezar gratis',
    shortAnswer: 'El CRM de un entrenador necesita cuatro cosas: cada cliente potencial con su siguiente paso y una fecha, cada cliente con su estado (activo, en riesgo, renovando), su estado de pago y una lista diaria de a quién contactar. Empieza con una hoja de cálculo. Cámbiate a un software cuando la revisión semanal empiece a fallar, normalmente entre 15 y 20 clientes.',
    body: [
      { h2: 'Por qué los CRM genéricos no encajan con un entrenador' },
      { p: 'La mayoría de CRM están hechos para equipos comerciales: oportunidades, embudos, objetivos de venta. La «venta» de un entrenador no termina cuando el cliente firma. Empieza ahí. Necesitas saber quién paga, quién manda sus revisiones y quién se está alejando, no solo quién ha firmado.' },
      { p: 'Como escribió un entrenador en internet: «Estoy tocando techo al 100% con el papeleo y los seguimientos». Otro describía el montaje habitual: «Soy un entrenador online que por fin ha superado su combinación caótica de Google Sheets, WhatsApp, PDFs y apps sueltas». Un CRM sirve para sustituir esa combinación, no para añadir otra app que actualizar.' },
      { p: 'Un aviso justo de alguien que lo ha visto salir mal: «los CRM para entrenadores son un impuesto para los entrenadores que todavía no saben lo que necesitan». Así que **decide qué te tiene que decir el CRM antes de elegir uno.** Es la lista de abajo.' },
      { h2: 'Las cuatro cosas que debe hacer' },
      { list: [
        '**Clientes potenciales con siguiente paso.** Nombre, de dónde vienen, qué le dijiste por última vez y la fecha del próximo seguimiento.',
        '**Estado del cliente.** Activo, en riesgo, renovando o en pausa, actualizado cada semana.',
        '**Pagos junto a la persona.** Pagado, pendiente o atrasado, ahí mismo, no en otra app.',
        '**La lista de hoy.** A quién escribir hoy y por qué. Si no te lo dice, es solo una agenda de contactos.',
      ] },
      { h2: 'Empieza con una hoja de cálculo' },
      { p: 'Una pestaña para clientes potenciales y otra para clientes, una fila cada uno. Columnas: nombre, etapa, último contacto, siguiente paso, próxima fecha y estado del pago. Ordena por «próxima fecha» cada mañana. La [hoja de seguimiento de clientes](@client-tracking-spreadsheet) y el [embudo de ventas y pagos](@coaching-sales-and-payment-funnel-tracker) están listos para copiar.' },
      { h2: 'Cuándo dejar la hoja de cálculo' },
      { list: [
        'Se te pasa un seguimiento que querías hacer.',
        'Te enteras de que un cliente estaba descontento solo cuando se da de baja.',
        'Dedicas más de una hora a la semana a actualizar la hoja.',
      ] },
      { p: 'Apps como Trainerize, TrueCoach y Everfit gestionan bien los programas y las revisiones; el seguimiento de clientes potenciales y los pagos suelen ir en herramientas aparte o como complementos ([comparadas aquí](@best-apps-for-online-fitness-coaches)). **CalBudge Pro pone clientes potenciales, clientes, revisiones y pagos en una sola lista**, y redacta los seguimientos para que tú los apruebes. ' + SOON + ' Los entrenadores fundadores ven la demo primero.' },
    ],
    faqs: [
      { q: '¿Un entrenador personal necesita un CRM?', a: 'En cuanto tienes más de un puñado de clientes potenciales y clientes, sí, aunque sea una hoja de cálculo. El precio de no tenerlo son seguimientos olvidados y clientes de los que te enteras tarde.' },
      { q: '¿Sirve un CRM gratis como HubSpot para un entrenador?', a: 'Puede guardar contactos y oportunidades, pero no sabe nada de revisiones, adherencia ni pagos de clientes, así que acabas llevándolos en otro sitio. A muchos entrenadores una hoja sencilla se les ajusta mejor.' },
    ],
    cta: DEMO,
  }),
  es('how-to-track-client-progress-online-coaching', {
    linkLabel: 'Cómo seguir el progreso de tus clientes',
    title: 'Cómo seguir el progreso de tus clientes como entrenador online (qué medir cada semana) | CalBudge',
    description: 'La mejor forma de seguir el progreso de los clientes en entrenamiento online: qué medir cada semana, cómo leer tendencias en lugar de pesajes sueltos y una plantilla gratis.',
    h1: 'Cómo seguir el progreso de tus clientes como entrenador online',
    dek: 'Qué medir cada semana, cómo leerlo y cómo dejar de reconstruirlo a partir de cinco apps.',
    ogTitle: 'Cómo seguir el progreso de tus clientes',
    ogSubtitle: 'Qué medir cada semana y cómo leerlo',
    shortAnswer: 'Sigue cada semana un conjunto pequeño y fijo: peso medio (no un pesaje suelto), adherencia al plan, rendimiento en unos pocos ejercicios clave y cómo se siente el cliente (energía, sueño, hambre). Mira tendencias de 4 semanas, no semanas sueltas, y revisa a todos el mismo día.',
    body: [
      { h2: 'Mide menos, pero igual cada semana' },
      { p: 'El problema habitual no es tener pocos datos. Es tenerlos en demasiados sitios. Un entrenador que buscaba un sistema mejor escribía que «no quiero estar juntando todo a partir de WhatsApp y hojas de cálculo». Elige una lista corta y mantenla igual para todos.' },
      { p: 'Con más clientes es peor. Un entrenador con clientes que usan reloj escribió: «Con más de 30 clientes no puedo mirar a mano los datos de frecuencia cardiaca de cada uno durante la semana». Lo que quería era algo que pudiera «**revisar en 5 minutos por cliente y semana**». Úsalo como objetivo: si tu revisión dura más, estás midiendo demasiado o en demasiados sitios.' },
      { h2: 'El conjunto semanal' },
      { table: {
        columns: ['Qué', 'Cómo', 'Por qué'],
        rows: [
          ['Peso', 'Pesajes diarios, usa la media de 7 días', 'Un pesaje suelto varía 1 o 2 kg por agua y comida'],
          ['Adherencia', 'Días siguiendo el plan de 7 (entreno, nutrición, pasos)', 'Explica la mayoría de estancamientos antes de cambiar el plan'],
          ['Rendimiento', '2 o 3 ejercicios o sesiones clave', 'Muestra progreso cuando la báscula no lo hace'],
          ['Cómo se siente', 'Energía, sueño, hambre y estrés, de 1 a 5', 'Aviso temprano de agotamiento o de un plan demasiado duro'],
          ['Medidas o fotos', 'Cada 2 a 4 semanas', 'Cambios que la báscula esconde'],
        ],
      } },
      { h2: 'Lee tendencias, no semanas' },
      { p: 'Compara las medias de esta semana con las de hace cuatro. Un estancamiento son **tres semanas sin cambios en la media** con buena adherencia. Lo que sea más corto es ruido, y cambiar el plan por ruido es como los clientes pierden la confianza.' },
      { p: 'Después, enséñale la tendencia al cliente. Un entrenador lo dijo bien: «“Confía en el proceso” convence mucho menos que enseñarle a alguien que su sentadilla ha subido 20 kg». **Manda un número de progreso al mes** (un levantamiento, el contorno de cintura, la media de peso de 4 semanas), aunque la báscula no se mueva.' },
      { p: 'Si el cliente lleva reloj o anillo, los pasos, el sueño y la frecuencia cardiaca en reposo dan contexto: una mala semana de sueño suele explicar una mala semana de todo lo demás.' },
      { tip: 'Usa la [hoja de seguimiento de clientes gratis](@client-tracking-spreadsheet) para el conjunto semanal y las [preguntas de la revisión semanal](@client-check-in-form-questions) para recogerlo.' },
      { h2: 'Cuando una hoja no basta' },
      { p: 'Con muchos clientes, registrar es fácil; **lo que falla es revisar**. CalBudge Pro pondrá las revisiones, la tendencia de peso, el entrenamiento y los datos del reloj de cada cliente en una página, con los que te necesitan arriba. ' + SOON + ' La demo de abajo enseña cómo funcionará.' },
    ],
    faqs: [
      { q: '¿Cada cuánto deben pesarse los clientes online?', a: 'Los pesajes diarios promediados por semana dan la tendencia más fiable. Si pesarse a diario le genera estrés, dos o tres veces por semana a la misma hora también sirve.' },
      { q: '¿Cuál es la mejor app para seguir el progreso de los clientes?', a: 'Cualquier herramienta que guarde las mismas medidas semanales en un sitio por cliente sirve. Empieza con una hoja de cálculo; las apps de entrenamiento ayudan cuando tienes más clientes que revisar cada semana.' },
    ],
    cta: DEMO,
  }),
  es('client-check-in-form-questions', {
    linkLabel: 'Preguntas para la revisión semanal',
    title: 'Formulario de revisión semanal para entrenadores: 12 preguntas para cada semana | CalBudge',
    description: 'Un formulario de revisión semanal para entrenadores personales y online: las 12 preguntas que merecen la pena, cómo hacer que dure menos de 3 minutos y una plantilla gratis.',
    h1: 'El formulario de revisión semanal: 12 preguntas que merecen la pena',
    dek: 'Lo bastante corto para que lo rellenen, lo bastante concreto para que puedas actuar.',
    ogTitle: 'El formulario de revisión semanal',
    ogSubtitle: '12 preguntas para entrenadores',
    shortAnswer: 'Una buena revisión semanal le lleva al cliente menos de 3 minutos: peso medio, días siguiendo el plan, un logro del entrenamiento, energía, sueño, hambre y estrés de 1 a 5, la mayor victoria, el mayor obstáculo y una pregunta para ti. Las mismas preguntas cada semana, para poder comparar.',
    body: [
      { h2: 'Por qué los formularios cortos dan mejores respuestas' },
      { p: 'Un entrenador resumió por qué importa este formulario: «La revisión es donde vive la retención». **Un formulario largo se salta**, y una revisión saltada es una de las primeras señales de que un cliente se está alejando. Pregunta solo lo que vayas a usar, y mantenlo igual cada semana para poder comparar.' },
      { p: 'Los entrenadores que piden un software mejor describen la misma necesidad: «una función de revisión de verdad que actualice las métricas y las fotos». Uses lo que uses, asegúrate de que las respuestas acaban junto a los números del cliente, no en otra bandeja de entrada.' },
      { h2: 'Las 12 preguntas' },
      { list: [
        'Peso medio de esta semana (o el de hoy, si no se pesa a diario).',
        '¿Cuántos días has seguido tu plan de nutrición? (0 a 7)',
        '¿Cuántas de las sesiones previstas has hecho?',
        'Pasos diarios de media (del móvil o el reloj).',
        'Energía esta semana, de 1 a 5.',
        'Calidad del sueño, de 1 a 5.',
        'Hambre, de 1 a 5.',
        'Estrés, de 1 a 5.',
        '¿Qué es lo mejor que te ha pasado esta semana con el entreno o la comida?',
        '¿Qué se ha interpuesto?',
        '¿Te duele o te molesta algo?',
        '¿Una pregunta para mí?',
      ] },
      { h2: 'Cómo responder' },
      { p: 'Responde primero a la victoria, luego al obstáculo, y después un cambio para la semana siguiente. Un cambio, no cinco. Y fíjate en el propio formulario: **respuestas cada vez más cortas son una señal**, aunque los números parezcan bien.' },
      { tip: 'El [formulario inicial de clientes gratis](@personal-training-client-intake-form) cubre la primera conversación; este formulario cubre cada semana después.' },
      { p: 'En CalBudge Pro, los formularios de revisión saldrán de forma programada y las respuestas se guardarán solas en la ficha del cliente, junto a sus datos. ' + SOON },
    ],
    cta: 'Descargar el formulario inicial gratis',
  }),
  es('how-to-chase-late-payments-personal-trainer', {
    linkLabel: 'Cómo reclamar pagos atrasados',
    title: 'Cómo reclamar pagos atrasados como entrenador personal (sin parecer borde) | CalBudge',
    description: 'Cómo pueden reclamar los entrenadores personales y online los pagos atrasados con educación: cuándo escribir, qué decir el día 1, 3 y 7, y cómo evitar que vuelva a pasar.',
    h1: 'Cómo reclamar pagos atrasados sin parecer borde',
    dek: 'Todo entrenador ha escrito alguna vez «Hola, solo quería comentarte lo del pago». Esto es lo que conviene enviar, y cuándo.',
    ogTitle: 'Reclama pagos con educación',
    ogSubtitle: 'Qué enviar el día 1, 3 y 7',
    shortAnswer: 'Manda un recordatorio breve y amable el día que el pago se retrasa, uno más claro el día 3 con el importe y un enlace de pago, y uno directo el día 7 que mencione pausar las sesiones. Habla del pago, no de la persona. La mayoría de pagos atrasados son olvidos, no negativas.',
    body: [
      { h2: 'Por qué resulta incómodo' },
      { p: 'Entrenas a estas personas. Sabes cómo se llaman sus hijos. Pedir dinero parece que rompe la relación. Un entrenador preguntaba en internet: «¿Cómo le recordáis a vuestros clientes la política de cancelación sin parecer bordes y sin que parezca que solo os importa el dinero?». Otro contaba la otra cara: «Haciendo de cobrador de mi propio negocio porque la gente “se olvidó” de la factura por tercera vez».' },
      { p: 'La solución es una rutina. **Cuando todos los pagos atrasados reciben los mismos mensajes los mismos días, no es personal**: es cómo funciona tu negocio.' },
      { h2: 'Qué enviar' },
      { table: {
        columns: ['Cuándo', 'Tono', 'Ejemplo'],
        rows: [
          ['Día 1', 'Amable', '«Hola, Sam: una cosa rápida, no me ha llegado el pago de este mes. Te dejo el enlace por si se te pasó: [enlace]. ¡Gracias!»'],
          ['Día 3', 'Claro', '«Hola, Sam: te recuerdo que los 120 € de enero siguen pendientes. Puedes pagar aquí: [enlace]. Si ha cambiado algo, dímelo.»'],
          ['Día 7', 'Directo', '«Hola, Sam: los 120 € de enero llevan una semana de retraso. Tendré que pausar nuestras sesiones a partir del lunes hasta que esté al día. Si pasa algo, lo hablamos.»'],
        ],
      } },
      { tip: 'El [generador de mensajes gratis](@client-email-generator) escribe los tres con el nombre del cliente, el importe y la fecha.' },
      { h2: 'Evita que pase' },
      { list: [
        '**Cobra antes del periodo, no después.** Mensualmente y por adelantado.',
        '**Usa pagos automáticos** (tarjeta guardada o domiciliación) siempre que puedas.',
        '**Pon las condiciones por escrito** al dar de alta al cliente: fecha de pago, margen y qué pasa si se retrasa ([ejemplos de normas](@personal-trainer-client-policies)).',
        '**Revisa los pagos un día fijo a la semana**, para que el día 1 sea de verdad el día 1.',
      ] },
      { p: 'Un entrenador contaba en internet cómo lo tiene montado: «Tengo normas muy claras: un compromiso mínimo de 4 meses, pago automático configurado al dar de alta al cliente y un contrato que dice explícitamente que desaparecer no está permitido». **El pago automático desde el alta** es lo que elimina casi todas las reclamaciones.' },
      { p: 'CalBudge Pro registrará cada pago junto al cliente y redactará estos recordatorios para que tú los apruebes, con un 0% de comisión de CalBudge sobre lo que te pagan tus clientes (las comisiones de tarjeta siguen aplicando). ' + SOON + ' Tienes la demo abajo.' },
    ],
    faqs: [
      { q: '¿Debo cobrar un recargo por retraso como entrenador personal?', a: 'Puedes, si está en tus condiciones por escrito desde el principio. A muchos entrenadores les funciona mejor pausar las sesiones tras unos días que cobrar un recargo, porque pone el foco en volver a estar al día.' },
    ],
    cta: 'Escribir el recordatorio por mí',
  }),
  es('how-to-track-client-payments-personal-trainer', {
    linkLabel: 'Cómo controlar los pagos de clientes',
    title: 'Cómo controlar los pagos de tus clientes como entrenador personal (plantilla gratis) | CalBudge',
    description: 'Un sistema sencillo para que los entrenadores personales controlen pagos, facturas e ingresos de sus clientes: qué apuntar, una rutina semanal y una plantilla de finanzas gratis.',
    h1: 'Cómo controlar los pagos de tus clientes como entrenador personal',
    dek: 'Una lista, una revisión semanal, y siempre sabes quién debe qué.',
    ogTitle: 'Cómo controlar los pagos de clientes',
    ogSubtitle: 'Un sistema sencillo y una plantilla gratis',
    shortAnswer: 'Apunta el precio, el día de cobro y el método de pago de cada cliente, y registra cada pago con la fecha en que llegó. Revisa la lista un día fijo a la semana, reclama lo atrasado ese mismo día y suma el mes para tus ingresos e impuestos. Para empezar, basta una hoja de cálculo.',
    body: [
      { h2: 'El problema de llevar las cuentas a final de mes' },
      { p: 'Un entrenador escribió en internet: «Facturo a mano a mis clientes después de pasar a mano todas mis sesiones del calendario a una hoja de cálculo a final de mes». A final de mes, los pagos atrasados ya tienen semanas.' },
      { h2: 'Qué apuntar' },
      { list: [
        '**Por cliente:** precio, día de cobro, método de pago y fecha de inicio.',
        '**Por pago:** fecha de vencimiento, fecha de pago, importe y la comisión que se quede el proveedor de pagos.',
        '**Por mes:** total cobrado, total pendiente, comisiones y gastos de software.',
      ] },
      { h2: 'La rutina semanal' },
      { list: ['Abre el registro el mismo día cada semana.', 'Marca lo que ha entrado.', 'Manda el recordatorio del día 1 a lo que vaya tarde ([los mensajes aquí](@how-to-chase-late-payments-personal-trainer)).', 'Echa un vistazo al total del mes.'] },
      { tip: 'La [plantilla de finanzas para entrenadores gratis](@personal-trainer-finance-tracker) trae las columnas y los totales mensuales. Para ver cuánto vale tu lista de clientes en un año, prueba la [calculadora de ingresos](@personal-trainer-income-calculator).' },
      { h2: 'Ojo con las comisiones' },
      { p: 'Algunas plataformas de entrenamiento se quedan un porcentaje de los pagos de tus clientes o cobran un complemento de pagos. Sobre 3.000 € al mes en pagos de clientes, una comisión del 5% son 150 € al mes, 1.800 € al año. Las comisiones de tarjeta también suman: un entrenador publicó en internet las cifras de su año, entre ellas «Comisiones por pagos con tarjeta: 7.071,48 $ (3,9%)». **Apunta la comisión de cada pago**, o tus ingresos parecerán más de lo que son. CalBudge Pro se quedará con el 0% de los pagos de tus clientes (las comisiones de tarjeta siguen aplicando). ' + SOON },
      { h2: 'Que la cuenta de cobros sea tuya' },
      { p: 'Si tu app de entrenamiento también gestiona tus cobros, mira qué pasa cuando te vas. Un entrenador escribió: «Si cancelo la suscripción de TrueCoach sé que el Stripe asociado también se cancelará, y tendré que buscar otro procesador de pagos para ese cliente». **Cobra desde una cuenta que sea tuya** (tu propio Stripe o PayPal), y tu historial de pagos seguirá siendo tuyo a la hora de hacer la declaración.' },
    ],
    cta: 'Descargar la plantilla de finanzas gratis',
  }),
  es('how-to-get-more-online-coaching-clients', {
    linkLabel: 'Cómo conseguir más clientes online',
    title: 'Cómo conseguir más clientes de entrenamiento online (sin pagar anuncios) | CalBudge',
    description: 'Cómo consiguen más clientes los entrenadores online: recomendaciones, un nicho claro, seguimientos rápidos y una lista sencilla de clientes potenciales. Lo que funciona según los entrenadores y lo que hace perder el tiempo.',
    h1: 'Cómo conseguir más clientes de entrenamiento online',
    dek: 'La mayoría de entrenadores no necesitan más clientes potenciales. Necesitan dejar de perder los que ya tienen.',
    ogTitle: 'Consigue más clientes online',
    ogSubtitle: 'Recomendaciones, nicho y seguimientos',
    shortAnswer: 'Pide una recomendación a cada cliente contento en un momento planificado, elige un tipo de cliente y háblale directamente, responde a cada consulta en menos de un día y haz seguimiento a los clientes potenciales en fechas fijas hasta que te digan sí o no. Ten a todos en una sola lista para que no se olvide a nadie. Los anuncios solo ayudan cuando esto ya funciona.',
    body: [
      { h2: 'Por qué parece más difícil que antes' },
      { p: 'Un entrenador escribió en internet: «Facebook me traía clientes potenciales con facilidad. Ahora es como gritar al vacío». Otro: «Antes conseguía bastante tracción en redes, pero he notado un bajón estos últimos años porque no puedo pagar anuncios en Meta». Si publicar en redes no te llena la agenda, no lo estás haciendo mal. **Publicar es solo uno de cuatro canales**, y para la mayoría de entrenadores no es el mejor.' },
      { h2: 'Primero, las recomendaciones' },
      { p: 'Los entrenadores a los que nunca les faltan clientes dicen lo mismo. Uno escribió: «Todos mis clientes han llegado por recomendación y no me anuncio activamente». Otro: «El boca a boca positivo es el mejor marketing».' },
      { list: [
        '**Pídelo en un momento planificado**, no al azar: cuando un cliente alcanza un hito, o en la semana 8, cuando los resultados se ven.',
        '**Sé concreto:** «¿Conoces a alguien que lleve tiempo intentando bajar de peso con un trabajo muy absorbente?» funciona mejor que «¿Conoces a alguien que quiera entrenar?».',
        '**Agradécelo de verdad:** una semana gratis, un descuento en su siguiente bloque o una nota escrita a mano.',
      ] },
      { h2: 'Habla a un solo tipo de persona' },
      { p: 'Un entrenador daba este consejo: «tienes que tener motivos reales para que alguien te contrate, más allá de hacer unos cuantos reels diciendo que puedes hacer que se vean mejor desnudos». El motivo real suele ser **a quién ayudas**: madres y padres ocupados, mujeres de más de 40, corredores con problemas de rodilla. El [generador de cliente ideal gratis](@fitness-ideal-client-profile-generator) convierte seis respuestas en un perfil, dónde encontrar a esas personas y las palabras que usan.' },
      { h2: 'Pierde menos clientes potenciales' },
      { p: 'Los que nunca reservan suelen ser los que nadie siguió. Un entrenador escribió: «La gente dice que no se lo puede permitir, que quiere pensárselo un mes, o desaparece». Cada caso tiene un siguiente paso:' },
      { list: [
        '**«No me lo puedo permitir»:** ofrece una opción más pequeña para empezar, o una fecha para volver a hablar.',
        '**«Me lo quiero pensar»:** acordad un día en que le escribirás, y hazlo.',
        '**Desaparece:** dos seguimientos, con una semana entre ellos. Después deja la puerta abierta y para.',
      ] },
      { p: 'Y en la propia consulta, el consejo de un entrenador: «pregúntale a la persona por sus objetivos, su historia, lo que está haciendo ahora, antes siquiera de mencionar tu programa o tus precios».' },
      { tip: 'Ten a todos los clientes potenciales en una lista con su próxima fecha: el [embudo de ventas y pagos gratis](@coaching-sales-and-payment-funnel-tracker) ya trae las columnas.' },
      { h2: 'Y después, consérvalos' },
      { p: 'Cada cliente que se queda es uno que no tienes que buscar. **La retención es la fuente de clientes más barata que tienes.** Mira [cómo detectar a los clientes antes de que se alejen](@client-retention-strategies-for-personal-trainers). CalBudge Pro tendrá a clientes potenciales y clientes en una sola lista, con a quién escribir hoy. ' + SOON },
    ],
    faqs: [
      { q: '¿Cuántos clientes necesita un entrenador online?', a: 'Calcula hacia atrás desde los ingresos que quieres: objetivo anual ÷ 12 ÷ tu precio mensual. A 150 € al mes, 36.000 € al año antes de gastos son 20 clientes. La [calculadora de precios](@personal-trainer-pricing-calculator) lo hace con tus horas y tus gastos.' },
      { q: '¿Debo poner anuncios para conseguir clientes?', a: 'Solo cuando las recomendaciones y los seguimientos ya funcionan. Los anuncios meten más clientes potenciales en el mismo proceso; si ahora se te enfrían, los anuncios solo lo encarecen.' },
    ],
    cta: 'Crear tu perfil de cliente ideal',
  }),
  es('personal-trainer-client-policies', {
    linkLabel: 'Normas para clientes de entrenador personal',
    title: 'Normas para clientes de un entrenador personal: cancelaciones, pagos y revisiones | CalBudge',
    description: 'Las normas que necesita todo entrenador personal y online: cancelaciones, pagos atrasados, compromiso mínimo, revisiones y comunicación. Con textos de ejemplo para copiar.',
    h1: 'Normas para tus clientes: las políticas que conviene fijar el primer día',
    dek: 'Las cancelaciones, los pagos atrasados y los clientes que desaparecen son más fáciles desde el momento en que la norma está por escrito antes de necesitarla.',
    ogTitle: 'Normas para tus clientes',
    ogSubtitle: 'Cancelaciones, pagos y revisiones',
    shortAnswer: 'Escribe cinco normas antes de que un cliente empiece y haz que las acepte: un plazo de cancelación (normalmente 24 horas), cuándo se paga y qué pasa si hay retraso, un compromiso mínimo, cómo y cuándo son las revisiones, y cuándo respondes a los mensajes. Ponlas en tu formulario inicial para que todos los clientes las vean.',
    body: [
      { h2: 'Por qué ponerlas por escrito' },
      { p: 'Sin una norma escrita, cada cancelación de última hora se convierte en una negociación. Un entrenador escribió en internet: «En mis papeles pone una política de cancelación de 24 horas, pero cuando llegó la pandemia y pasé a online fui más permisivo cobrando a mis clientes de siempre». Otro, todavía decidiendo: «También estoy intentando decidir mi política de cancelación». **Una norma fijada de antemano no es algo personal.** Una norma inventada el mismo día, sí.' },
      { h2: 'Las cinco normas' },
      { table: {
        columns: ['Norma', 'Opción habitual', 'Texto de ejemplo'],
        rows: [
          ['Cancelación', '24 horas de antelación', '«Las sesiones canceladas con menos de 24 horas de antelación se cobran completas.»'],
          ['Pago', 'Mensual, por adelantado', '«El pago vence el día 1. Pasados 7 días, las sesiones quedan en pausa hasta que esté al día.»'],
          ['Compromiso', '3 o 4 meses', '«El entrenamiento va en bloques de 12 semanas, con pago mensual.»'],
          ['Revisiones', 'Semanales, día fijo', '«Manda tu revisión cada domingo antes de las 20:00; te respondo antes del martes.»'],
          ['Mensajes', 'Plazo de respuesta', '«Respondo a los mensajes en un día laborable, de lunes a viernes.»'],
        ],
      } },
      { h2: 'Justas, no rígidas' },
      { p: 'La mayoría de entrenadores se dejan margen. Uno escribió: «Tengo una política de cancelación de 24 horas, pero me gusta perdonar las cosas que no dependen del cliente, como un temporal o una emergencia». Otro descubrió que, «con una política de cancelación justa que tanto mis clientes como yo aceptamos», podía cobrar sesiones que antes habría perdido. **Di en la norma cuándo harás una excepción**, para que la excepción no se convierta en una norma nueva.' },
      { h2: 'Haz que las acepten' },
      { list: [
        'Pon las normas en el [formulario inicial de clientes](@personal-training-client-intake-form), con una casilla para aceptarlas.',
        'Repite las líneas de pago y cancelación en cada factura.',
        'Si cambias una norma, avisa a tus clientes por escrito un mes antes.',
      ] },
      { tip: 'La norma más difícil de hacer cumplir es la del pago. La [guía de pagos atrasados](@how-to-chase-late-payments-personal-trainer) tiene los mensajes de los días 1, 3 y 7, y el [generador de mensajes](@client-email-generator) los rellena por ti.' },
      { p: 'CalBudge Pro enviará el formulario inicial con tus normas a cada cliente nuevo y guardará su aceptación junto a sus pagos. ' + SOON },
    ],
    faqs: [
      { q: '¿Debe cobrar un entrenador las cancelaciones de última hora?', a: 'La mayoría lo hace, con un plazo de 24 horas, porque una cancelación tardía es un hueco que no puedes llenar. Acuérdalo por escrito desde el principio y di qué emergencias perdonarás.' },
      { q: '¿Necesito un contrato como entrenador personal?', a: 'Un acuerdo firmado con tus normas, las condiciones de pago y una cláusula de salud protege a ambas partes. Para el texto legal de tu país, consulta con una asociación profesional o un abogado de tu zona.' },
    ],
    cta: 'Descargar el formulario inicial gratis',
  }),
  es('how-much-do-personal-trainers-make', {
    linkLabel: 'Cuánto gana un entrenador personal',
    title: '¿Cuánto gana un entrenador personal? Calcula tu propia cifra | CalBudge',
    description: 'Lo que gana de verdad un entrenador personal u online depende de cuatro números: clientes, precio, cuánto tiempo se quedan y cuánto se llevan las comisiones. Calcula el tuyo con una calculadora gratis.',
    h1: '¿Cuánto gana un entrenador personal?',
    dek: 'Las medias nacionales no te dirán mucho. Cuatro números sí: clientes, precio, cuánto se quedan y cuánto se llevan las comisiones.',
    ogTitle: '¿Cuánto gana un entrenador?',
    ogSubtitle: 'Calcula tu propia cifra',
    shortAnswer: 'Los ingresos de un entrenador autónomo son clientes activos × precio mensual, menos los clientes que se van, menos comisiones de pago, software y alquiler. 20 clientes a 150 € al mes son 3.000 € al mes antes de gastos. Los entrenadores contratados en gimnasios suelen cobrar por sesión o un porcentaje de lo que paga el cliente, que a menudo es mucho menos por hora.',
    body: [
      { h2: 'Contratado o autónomo' },
      { p: 'En los gimnasios se suele cobrar por sesión o por porcentaje. Un entrenador escribió en internet: «cobramos el 44% de lo que paga el cliente por sesión». Otro: «Ahora mismo solo gano 19 $ por sesión mientras vendo paquetes de bastante más de 1.000-2.000». Y: «No nos pagan el tiempo que dedicamos al papeleo, porque se supone que ya va incluido en la tarifa por hora».' },
      { p: 'Los autónomos se quedan con el precio entero, pero cargan con los gastos y los huecos. **La diferencia en lo que te llevas a casa puede ser grande en cualquier dirección**, así que calcula ambos con tus números.' },
      { h2: 'Los cuatro números que lo deciden' },
      { list: [
        '**Clientes activos:** cuántos te pagan este mes.',
        '**Precio mensual:** por cliente. El consejo de un entrenador: «**Cobra por mes, no por sesión**», porque «el precio por sesión pone un techo a tus ingresos, porque sigues cambiando tiempo por dinero».',
        '**Bajas:** la parte de clientes que se va cada mes. Con un 10% al mes, la mitad de tu lista es nueva en unos 6 meses.',
        '**Gastos:** comisiones de pago, software, alquiler del gimnasio, seguro.',
      ] },
      { tip: 'Mete tus números en la [calculadora de ingresos gratis](@personal-trainer-income-calculator): te enseña este mes, los próximos 12 meses, lo que se llevan las comisiones y lo que te cuestan las bajas.' },
      { h2: 'Por qué los ingresos suben y bajan cada mes' },
      { p: 'Un entrenador lo describía exactamente: «Algunas semanas el dinero es genial y otras simplemente no lo es». Otro: «los horarios que cambian por las cancelaciones y no saber nunca cuánto va a ser mi próxima nómina hacen que sea dificilísimo llegar a fin de mes». Las soluciones son de estructura:' },
      { list: [
        'Pagos mensuales por adelantado, no sesiones sueltas.',
        'Una [política de cancelación por escrito](@personal-trainer-client-policies).',
        'Vigilar las bajas cada semana, para que un mes flojo no llegue por sorpresa.',
      ] },
      { h2: 'Cómo subir tu cifra' },
      { p: 'Dos palancas mueven más los ingresos: el precio y la retención. Sobre el precio, un entrenador escribió: «Sube los precios cada año más o menos; los que se van por una subida del 10% probablemente ya estaban listos para irse». Sobre la retención, mira [cómo detectar a los clientes antes de que se alejen](@client-retention-strategies-for-personal-trainers). CalBudge Pro enseñará ingresos, bajas y quién va tarde en una sola página. ' + SOON },
    ],
    faqs: [
      { q: '¿Ganan más los entrenadores online que los presenciales?', a: 'El entrenamiento online permite atender a más clientes por hora, así que el techo es más alto, pero los precios suelen ser más bajos y las bajas pueden ser más altas. Compara tus propios números con la calculadora de ingresos.' },
    ],
    cta: 'Calcular tus ingresos',
  }),
  es('client-onboarding-process-online-coaching', {
    linkLabel: 'Proceso de alta de clientes',
    title: 'Proceso de alta de clientes en entrenamiento online: una lista de 7 pasos | CalBudge',
    description: 'Un proceso de alta de clientes para entrenadores online y personales: pago, normas, formulario inicial, primer plan y las dos primeras semanas de revisiones. Una lista que puedes copiar.',
    h1: 'El proceso de alta de clientes en entrenamiento online',
    dek: 'Las dos primeras semanas deciden si un cliente nuevo se queda dos meses o doce.',
    ogTitle: 'El alta de clientes para entrenadores',
    ogSubtitle: 'Una lista de 7 pasos',
    shortAnswer: 'El alta tiene siete pasos: cobrar (mejor de forma automática), que acepte tus normas, enviar el formulario inicial, hacer una llamada corta de arranque, entregar el primer plan en menos de 48 horas, fijar el día de la revisión semanal y escribirle personalmente la primera semana. Hazlos en el mismo orden con cada cliente.',
    body: [
      { h2: 'Por qué el alta decide la retención' },
      { p: 'Hay clientes que se pierden antes de empezar. Un entrenador escribió en internet: «Empecé el proceso de alta con los 3… y desaparecieron». Otro enumeraba lo que llena una semana: «30 horas de sesiones con clientes más 10 horas de clases, sin contar el papeleo, la programación, las altas y las revisiones». **Una lista fija hace que el alta sea rápida para ti y clara para el cliente.**' },
      { h2: 'Los 7 pasos' },
      { list: [
        '**Primero, el pago.** Como lo tiene un entrenador: «pago automático configurado al dar de alta al cliente». Elimina casi todas las reclamaciones posteriores.',
        '**Normas aceptadas.** Cancelaciones, pagos, revisiones y mensajes ([textos de ejemplo](@personal-trainer-client-policies)).',
        '**Formulario inicial.** Objetivos, historial, salud y estilo de vida ([plantilla gratis](@personal-training-client-intake-form)).',
        '**Llamada de arranque.** 20 minutos para repasar el formulario y acordar un objetivo para 12 semanas.',
        '**Primer plan en menos de 48 horas.** El impulso importa más que nunca en la primera semana.',
        '**Día de revisión fijado.** El mismo día cada semana, con las mismas preguntas ([las 12 preguntas](@client-check-in-form-questions)).',
        '**Un mensaje personal la primera semana.** No un recordatorio: un comentario sobre algo que te contó.',
      ] },
      { h2: 'Automatiza el papeleo, no la relación' },
      { p: 'Un entrenador preguntaba en internet: «Cualquier consejo para automatizar la gestión de clientes, los pagos, la agenda, las altas, etc., sería increíble». Automatiza el pago, los formularios y los recordatorios. Deja la llamada de arranque y el mensaje de la primera semana en personal: es lo que los clientes recuerdan.' },
      { tip: '¿Vienes de una consulta con un cliente potencial? El [formulario de consulta inicial gratis](@personal-training-consultation-form) cubre la llamada antes de que firme.' },
      { p: 'CalBudge Pro seguirá esta lista con cada cliente nuevo: enlace de pago, normas, formulario inicial y calendario de revisiones, con cada paso marcado en su ficha. ' + SOON },
    ],
    faqs: [
      { q: '¿Cuánto debería durar el alta de un cliente?', a: 'Intenta tener el primer plan en menos de 48 horas desde el pago y todo listo al final de la primera semana. Si tarda más, el entusiasmo baja.' },
    ],
    cta: 'Descargar el formulario inicial gratis',
  }),
  es('how-much-to-charge-for-online-coaching', {
    linkLabel: 'Cuánto cobrar por entrenamiento online',
    title: 'Cuánto cobrar por entrenamiento online: fija tu precio con tus números | CalBudge',
    description: 'Cómo poner precio al entrenamiento online y personal: calcula hacia atrás desde tu objetivo de ingresos, tus horas y tus gastos, elige cobro mensual frente a por sesión y cuándo subir precios. Calculadora de precios gratis.',
    h1: 'Cuánto cobrar por entrenamiento online',
    dek: 'Parte de los ingresos que necesitas y las horas que tienes, no de lo que cobran otros entrenadores.',
    ogTitle: 'Cuánto cobrar',
    ogSubtitle: 'Tu precio con tus números',
    shortAnswer: 'Suma tu objetivo de ingresos a los gastos de un año, divide entre 12 y luego entre el número de clientes que puedes atender bien con un 80% de tus horas. Ese es tu precio mensual mínimo. Cobra por mes, no por sesión, y revisa el precio cada año.',
    body: [
      { h2: 'Por qué adivinar sale mal' },
      { p: 'Los entrenadores lo dicen claro. Uno: «Los precios también han sido un desastre». Otro: «Hace poco subí mi precio a 215 $ al mes, ¡pero sé que debería cobrar más!». Y un aviso: «**Cobrar de menos atrae a gente que no se compromete.**»' },
      { h2: 'Calcúlalo en cuatro pasos' },
      { list: [
        '**Objetivo de ingresos:** lo que quieres ganar en un año antes de impuestos.',
        '**Gastos:** software, alquiler del gimnasio, seguro y comisiones de pago de un año.',
        '**Capacidad:** horas de entrenamiento a la semana ÷ horas que te lleva cada cliente a la semana. Planifica para un 80% de ocupación, no un 100%.',
        '**Precio** = (objetivo + gastos) ÷ 12 ÷ clientes al 80%.',
      ] },
      { tip: 'La [calculadora de precios gratis](@personal-trainer-pricing-calculator) lo hace por ti, con las comisiones de pago incluidas.' },
      { h2: 'Mejor mensual que por sesión' },
      { p: 'El consejo de un entrenador: «Cobra por mes, no por sesión». Otro explicaba por qué: «El precio por sesión pone un techo a tus ingresos, porque sigues cambiando tiempo por dinero». El cobro mensual también hace que los ingresos sean previsibles y que los [pagos atrasados sean más raros](@how-to-chase-late-payments-personal-trainer).' },
      { h2: 'Cuándo subir precios' },
      { list: [
        'Cuando llevas dos meses seguidos por encima del 80% de ocupación.',
        'Una vez al año, avisando por escrito con un mes de antelación. Un entrenador escribió: «Sube los precios cada año más o menos; los que se van por una subida del 10% probablemente ya estaban listos para irse».',
        'Primero para los clientes nuevos, si quieres mantener un tiempo el precio de los actuales.',
      ] },
      { p: 'CalBudge Pro enseñará lo que paga cada cliente, los ingresos de 12 meses y quién va tarde, en una sola página. ' + SOON },
    ],
    faqs: [
      { q: '¿Cuánto cobran al mes los entrenadores online?', a: 'Varía mucho según el mercado y el servicio. Un entrenador proponía como punto de partida online «150-300 $ al mes». Tu mínimo sale de tu objetivo, tus gastos y tu capacidad: usa la calculadora de precios.' },
    ],
    cta: 'Calcular tu precio',
  }),

  // comparisons
  es('best-apps-for-online-fitness-coaches', {
    linkLabel: 'Mejores apps para entrenadores online',
    title: 'Mejores apps para entrenadores online (2027): Trainerize, TrueCoach, Everfit y CalBudge Pro | CalBudge',
    description: 'Trainerize, TrueCoach, Everfit y CalBudge Pro comparadas para entrenadores online: precio con 3, 10, 25 y 40 clientes, en qué destaca cada una y qué puedes exportar si te vas.',
    h1: 'Las mejores apps para entrenadores online, comparadas',
    dek: 'El precio a medida que crece tu lista de clientes, en qué destaca cada app y qué te puedes llevar si te vas.',
    ogTitle: 'Mejores apps para entrenadores',
    ogSubtitle: 'Trainerize, TrueCoach, Everfit y CalBudge Pro',
    shortAnswer: 'Trainerize y Everfit son las apps más completas de programas y revisiones, y ambas tienen planes de entrada gratis. TrueCoach es la más sencilla, con saltos de plan a los 5, 20 y 50 clientes. CalBudge Pro (abre en febrero de 2027, en inglés) se centra en el papeleo: clientes potenciales, seguimientos y pagos junto a los datos del cliente, a 1 € por cliente extra y con un 0% de los pagos de tus clientes.',
    body: [
      { h2: 'Precio: lo que pagas a medida que creces' },
      { p: 'La mayoría de apps ponen precio por tramos de clientes, así que la factura salta cuando añades el cliente que cruza la línea. Con 21 clientes, TrueCoach pasa de 69,98 $ a 164,98 $ al mes. Un entrenador contaba cómo se vive eso en un año: «Empecé en 29 £ al mes, ahora pago 58 £, y el siguiente plan es de 95 £, al que probablemente llegaré antes de fin de año». Este es el coste mensual con cuatro tamaños de lista.' },
      { table: COST_ES },
      { h2: 'En qué destaca cada una' },
      { list: [
        '**Trainerize:** muchas funciones y la opción de una app con tu marca. Nutrición, pagos y vídeo son complementos de pago en la mayoría de planes.',
        '**TrueCoach:** entrega de programas y mensajería limpias. Menos extras, fácil de llevar.',
        '**Everfit:** gratis hasta 5 clientes, buen creador de programas y complementos para planes de comidas, automatización y pagos.',
        '**CalBudge Pro (pronto, en inglés):** clientes potenciales, fichas de clientes, revisiones, datos de relojes y pagos en un solo sitio, con una IA que redacta los seguimientos para que tú los apruebes.',
      ] },
      { h2: 'Fiabilidad: ¿puedes irte con tus datos?' },
      { p: 'Comprueba qué te puedes llevar antes de comprometerte. Esto es lo que deja fuera la exportación de cada app, según sus propias páginas de ayuda.' },
      { table: EXPORT_ES },
      { h2: 'Cómo elegir' },
      { p: 'Si lo que te cuesta es **programar**, elige la app cuyo creador de entrenamientos te guste más. Si lo que te cuesta es el **papeleo** (reclamar pagos, hacer seguimiento a clientes potenciales, notar quién se ha alejado), ese es el hueco para el que está hecho CalBudge Pro. Su herramienta de migración gratis acepta la exportación de cualquiera de las apps de arriba.' },
    ],
    faqs: COMPARE_FAQS,
    cta: DEMO,
  }),
  alternativas('Trainerize', 'trainerize-alternatives',
    'muchas funciones, la opción de una app con tu marca e integración con muchos dispositivos de fitness.',
    'El plan Pro de Trainerize empieza en 25 $ al mes para 5 clientes y sube por tramos de 15, 30 y 50 clientes. La nutrición avanzada, los pagos con Stripe y las videollamadas son complementos aparte en la mayoría de planes, así que la factura real suele ser más alta que el precio base.',
    'Trainerize te deja exportar tu lista de clientes, pero no los registros de entrenos, las medidas ni los planes de comidas en bloque.',
    'Las opiniones están divididas. Un entrenador escribió en una reseña de la app que pasarse a Trainerize fue «como de la noche al día, una mejora enorme que comentaron todos y cada uno de mis clientes». Otro, en 2026: «Trainerize iba perfecto, pero desde que cambiaron la app a un aspecto más moderno está llena de fallos, cierres y caídas del servicio». **Pruébala con dos o tres clientes reales durante la prueba gratis** antes de pasar a todos.'),
  alternativas('TrueCoach', 'truecoach-alternatives',
    'una app limpia y centrada en entregar programas y escribir a tus clientes.',
    'TrueCoach tiene tres planes publicados: Starter (29,98 $ al mes, 5 clientes), Standard (69,98 $, 20) y Pro (164,98 $, 50), con precio a medida por encima. Pasar de 20 a 21 clientes suma 95 $ al mes.',
    'TrueCoach te envía por email un CSV de los clientes activos, pero la exportación deja fuera objetivos, notas privadas, fotos de progreso, nutrición y mensajes.',
    'Las quejas que publican los entrenadores van sobre todo del precio y de quedarse atrapado, no de la programación. «Ahora, como entrenador, he superado el límite de clientes de mi plan en TrueCoach y tengo que subir de plan.» «TrueCoach acaba de subir su precio casi un 20% sin avisar.» Y desde un negocio con 300 clientes online, que sentía que estaba «básicamente a merced de TrueCoach». **Si estás cerca de los 20 o 50 clientes, calcula el precio del siguiente plan antes de fichar a tu próximo cliente.**'),
  alternativas('Everfit', 'everfit-alternatives',
    'un plan gratis generoso de hasta 5 clientes y un buen creador de programas.',
    'Everfit es gratis para 5 clientes; el plan Pro empieza entre 19 y 29 $ al mes y sube por tramos (unos 49 $ con 20 clientes, 75 $ con 35 y 95 $ con 50). Los planes de comidas, la automatización y los pagos son complementos.',
    'Everfit no documenta una exportación de clientes en todas las cuentas; si la tuya no la muestra, su soporte puede enviarte un CSV.',
    'A muchos entrenadores les gusta. Uno escribió en una reseña de la app: «Tengo mejor retención de clientes que antes de usar Everfit, porque a mis clientes les encanta la app». Otros dicen en Reddit que «Everfit siempre tarda muchísimo en cargarlo todo», y uno la llamó «el mal menor» de las apps que había probado. Sobre la marca, un entrenador escribió que los clientes «siguen viendo la marca de EverFit debajo de tu logo» salvo que pagues la app totalmente personalizada. **Revisa la marca y el precio de los complementos en su página de precios** si te importa cualquiera de las dos cosas.'),
  es('trainerize-vs-truecoach', {
    linkLabel: 'Trainerize o TrueCoach',
    title: 'Trainerize o TrueCoach (2027): precio, funciones y qué puedes exportar | CalBudge',
    description: 'Trainerize o TrueCoach para entrenadores personales y online: coste mensual de 5 a 50 clientes, en qué destaca cada una, qué dicen los entrenadores y qué te deja exportar cada app.',
    h1: 'Trainerize o TrueCoach',
    dek: 'Las dos están consolidadas y las dos funcionan. Las diferencias están en el precio al crecer, los extras y lo que te puedes llevar.',
    ogTitle: 'Trainerize o TrueCoach',
    ogSubtitle: 'Precio, funciones y exportación',
    shortAnswer: 'Trainerize tiene más funciones (opción de app con tu marca, integración con dispositivos, nutrición y pagos como complementos) y subidas de precio más pequeñas. TrueCoach es más sencilla y se centra en programar y escribir a los clientes, con saltos de plan más grandes a los 5, 20 y 50 clientes. Ninguna exporta el historial completo de tus clientes.',
    body: [
      { h2: 'El precio a medida que creces' },
      { table: {
        columns: ['Clientes', 'Trainerize', 'TrueCoach'],
        rows: [
          ['5', '25 $ (Pro, 5)', '29,98 $ (Starter, 5)'],
          ['15', '50 $ (Pro, 15)', '69,98 $ (Standard, 20)'],
          ['25', '79 $ (Pro, 30)', '164,98 $ (Pro, 50)'],
          ['50', '135 $ (Pro, 50)', '164,98 $ (Pro, 50)'],
        ],
        caption: 'Facturación mensual, sin complementos, según la página de precios de cada una a finales de 2026. Revisado en enero de 2027. Los precios cambian: consulta la página de cada empresa.',
      } },
      { p: 'La gran diferencia está en los 21 clientes: TrueCoach pasa de 69,98 $ a 164,98 $ al mes. Los complementos de Trainerize (pagos con Stripe, nutrición avanzada, vídeo) pueden acortar la distancia, así que **calcula el precio con los complementos que de verdad usarías**.' },
      { h2: 'En qué destaca cada una' },
      { list: [
        '**Trainerize:** muchas funciones, opción de app con tu marca y mucha integración con dispositivos.',
        '**TrueCoach:** entrega de programas y mensajería limpias, fácil de llevar.',
      ] },
      { h2: 'Lo que dicen los entrenadores' },
      { p: 'Sobre TrueCoach, un entrenador escribió en internet: «Ahora, como entrenador, he superado el límite de clientes de mi plan en TrueCoach y tengo que subir de plan». Otro: «Llevo casi un año usando la app de TrueCoach con mis clientes y me estoy planteando pasarme a TrainHeroic porque TrueCoach no ha sido fiable en la parte del cliente». Sobre las dos: «Vi Trainerize y TrueCoach, pero los planes son demasiado caros y solo entreno a 5-7 personas». **Prueba cualquiera de las dos con dos o tres clientes reales antes de pasar a todos.**' },
      { h2: 'Qué puedes exportar' },
      { table: {
        columns: ['App', 'Lo que su exportación de clientes deja fuera'],
        rows: [
          ['Trainerize', 'No exporta en bloque registros de entrenos, medidas ni planes de comidas'],
          ['TrueCoach', 'La exportación deja fuera objetivos, notas privadas, fotos de progreso, nutrición y mensajes'],
        ],
        caption: 'Según las páginas de ayuda de cada app, revisadas en diciembre de 2026.',
      } },
      { h2: 'Si el problema es el papeleo' },
      { p: 'Las dos giran en torno a la programación. Si tu semana se va en seguimientos, reclamar pagos y notar quién se ha alejado, ese es el hueco para el que está hecho **CalBudge Pro**: clientes potenciales, datos de clientes y pagos en una lista, 1 € por cliente extra en lugar de saltos de plan y 0% de los pagos de tus clientes. ' + SOON + ' Su herramienta de migración gratis acepta la exportación de cualquiera de las dos. Mira [las cuatro apps comparadas](@best-apps-for-online-fitness-coaches).' },
    ],
    faqs: [
      { q: '¿Qué es más barato, Trainerize o TrueCoach?', a: 'Entre 5 y 20 clientes están cerca antes de complementos. A partir de 21 clientes, el plan Pro de TrueCoach (164,98 $) cuesta más que Trainerize con el mismo tamaño, salvo que añadas varios complementos de Trainerize.' },
      { q: '¿Puedo pasar de TrueCoach a Trainerize?', a: 'Puedes exportar tu lista de clientes de TrueCoach e importarla, pero los objetivos, las notas, las fotos y los mensajes se quedan atrás. Guarda una copia de la exportación en cualquier caso.' },
    ],
    cta: DEMO,
  }),

  // tools
  es('personal-trainer-income-calculator', {
    linkLabel: 'Calculadora de ingresos para entrenadores',
    title: 'Calculadora de ingresos para entrenadores personales: mensual y anual (gratis) | CalBudge',
    description: 'Calculadora de ingresos gratis para entrenadores personales y online: ingresos mensuales y anuales según tus clientes y precios, lo que te cuestan las bajas y lo que se llevan las comisiones.',
    h1: 'Calculadora de ingresos para entrenadores personales',
    dek: 'Lo que gana tu lista de clientes en un mes y en un año, lo que te cuestan las bajas y cuánto se va en comisiones.',
    ogTitle: 'Calculadora de ingresos para entrenadores',
    ogSubtitle: 'Mensual y anual, bajas y comisiones',
    shortAnswer: 'Los ingresos mensuales son clientes × precio medio mensual. En un año, resta los clientes que pierdes cada mes y suma los nuevos que consigues, y después quita las comisiones de pago y de la plataforma. Mete tus números arriba para ver la cifra mensual, la anual y la que queda tras comisiones. Puedes compartir el resultado con un enlace.',
    body: [
      { h2: 'Cómo funciona la calculadora' },
      { list: [
        '**Ingresos mensuales** = clientes activos × precio medio mensual.',
        '**Próximos 12 meses:** cada mes mantienes (100% − bajas) de tus clientes y sumas los nuevos, y se suman los ingresos.',
        '**Comisiones:** la comisión de tu proveedor de pagos más el porcentaje que se quede tu plataforma, sobre todo lo que pagan tus clientes.',
      ] },
      { p: 'Las bajas son la parte de clientes que se va cada mes. Si se van 2 de 20 en un mes, es un 10%. Pequeños cambios en las bajas mueven mucho los ingresos del año, por eso merece la pena trabajar la [retención](@client-retention-strategies-for-personal-trainers).' },
    ],
    faqs: [
      { q: '¿Cuánto gana al año un entrenador personal?', a: 'Depende casi por completo del número de clientes, el precio y cuánto tiempo se quedan. 20 clientes a 150 € al mes son 3.000 € al mes antes de comisiones; perder un 10% al mes sin reponerlos recorta el año en miles. La calculadora te enseña tus propios números.' },
    ],
    cta: 'Ver tus ingresos reales en CalBudge Pro (en inglés)',
  }),
  es('fitness-ideal-client-profile-generator', {
    linkLabel: 'Generador de cliente ideal fitness',
    title: 'Generador de cliente ideal para entrenadores: define a tu cliente ideal (gratis) | CalBudge',
    description: 'Generador gratis de perfil de cliente ideal para entrenadores personales y de fitness. Responde 6 preguntas y obtén tu cliente ideal, dónde encontrarlo y las palabras que usa.',
    h1: 'Generador de cliente ideal para entrenadores',
    dek: 'Seis preguntas y obtienes tu cliente ideal en un párrafo, dónde encontrarlo y las palabras que conectan con él.',
    ogTitle: 'Generador de cliente ideal',
    ogSubtitle: 'Define a tu cliente ideal',
    shortAnswer: 'Un perfil de cliente ideal describe al tipo de persona que mejor entrenas: quién es, qué quiere, qué se lo impide y dónde pasa el tiempo. Hace más fácil escribir tus publicaciones, anuncios y ofertas. Responde a las preguntas de arriba para tener un perfil que puedes copiar y compartir.',
    body: [
      { h2: 'Por qué especializarse' },
      { p: 'Un entrenador escribió en internet: «Facebook me traía clientes potenciales con facilidad. Ahora es como gritar al vacío». A una persona concreta es más fácil llegar que a «todo el que quiera ponerse en forma», porque sabes dónde está y qué dice.' },
      { h2: 'Cómo usar tu perfil' },
      { list: ['Escribe cada publicación para esa persona.', 'Usa sus palabras, no jerga de fitness, en tu bio y tus anuncios.', 'Di que no, con educación, a los clientes potenciales que no encajan. Te deja tiempo para los que sí.'] },
    ],
    cta: 'Ver cómo encuentra clientes CalBudge Pro (en inglés)',
  }),
  es('client-email-generator', {
    linkLabel: 'Generador de mensajes para clientes',
    title: 'Generador de mensajes para clientes: revisiones, pagos atrasados y recuperación (gratis) | CalBudge',
    description: 'Generador gratis de emails y mensajes para entrenadores personales: revisión semanal, recordatorios de pago (día 1, 3 y 7), cliente que se ha alejado, bienvenida y renovación. Rellena y copia.',
    h1: 'Generador de mensajes para clientes',
    dek: 'Los mensajes que los entrenadores dejan para luego: pagos atrasados, un cliente que se ha alejado, renovaciones. Rellena los huecos y copia.',
    ogTitle: 'Generador de mensajes para clientes',
    ogSubtitle: 'Revisiones, pagos atrasados, recuperación',
    shortAnswer: 'Elige la situación, añade el nombre del cliente y los detalles, y escoge un tono cercano o directo. Tendrás un mensaje corto listo para enviar por email, WhatsApp o DM. Edita lo que quieras antes de copiarlo. Nada de lo que escribes sale de tu navegador.',
    body: [
      { h2: 'Consejos para mensajes que los clientes responden' },
      { list: ['Menos de 80 palabras.', 'Una sola petición por mensaje.', 'Usa su nombre y un detalle concreto de su última revisión.', 'Cuando hables de dinero, di el importe y pon el enlace. Ser vago es más incómodo que ser claro.'] },
      { p: 'Más sobre el momento y las palabras: [cómo reclamar pagos atrasados](@how-to-chase-late-payments-personal-trainer) y [cómo detectar a los clientes antes de que se alejen](@client-retention-strategies-for-personal-trainers).' },
    ],
    cta: 'Ver cómo los redacta CalBudge Pro (en inglés)',
  }),
  es('client-retention-rate-calculator', {
    linkLabel: 'Calculadora de retención de clientes',
    title: 'Calculadora de retención de clientes para entrenadores personales (gratis) | CalBudge',
    description: 'Calculadora gratis de retención para entrenadores personales: tasa de retención y de bajas mensual, cuánto se queda de media un cliente, cuánto vale cada uno y lo que suma mejorar la retención.',
    h1: 'Calculadora de retención de clientes',
    dek: 'Tu retención y tus bajas mensuales, cuánto se quedan los clientes, cuánto vale cada uno y lo que suma conservar uno más al mes.',
    ogTitle: 'Calculadora de retención',
    ogSubtitle: 'Retención, bajas y valor de cada cliente',
    shortAnswer: 'Tasa de retención = (clientes al final del mes − clientes nuevos ese mes) ÷ clientes al principio × 100. Las bajas son 100 menos eso. La duración media de un cliente en meses es más o menos 1 ÷ bajas mensuales, y su valor de vida es eso × tu precio mensual. Mete tus números arriba.',
    body: [
      { h2: 'Cómo se calcula' },
      { list: [
        '**Tasa de retención** = (final − nuevos) ÷ inicio × 100. Se quitan los nuevos para que no escondan a los que perdiste.',
        '**Tasa de bajas** = 100 − tasa de retención.',
        '**Duración media** ≈ 1 ÷ bajas. Con un 10% al mes, unos 10 meses.',
        '**Valor de vida** = duración media × precio mensual.',
      ] },
      { p: 'Ejemplo: 20 clientes el día 1, 3 nuevos durante el mes y 21 el día 31. Retención = (21 − 3) ÷ 20 = 90%. Bajas del 10%, unos 10 meses por cliente y, a 150 € al mes, **cada cliente vale unos 1.500 €**.' },
      { p: 'Un entrenador que ha seguido a «unos cuantos cientos de clientes» escribió en internet que «la motivación es un pésimo predictor de la retención». Fíjate en el comportamiento: [las tres señales tempranas](@client-retention-strategies-for-personal-trainers).' },
    ],
    faqs: [
      { q: '¿Cuál es una buena tasa de retención para entrenadores personales?', a: 'No hay una cifra fiable para todo el sector, y los programas de duración fija terminan por diseño. Mide la tuya cada mes y trabaja para subirla; cada punto de bajas que quitas alarga la duración media de tus clientes.' },
    ],
    cta: 'Ver quién está en riesgo en CalBudge Pro (en inglés)',
  }),
  es('personal-trainer-pricing-calculator', {
    linkLabel: 'Calculadora de precios para entrenadores',
    title: 'Calculadora de precios para entrenadores personales: ¿cuánto debo cobrar? (gratis) | CalBudge',
    description: 'Calculadora de precios gratis para entrenadores personales y online: el precio mensual que necesitas según tu objetivo de ingresos, tus gastos, tus horas y el tiempo por cliente, y su equivalente por sesión.',
    h1: 'Calculadora de precios para entrenadores personales',
    dek: 'El precio mensual que necesitas, calculado a partir de tu objetivo de ingresos, tus gastos y las horas que tienes de verdad.',
    ogTitle: 'Calculadora de precios para entrenadores',
    ogSubtitle: '¿Cuánto debo cobrar?',
    shortAnswer: 'Tu precio mensual mínimo = (objetivo de ingresos anual + gastos anuales) ÷ (1 − comisión de pago) ÷ 12 ÷ clientes al 80% de capacidad. La capacidad son tus horas de entrenamiento a la semana ÷ las horas que te lleva cada cliente. Mete tus números arriba para ver el precio, su equivalente por sesión y cuántos clientes necesitas.',
    body: [
      { h2: 'Cómo funciona' },
      { list: [
        '**Capacidad** = horas de entrenamiento a la semana ÷ horas por cliente a la semana (llamadas, revisiones, programación, mensajes).',
        '**Clientes previstos** = capacidad × la ocupación que planificas (un 80% deja margen para vacaciones y papeleo).',
        '**Ingresos necesarios** = (objetivo de ingresos + gastos anuales) ÷ (1 − % de comisión de pago).',
        '**Precio mensual** = ingresos necesarios ÷ 12 ÷ clientes previstos.',
      ] },
      { p: 'Las horas por cliente son el número que los entrenadores subestiman. Cuenta la revisión semanal, las respuestas y los cambios de programa, no solo las llamadas. Más sobre cómo poner precio: [cuánto cobrar por entrenamiento online](@how-much-to-charge-for-online-coaching).' },
    ],
    cta: 'Ver el control de ingresos en CalBudge Pro (en inglés)',
  }),
  es('personal-trainer-invoice-generator', {
    linkLabel: 'Generador de facturas para entrenadores',
    title: 'Generador de facturas para entrenadores personales: gratis, imprime o guarda en PDF | CalBudge',
    description: 'Generador de facturas gratis para entrenadores personales y online: añade tus datos, los del cliente y las sesiones o meses, y luego imprímela o guárdala en PDF. Nada sale de tu navegador.',
    h1: 'Generador de facturas para entrenadores personales',
    dek: 'Rellena tus datos y los del cliente, añade las sesiones o los meses, y luego imprímela o guárdala en PDF.',
    ogTitle: 'Generador de facturas para entrenadores',
    ogSubtitle: 'Gratis, imprime o guarda en PDF',
    shortAnswer: 'Añade tu nombre y tus datos de contacto, el cliente, un número de factura y la fecha, y una línea por cada sesión o mes con su precio. Añade el impuesto si lo cobras y tus datos o enlace de pago. Después elige Imprimir o guardar en PDF. Todo se queda en tu navegador.',
    body: [
      { h2: 'Qué debe incluir una factura' },
      { list: [
        'Tu nombre o el de tu empresa y tus datos de contacto.',
        'El nombre del cliente.',
        'Un número de factura único, la fecha y la fecha de vencimiento.',
        'El concepto: sesiones o el mes de entrenamiento, con sus precios.',
        'Los impuestos, si estás dado de alta para cobrarlos (las normas cambian según el país: consulta las tuyas).',
        'Cómo pagar: un enlace de pago o tus datos de pago, y tus condiciones para pagos atrasados.',
      ] },
      { p: 'Un entrenador escribió en internet: «Facturo a mano a mis clientes después de pasar a mano todas mis sesiones del calendario a una hoja de cálculo a final de mes». Facturar cada mes **por adelantado** lo evita, y hace que los [pagos atrasados](@how-to-chase-late-payments-personal-trainer) sean más raros. ¿Prefieres una hoja de cálculo? Descarga la [plantilla de factura gratis](@personal-trainer-invoice-template).' },
    ],
    cta: 'Ver las facturas automáticas de CalBudge Pro (en inglés)',
  }),
  es('tools', {
    linkLabel: 'Herramientas gratis para entrenadores',
    title: 'Herramientas gratis para entrenadores personales y online | CalBudge',
    description: 'Herramientas gratis para entrenadores personales y online: calculadoras de ingresos, precios y retención, generador de facturas, generador de cliente ideal y generador de mensajes para clientes.',
    h1: 'Herramientas gratis para entrenadores',
    dek: 'Calculadoras y generadores para la parte de negocio del entrenamiento. Gratis, sin cuenta y funcionan en tu navegador.',
    ogTitle: 'Herramientas gratis para entrenadores',
    ogSubtitle: 'Ingresos, precios, clientes y mensajes',
    shortAnswer: 'Herramientas gratis para la parte de negocio del entrenamiento: calculadoras de ingresos, precios y retención, un generador de facturas, un generador de cliente ideal y un generador de mensajes para clientes. La mayoría de resultados se pueden compartir con un enlace.',
    body: [],
    cta: DEMO,
  }),

  // templates
  es('personal-trainer-finance-tracker', {
    linkLabel: 'Plantilla de finanzas para entrenadores',
    title: 'Plantilla de finanzas para entrenadores personales (hoja de cálculo gratis) | CalBudge',
    description: 'Hoja de cálculo gratis para controlar las finanzas de un entrenador personal: pagos de clientes, comisiones, gastos y totales mensuales. Se abre en Excel, Google Sheets y Numbers.',
    h1: 'Plantilla de finanzas para entrenadores personales (gratis)',
    dek: 'Pagos de clientes, comisiones y gastos, con los totales mensuales ya calculados.',
    ogTitle: 'Finanzas para entrenadores',
    ogSubtitle: 'Plantilla gratis en hoja de cálculo',
    shortAnswer: 'Una hoja lista con una fila por pago (cliente, importe, vencimiento, pagado, comisión) y otra por gasto, más los totales mensuales de ingresos, pendiente y comisiones. Descárgala, ábrela en Excel, Google Sheets o Numbers y sustituye las filas de ejemplo.',
    downloads: [{ label: 'Descargar la plantilla de finanzas (CSV)', note: 'Se abre en Excel, Google Sheets (Archivo → Importar) y Numbers. Los totales se actualizan al añadir filas; usa los estados «Pagado», «Pendiente» y «Atrasado».' }],
    body: [
      { h2: 'Qué incluye' },
      { list: ['Pagos: vencimiento, cliente, importe, fecha de pago, método, comisión y estado.', 'Gastos: software, alquiler del gimnasio, material, seguro.', 'Totales: cobrado, pendiente, comisiones y neto del mes.'] },
      { p: 'Úsala con la rutina semanal de [cómo controlar los pagos de tus clientes](@how-to-track-client-payments-personal-trainer).' },
    ],
    cta: 'Ver la página de finanzas de CalBudge Pro (en inglés)',
  }),
  es('client-tracking-spreadsheet', {
    linkLabel: 'Hoja de seguimiento de clientes',
    title: 'Hoja de seguimiento de clientes para entrenadores (plantilla gratis para varios clientes) | CalBudge',
    description: 'Hoja de cálculo gratis para entrenadores personales y online: la media de peso semanal, la adherencia, la energía y el estado de cada cliente en una sola hoja.',
    h1: 'Hoja de seguimiento de clientes para entrenadores (gratis)',
    dek: 'La semana de cada cliente en una hoja: tendencia de peso, adherencia, cómo se siente y quién te necesita.',
    ogTitle: 'Hoja de seguimiento de clientes',
    ogSubtitle: 'Plantilla gratis para varios clientes',
    shortAnswer: 'Una fila por cliente y semana: peso medio, días siguiendo el plan, sesiones hechas, pasos, energía, sueño, longitud de la revisión y estado. Ordena por estado cada semana para ver a quién escribir. Descarga la plantilla y sustituye los clientes de ejemplo.',
    downloads: [{ label: 'Descargar la hoja de seguimiento (CSV)', note: 'Se abre en Excel, Google Sheets y Numbers.' }],
    body: [
      { h2: 'Cómo usarla' },
      { list: ['Añade una fila por cliente cada semana a partir de su revisión.', 'Marca el estado como «en riesgo» cuando aparezcan dos de las tres señales tempranas (revisiones más cortas, menos adherencia, respuestas más lentas).', 'Escribe ese mismo día a cada cliente «en riesgo».'] },
      { p: 'Qué significa cada columna y cómo leer las tendencias: [cómo seguir el progreso de tus clientes](@how-to-track-client-progress-online-coaching).' },
    ],
    cta: 'Ver las fichas de clientes de CalBudge Pro (en inglés)',
  }),
  es('personal-training-client-intake-form', {
    linkLabel: 'Formulario inicial de clientes',
    title: 'Formulario inicial y de alta para clientes de entrenamiento personal (plantilla gratis) | CalBudge',
    description: 'Formulario inicial gratis para entrenadores personales: objetivos, historial de entrenamiento, cuestionario de salud, estilo de vida y consentimiento. Cópialo en Google Forms o imprímelo.',
    h1: 'Formulario inicial de clientes (plantilla gratis)',
    dek: 'Todo lo que hay que preguntar a un cliente nuevo antes de la primera sesión, en un solo formulario.',
    ogTitle: 'Formulario inicial de clientes',
    ogSubtitle: 'Plantilla de alta gratis para entrenadores',
    shortAnswer: 'Un formulario para clientes nuevos en seis partes: datos de contacto, objetivos, historial de entrenamiento, salud y estilo de vida, y después el consentimiento y las condiciones de pago. Descarga las preguntas como hoja de cálculo para pegarlas en Google Forms, Typeform o tu app, o imprímelo.',
    downloads: [{ label: 'Descargar las preguntas del formulario (CSV)', note: 'Una pregunta por fila con su tipo de respuesta, lista para pegar en Google Forms o imprimir.' }],
    body: [
      { h2: 'Las seis partes' },
      { list: [
        '**Contacto:** nombre, email, teléfono, contacto de emergencia.',
        '**Objetivos:** objetivo principal, por qué ahora, cómo sería el éxito en 12 semanas.',
        '**Historial de entrenamiento:** experiencia, rutina actual, lesiones.',
        '**Salud:** condiciones médicas, medicación, cualquier cosa que haya aconsejado un médico (ante cualquier aviso, pídele que lo consulte con su médico antes de empezar).',
        '**Estilo de vida:** sueño, trabajo, estrés, un día normal de comidas, pasos.',
        '**Condiciones:** pago, cancelaciones, pagos atrasados y consentimiento para guardar sus datos.',
      ] },
      { tip: 'Pon aquí, al principio, tus condiciones de pago y de retrasos. Hará mucho más fácil [reclamar un pago atrasado](@how-to-chase-late-payments-personal-trainer) después.' },
    ],
    cta: 'Ver los formularios de alta de CalBudge Pro (en inglés)',
  }),
  es('coaching-sales-and-payment-funnel-tracker', {
    linkLabel: 'Embudo de ventas y pagos',
    title: 'Plantilla de embudo de ventas y pagos para entrenadores (gratis) | CalBudge',
    description: 'Plantilla gratis para entrenadores online: cada cliente potencial desde el primer mensaje hasta la consulta, la oferta y el primer pago, con fechas de seguimiento y tasas de conversión.',
    h1: 'Embudo de ventas y pagos (plantilla gratis)',
    dek: 'Cada cliente potencial desde el primer mensaje hasta el primer pago, con la fecha del próximo seguimiento.',
    ogTitle: 'Embudo de ventas y pagos',
    ogSubtitle: 'Plantilla gratis para entrenadores online',
    shortAnswer: 'Una fila por cliente potencial a lo largo de cinco etapas: nuevo, hablando, consulta reservada, oferta enviada y pagado (o perdido, con el motivo). Cada fila tiene un siguiente paso y una fecha, y el resumen enseña cuántos pasan de una etapa a otra. Descárgala y ordena por próxima fecha cada mañana.',
    downloads: [{ label: 'Descargar el embudo (CSV)', note: 'Se abre en Excel, Google Sheets y Numbers.' }],
    body: [
      { h2: 'Por qué seguir el embudo' },
      { p: 'Un entrenador escribió en internet: «La gente dice que no se lo puede permitir, que quiere pensárselo un mes, o desaparece». Otro: «El resto o estaban comparando precios, o “solo se estaban informando”, o desaparecieron después de mandarles mis tarifas». Llevar el registro te enseña dónde se caen: si la mayoría se para tras la consulta, es la oferta; si la mayoría nunca reserva, es el seguimiento.' },
      { p: 'Más sobre cómo gestionar clientes potenciales: [CRM para entrenadores personales](@crm-for-personal-trainers).' },
    ],
    cta: 'Ver los embudos de CalBudge Pro (en inglés)',
  }),
  es('coaching-calendar-template', {
    linkLabel: 'Plantilla de calendario semanal',
    title: 'Plantilla de calendario para entrenadores: horario semanal (gratis) | CalBudge',
    description: 'Plantilla gratis de calendario semanal para entrenadores personales y online: sesiones, revisiones, contenido y bloques de papeleo, para que el papeleo deje de comerse tus tardes.',
    h1: 'Plantilla de calendario semanal para entrenadores (gratis)',
    dek: 'Un horario semanal con bloques fijos para sesiones, revisiones, contenido y papeleo.',
    ogTitle: 'Calendario semanal para entrenadores',
    ogSubtitle: 'Horario semanal gratis',
    shortAnswer: 'Una cuadrícula de lunes a domingo en franjas de una hora con bloques de ejemplo: sesiones con clientes, un bloque de revisiones, una revisión de pagos, contenido, seguimiento de clientes potenciales y tiempo libre. Descárgala, mueve los bloques para que encajen en tu semana y deja el papeleo dentro de sus bloques.',
    downloads: [{ label: 'Descargar el calendario semanal (CSV)', note: 'Se abre en Excel, Google Sheets y Numbers.' }],
    body: [
      { h2: 'Por qué bloques fijos' },
      { p: 'Un entrenador contaba «30 horas de sesiones con clientes más 10 horas de clases, sin contar el papeleo, la programación, las altas y las revisiones». Otro: «Entre clases, sesiones y papeleo me voy a unas 45-50 horas a la semana». **El papeleo sin bloque acaba comiéndose tus tardes.** Darle bloques fijos le pone un límite.' },
      { list: ['Un bloque para las revisiones (la mayoría necesita 1 o 2 horas para 20 clientes).', 'Una revisión de pagos, el mismo día cada semana.', 'Dos bloques cortos de seguimiento de clientes potenciales.', 'Un día libre de verdad.'] },
    ],
    cta: 'Ver las reservas en CalBudge Pro (en inglés)',
  }),
  es('personal-trainer-invoice-template', {
    linkLabel: 'Plantilla de factura para entrenadores',
    title: 'Plantilla de factura para entrenadores personales (gratis, Excel y Google Sheets) | CalBudge',
    description: 'Plantilla de factura gratis para entrenamiento personal: tus datos, el cliente, número de factura, sesiones o meses, impuestos y condiciones de pago, con el total calculado. Se abre en Excel, Google Sheets y Numbers.',
    h1: 'Plantilla de factura para entrenadores personales (gratis)',
    dek: 'Una factura lista con el total calculado. Sustituye los valores de ejemplo y envíala.',
    ogTitle: 'Plantilla de factura para entrenadores',
    ogSubtitle: 'Gratis, Excel y Google Sheets',
    shortAnswer: 'Una factura de una página con tus datos, el cliente, el número y las fechas, hasta seis líneas de sesiones o meses, un impuesto opcional, el total y tus condiciones de pago. Descárgala, ábrela en Excel, Google Sheets o Numbers y sustituye los valores de ejemplo.',
    downloads: [{ label: 'Descargar la plantilla de factura (CSV)', note: 'Se abre en Excel, Google Sheets (Archivo → Importar) y Numbers. El total se actualiza al editar las líneas.' }],
    body: [
      { h2: 'Cómo usarla' },
      { list: ['Guarda una copia por factura y numéralas en orden (2027-001, 2027-002…).', 'Factura cada mes, antes de que empiece el mes.', 'Pon tu enlace de pago y tus condiciones para retrasos al final, siempre.'] },
      { p: '¿Prefieres hacerla en el navegador? El [generador de facturas](@personal-trainer-invoice-generator) la imprime o la guarda en PDF. Para saber qué está pagado, usa la [plantilla de finanzas](@personal-trainer-finance-tracker).' },
    ],
    cta: 'Ver las facturas automáticas de CalBudge Pro (en inglés)',
  }),
  es('personal-training-consultation-form', {
    linkLabel: 'Formulario de consulta inicial',
    title: 'Formulario de consulta inicial para entrenadores personales (plantilla gratis) | CalBudge',
    description: 'Formulario gratis de consulta inicial para entrenadores personales: las preguntas que hacer a un cliente potencial antes de que firme, en orden, desde los objetivos hasta el precio y el siguiente paso.',
    h1: 'Formulario de consulta inicial para entrenadores (gratis)',
    dek: 'Las preguntas que hacer a un cliente potencial en la primera llamada, en el orden que funciona.',
    ogTitle: 'Formulario de consulta inicial',
    ogSubtitle: 'Plantilla gratis para entrenadores',
    shortAnswer: 'Un formulario de consulta en cinco partes: su objetivo y por qué ahora, lo que ha probado, su semana (tiempo, trabajo, entreno), lo que se interpone y el siguiente paso. El precio va al final, cuando ya entiendes lo que necesita. Descarga las preguntas como hoja de cálculo o pégalas en Google Forms.',
    downloads: [{ label: 'Descargar las preguntas de la consulta (CSV)', note: 'Una pregunta por fila con el motivo para hacerla. Se abre en Excel, Google Sheets y Numbers.' }],
    body: [
      { h2: 'Por qué importa el orden' },
      { p: 'Los entrenadores que convierten bien preguntan primero y presentan al final. Un entrenador escribió en internet: «pregúntale a la persona por sus objetivos, su historia, lo que está haciendo ahora, antes siquiera de mencionar tu programa o tus precios». Otro, con dificultades: «Últimamente me cuesta cerrar después de la consulta». **Empezar por el plan o por el precio es el motivo más habitual.**' },
      { h2: 'Las cinco partes' },
      { list: [
        '**Objetivo:** lo que quiere, por qué ahora y qué cambiaría.',
        '**Historial:** lo que ha probado y por qué lo dejó.',
        '**Su semana:** trabajo, horarios, entreno actual, sueño.',
        '**Obstáculos:** lo que más probablemente se interponga.',
        '**Siguiente paso:** tu recomendación, el precio y una fecha de inicio.',
      ] },
      { p: 'Si firma, sigue con el [formulario inicial](@personal-training-client-intake-form) y la [lista de alta](@client-onboarding-process-online-coaching). Si no, apúntalo con una fecha de seguimiento en el [embudo de ventas](@coaching-sales-and-payment-funnel-tracker).' },
    ],
    cta: 'Ver el embudo de clientes de CalBudge Pro (en inglés)',
  }),
  es('templates', {
    linkLabel: 'Plantillas gratis para entrenadores',
    title: 'Plantillas gratis para entrenadores personales: hojas de cálculo y formularios | CalBudge',
    description: 'Plantillas gratis para entrenadores personales y online: finanzas, factura, seguimiento de clientes, formularios de consulta e inicial, embudo de ventas y calendario semanal.',
    h1: 'Plantillas gratis para entrenadores',
    dek: 'Hojas de cálculo y formularios para llevar un negocio de entrenamiento. Descárgalas, ábrelas en Excel o Google Sheets y listo.',
    ogTitle: 'Plantillas gratis para entrenadores',
    ogSubtitle: 'Hojas de cálculo y formularios',
    shortAnswer: 'Siete plantillas gratis: finanzas, factura, hoja de seguimiento de varios clientes, formulario de consulta, formulario inicial, embudo de ventas y pagos y calendario semanal. Todas se abren en Excel, Google Sheets o Numbers.',
    body: [],
    cta: DEMO,
  }),
];

// ---------------------------------------------------------------- integrations (Spanish template, same data as integrations.ts)

const WEAR_ES = 'pasos, sueño, frecuencia cardiaca en reposo, VFC y recuperación cuando el dispositivo los registra, y peso o grasa corporal de básculas inteligentes';
const FOOD_ES = 'las calorías y macros diarias del registro de comidas del cliente';
const WORK_ES = 'los emails de clientes potenciales en el CRM, las respuestas que apruebas enviadas desde tu propia dirección y las reservas en tu calendario';
const MOVE_ES: Record<string, { steps: string[]; note: string }> = {
  trainerize: { steps: ['En Trainerize, abre Clientes y luego Todos los clientes.', 'Elige Exportar, luego CSV, y guarda el archivo.', 'Para los programas, abre cada uno e imprímelo en PDF.'], note: 'Trainerize no exporta en bloque los registros de entrenos, las medidas ni los planes de comidas.' },
  truecoach: { steps: ['En TrueCoach, abre tu lista de clientes y elige Exportar clientes.', 'TrueCoach te envía por email un CSV de los clientes activos. Exporta los archivados por separado si también los quieres.'], note: 'La exportación de TrueCoach deja fuera objetivos, notas privadas, fotos de progreso, nutrición y mensajes.' },
  everfit: { steps: ['En Everfit, abre Clientes y busca la opción de Exportar en el menú de clientes.', 'Si tu cuenta no la muestra, pide al soporte de Everfit un CSV de tus clientes.'], note: 'El historial de entrenos y los mensajes suelen quedarse en Everfit.' },
  kahunas: { steps: ['Kahunas no documenta una exportación de clientes. Pide al soporte de Kahunas un CSV de tus clientes.', 'O copia nombres y emails en una hoja de cálculo y sube esa hoja.'], note: 'El historial de revisiones y las plantillas suelen quedarse en Kahunas.' },
  'my-pt-hub': { steps: ['En My PT Hub, abre tu lista de clientes y busca una opción de exportar o descargar.', 'Si no la hay, pide a su soporte un CSV de tus clientes.'], note: 'El historial de entrenos y nutrición suele quedarse atrás.' },
  'pt-distinction': { steps: ['En PT Distinction, abre tu lista de clientes y busca una opción de exportar.', 'Si no la hay, pide a su soporte un CSV de tus clientes.'], note: 'El historial de entrenos y nutrición suele quedarse atrás.' },
  'google-sheets-and-excel': { steps: ['Exporta tu hoja como CSV o Excel (Google Sheets: Archivo → Descargar).', 'Súbela a la herramienta de migración. Las columnas de email y teléfono permiten que el formulario de alta salga solo.'], note: 'Las columnas que CalBudge Pro no reconoce aparecen en una lista para que las revises.' },
};
const BRINGS_ES: Record<string, string> = {
  stripe: 'los pagos con tarjeta y las suscripciones de tus clientes, con cada pago asociado a su cliente',
  paypal: 'los pagos de PayPal de tus clientes, asociados a cada cliente',
  'revolut-pay': 'los pagos con Revolut Pay de tus clientes, asociados a cada cliente',
  'gmail-and-google-calendar': WORK_ES,
  outlook: WORK_ES,
  'whatsapp-business': 'los mensajes de clientes y clientes potenciales junto a su ficha',
};
const NAME_ES: Record<string, string> = { 'Google Sheets and Excel': 'Google Sheets y Excel', 'Fitbit and Pixel Watch': 'Fitbit y Pixel Watch', 'Gmail and Google Calendar': 'Gmail y Google Calendar' };
const KIND_ES = { move: 'Trae a tus clientes', template: 'Trae a tus clientes', wearable: 'Relojes y pulseras', tracker: 'Apps de nutrición', payments: 'Pagos', workspace: 'Email, calendario y mensajes' } as const;
const OPENS = 'CalBudge Pro abre en febrero de 2027 (en inglés).';

function integracion(i: (typeof INTEGRATIONS)[number]): Article {
  const en = INTEGRATION_PAGES.find(x => x.slug === i.slug)!;
  const name = NAME_ES[i.name] ?? i.name;
  const move = i.kind === 'move' || i.kind === 'template';
  const brings = i.kind === 'wearable' ? WEAR_ES : i.kind === 'tracker' ? FOOD_ES : move ? (i.kind === 'template' ? 'cualquier hoja de clientes con una columna de nombre' : 'tu lista de clientes') : BRINGS_ES[i.slug];
  const h1 = move ? `Migra de ${name} a CalBudge Pro` : `Integración de CalBudge Pro con ${name}`;
  const short = move
    ? `Exporta ${brings} desde ${name} y sube el archivo a la herramienta de migración gratuita de CalBudge Pro. Cada cliente llega con un formulario de alta para lo que ${name} no pudo exportar, y tus clientes no tienen que descargar nada. ${OPENS}`
    : i.kind === 'wearable'
      ? `Cuando un cliente conecta su ${name}${i.viaPhone ? ' a través del móvil' : ''}, CalBudge Pro recibe ${brings}, junto a sus revisiones. Ves la tendencia en una página por cliente, con los que te necesitan arriba. ${OPENS}`
      : i.kind === 'tracker'
        ? `Tus clientes siguen registrando sus comidas en ${name}. CalBudge Pro recibe ${brings} junto a sus objetivos y revisiones, para que veas la adherencia sin pedir capturas. ${OPENS}`
        : i.kind === 'payments'
          ? `Conecta tu propia cuenta de ${name} y CalBudge Pro registra ${brings}: quién ha pagado, quién va tarde y tus ingresos del mes. CalBudge se queda con el 0% de los pagos de tus clientes (las comisiones de ${name} siguen aplicando). ${OPENS}`
          : `Conecta ${name} y CalBudge Pro recibe ${brings}. No se envía nada sin tu visto bueno. ${OPENS}`;
  const m = MOVE_ES[i.slug];
  const body: ArticleBlock[] = [
    { h2: move ? 'Cómo migrar' : 'Qué llega' },
    move ? { list: m.steps } : { p: `CalBudge Pro recibe ${brings}.${i.viaPhone ? ` Los datos de ${name} llegan a través del móvil del cliente (Apple Health o Health Connect), así que lo conecta una vez en su página de cliente de CalBudge Pro.` : ''}` },
  ];
  if (move) body.push({ p: 'Después sube el archivo a CalBudge Pro. La herramienta de migración reconoce las columnas, te enseña lo que no ha reconocido y envía a cada cliente un formulario de alta para completar lo que falta.' });
  if (m) body.push({ tip: m.note });
  body.push(
    { h2: 'Qué puedes hacer con ello' },
    {
      list: move
        ? ['Ver a todos tus clientes en una lista con su estado: activo, en riesgo o renovando.', 'Enviar formularios de revisión programados; las respuestas se guardan solas en la ficha del cliente.', 'Controlar los pagos junto a cada cliente, con un 0% de comisión de CalBudge.']
        : i.kind === 'wearable' || i.kind === 'tracker'
          ? ['Detectar pronto a un cliente que se aleja: menos pasos, peor sueño, menos adherencia.', 'Enseñar a tus clientes sus propias tendencias en un informe semanal.', 'Tenerlo todo junto a sus revisiones, no en otra app.']
          : i.kind === 'payments'
            ? ['Ver en una lista quién ha pagado y quién va tarde.', 'Recordatorios educados redactados para los días 1, 3 y 7, cada uno esperando tu visto bueno.', 'Ver los ingresos de 3, 6 o 12 meses.']
            : ['Los emails de clientes potenciales llegan al CRM con el siguiente paso.', 'La IA redacta respuestas y seguimientos; no se envía nada hasta que lo apruebas.', 'Las reservas van directas a tu calendario.'],
    },
    { p: `CalBudge Pro llega pronto, en inglés. Los entrenadores fundadores ven la demo primero y mantienen su precio de lanzamiento de por vida. [Ver todas las integraciones](/es/integraciones).` },
  );
  return {
    ...en,
    slug: ES_SLUG[i.slug],
    lang: 'es',
    en: i.slug,
    linkLabel: name,
    title: move ? `Migra de ${name} a CalBudge Pro: exporta e importa tus clientes | CalBudge` : `Integración de CalBudge Pro con ${name} para entrenadores | CalBudge`,
    description: move
      ? `Cómo exportar tus clientes de ${name} y pasarlos a CalBudge Pro con la herramienta de migración gratis: los pasos, lo que llega y lo que se queda atrás.`
      : `Conecta ${name} con CalBudge Pro: ${brings.slice(0, 90)}, junto a las revisiones y pagos de cada cliente.`,
    h1,
    dek: move ? `Los pasos para exportar, lo que llega y lo que se queda en ${name}.` : `Qué llega desde ${name} y qué puedes hacer con ello.`,
    ogTitle: h1,
    ogSubtitle: KIND_ES[i.kind],
    shortAnswer: short,
    body,
    related: en.related.filter(r => ES_SLUG[r]).map(r => ES_SLUG[r]),
    calculator: { path: '/pro#demo-try', label: DEMO },
  };
}

const INTEGRATIONS_INDEX_ES = es('integrations', {
  linkLabel: 'Integraciones de CalBudge Pro',
  title: 'Integraciones de CalBudge Pro: Trainerize, relojes, apps de nutrición, Stripe y más | CalBudge',
  description: 'Todas las apps con las que conecta CalBudge Pro: migra desde Trainerize, TrueCoach o Everfit, sincroniza Garmin, Oura, WHOOP y Apple Watch, registros de comidas de MyFitnessPal y pagos con Stripe y PayPal.',
  h1: 'Integraciones de CalBudge Pro',
  dek: 'Las apps con las que conecta CalBudge Pro: de dónde vienen tus clientes, qué llevan puesto, qué registran y cómo pagan.',
  ogTitle: 'Integraciones de CalBudge Pro',
  ogSubtitle: 'Migración, relojes, nutrición, pagos',
  shortAnswer: `CalBudge Pro conecta con ${INTEGRATIONS.length} apps y servicios: una herramienta de migración gratis para Trainerize, TrueCoach, Everfit y otras, relojes como Garmin, Oura y WHOOP, apps de nutrición como MyFitnessPal, pagos con Stripe, PayPal y Revolut Pay, y tu email y calendario. Abre en febrero de 2027, en inglés.`,
  body: [],
  cta: DEMO,
});

export const ES_ARTICLES: Article[] = [...PAGES_ES, INTEGRATIONS_INDEX_ES, ...INTEGRATIONS.map(integracion)];
