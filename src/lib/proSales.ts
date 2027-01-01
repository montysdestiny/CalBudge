// The first CalBudge Pro sales page (/pro/start), built from the layout diagram and the
// coach voice-of-customer database (landing page/ folder, outside this repo). It is the
// template for later pages per traffic warmth and funnel level: copy this file, change the
// words, keep the structure.
//
// Rules: every feature and number here exists in the Pro build (enterprise/src/lib/billing/
// plans.ts and addons.ts for the plans). No testimonials until there are real ones. No
// discount codes: the incentive is the Founding Coach price lock.

export const SALES_SOURCE = 'meta_sales' as const;

/**
 * Top banner. TEMPLATE ONLY (user, 28 Dec 2026): the code is not a real Stripe coupon yet and the
 * terms aren't set. Before this page takes real traffic: create the coupon, set what it applies to
 * and when it ends, and add those terms here and to OFFER.md.
 */
/** Off until real dates and discount terms are set: hides the banner, the code and every countdown. */
export const PROMO_LIVE = false;

export const BANNER = { code: 'XMAS26', percent: 25, text: 'Holiday offer: 25% off with code', storageKey: 'cb_banner_xmas26' };

/** Scarcity on the pricing step. TEMPLATE dates (user decides the real ones before launch). */
export const SCARCITY = {
  /** When XMAS26 stops working. */
  codeEnds: '2027-01-06T23:59:00+02:00',
  /** When the Founding Coach terms close ([FOUNDING_DEADLINE] in OFFER.md). */
  foundingEnds: '2027-03-01T23:59:00+02:00',
};

/** The P.S. diagram: every live integration in the Pro build, grouped, and the parts of the workflow each feeds. */
export const INTEGRATIONS = [
  { id: 'wear', group: 'Wearables', items: ['Oura', 'WHOOP', 'Withings', 'Fitbit', 'Apple Health'], feeds: ['record', 'attention'] },
  { id: 'msg', group: 'Messaging', items: ['WhatsApp', 'Telegram', 'SMS'], feeds: ['inbox', 'record'] },
  { id: 'mail', group: 'Email & calendar', items: ['Gmail', 'Google Calendar', 'Outlook'], feeds: ['inbox', 'calendar'] },
  { id: 'pay', group: 'Payments', items: ['Stripe', 'PayPal', 'Revolut Pay', 'Skrill'], feeds: ['finance', 'pipeline'] },
  { id: 'imp', group: 'Imports', items: ['Trainerize', 'TrueCoach', 'Everfit', 'Strong', 'Hevy', 'FitNotes'], feeds: ['record'] },
  { id: 'ai', group: 'Your AI app', items: ['Claude', 'MCP'], feeds: ['record', 'finance'] },
];
export const OUTPUTS = [
  { id: 'attention', label: 'Needs Attention' },
  { id: 'record', label: 'Client records' },
  { id: 'inbox', label: 'One inbox' },
  { id: 'calendar', label: 'Calendar' },
  { id: 'pipeline', label: 'Pipeline' },
  { id: 'finance', label: 'Finance' },
];

export const SALES = {
  /** A call-out, not a letter: who it's for, scannable. */
  eyebrow: 'Personal trainers · Nutrition coaches · Studios',
  h1: 'Get your Sundays back.',
  /** The one highlighted word in the headline. */
  h1Accent: 'back',
  /** Fold button: straight to pricing (no email capture at the top). */
  foldCta: 'Get your time back',
  /** Header button: pricing first (payment), then the import step. */
  navCta: 'Import your clients',
  intro:
    'Sunday night is when it all piles up. Who paid, who went quiet, which enquiry never got a reply, what to message first. By the time you open CalBudge on Monday, **that checking is already done**. Clients, payments, plans and new leads sit in one place, so you can see who’s drifting, who owes you and which leads are going cold. You pick what to act on. **CalBudge handles the follow-through**.',
  curiosityCta: 'See who’d be on your list this week',
  formCta: 'Get the founding price',
  /** Under the form before launch. Signing up doesn't lock a price: paying by the deadline does. */
  formNote: 'Pro opens in February. You get the demo first, then the Founding Coach price on launch day: pay by the deadline and it’s yours for life. No card now.',
  /** Honest proof until there are customers: the research behind the page (landing page/voc.db). */
  research: 'Built from 3,551 things coaches wrote in 585 Reddit threads and app reviews.',
};

/** The argument. `said` is word for word from a public post (voc.db); `where` says where. Never present these as reviews of CalBudge. */
export const PAINS = [
  {
    said: '“I’m finding myself energetically drained from chasing payments, reminders and cancellations.”',
    where: 'A personal trainer on Reddit',
    problem: 'Chasing payments',
    fix: 'See who owes you. Remind them in one click.',
    point: 'Outstanding payments sit on your finance page. A polite reminder with your payment link is drafted for you and waits for your OK.',
    img: '/sales/sol-payments.webp', w: 988, h: 234,
    alt: 'CalBudge Pro finance numbers: revenue over 6 months, monthly recurring revenue and €300 outstanding from 2 unpaid payments',
  },
  {
    said: '“…having to open twenty tabs to go over a client’s week.”',
    where: 'A coach on Reddit',
    problem: 'Twenty tabs per client',
    fix: 'One page. Their whole week.',
    point: 'Weight, consistency, diet adherence, sessions done and progress to goal, side by side, each with its trend.',
    img: '/sales/sol-client.webp', w: 1200, h: 295,
    alt: 'A CalBudge Pro client page: weight down 1.6 kg in 4 weeks, consistency 90, diet adherence 88%, sessions done 85%',
  },
  {
    said: '“What signs have other coaches found usually appear before a client cancels?”',
    where: 'A coach on Reddit',
    problem: 'Clients going quiet',
    fix: 'The signs, flagged for you, every morning.',
    point: 'Adherence dropping, training load too high, weight stalled, no check-in for 17 days: the Needs Attention list catches it the week it starts.',
    img: '/sales/sol-needs.webp', w: 1200, h: 583,
    alt: 'The CalBudge Pro Needs attention list: adherence dropped from 85% to 51%, training load high for recovery, losing less than the logged intake predicts',
  },
  {
    said: '“Had I not spent so much time uploading all of my content resources & programmes, I’d have cancelled my membership a long time ago.”',
    where: 'An App Store review of a coaching app',
    problem: 'Scared to switch',
    fix: 'Move in with one upload.',
    point: 'Export from your old app, upload the file, and every client lands with their onboarding form ready. Programmes come across from PDF. Free on every plan.',
    img: '/sales/sol-import.webp', w: 1304, h: 418,
    alt: 'The CalBudge Pro import tool with step-by-step export guides for Trainerize, TrueCoach, Everfit, Kahunas, My PT Hub, PT Distinction and spreadsheets',
  },
];

/** The three pillars of the offer (OFFER.md), right after the coach quotes. */
export const PILLARS = [
  {
    id: 'data',
    kicker: 'Client data',
    title: 'Every client, every number, one place.',
    line: "Macros, training splits, check-ins and wearables land on one page per client, with trends over time. AI suggestions are checked against your own data, on EU servers.",
    video: '/sales/pillar-data.mp4', poster: '/sales/pillar-data.jpg',
    alt: 'A CalBudge Pro client header: goal progress ring, maintenance and target calories, weight, stage and coach',
  },
  {
    id: 'crm',
    kicker: 'CRM',
    title: 'Leads that turn into clients.',
    line: "Sign-up pages feed one pipeline that shows where leads come from and why they drop off. Email agents write the follow-ups and bookings land on your calendar, and nothing goes out without your OK.",
    video: '/sales/pillar-crm.mp4', poster: '/sales/pillar-crm.jpg',
    alt: 'The CalBudge Pro pipeline: lead, consultation and onboarding columns with each prospect’s source and coach',
  },
  {
    id: 'finance',
    kicker: 'Finance',
    title: 'Know what you earn. Keep all of it.',
    line: "See your revenue over 3, 6 or 12 months and who's late, with 0% CalBudge fee on client payments. No tier jumps: €1 per extra client",
    video: '/sales/pillar-finance.mp4', poster: '/sales/pillar-finance.jpg',
    alt: 'The CalBudge Pro revenue chart over 6 months, by month, against the period before',
  },
];

/** The animated agent demo: a lead becomes a paying client. Every step is a real Pro feature
 *  (sign-up pages, email agents, the approval outbox, inbox triage, booking, payment links, pipeline). */
export const FLOW = {
  lead: { name: 'Sara M.', from: 'Signed up on your “12-week cut” page · from Instagram' },
  draft: 'Hi Sara, thanks for signing up for the 12-week cut. Before we build your plan, I’d love 15 minutes to hear about your training and what hasn’t worked before. Does Thursday evening suit you?',
  reply: 'Thursday works! 6pm?',
  booked: 'Thu 18:00 · Consultation with Sara M.',
  paid: '€120 · 12-week cut, first month',
  steps: ['New lead', 'Agent drafts', 'Your OK', 'Sent', 'Reply sorted', 'Booked', 'Paid'],
  columns: ['Lead', 'Consultation', 'Onboarding', 'Active client'],
};

export interface SalesPlan {
  id: 'solo' | 'pro' | 'studio';
  name: string;
  price: number;
  who: string;
  lines: string[];
  recommended?: boolean;
}
// Mirrors enterprise/src/lib/billing/plans.ts. Change both together.
export const SALES_PLANS: SalesPlan[] = [
  { id: 'solo', name: 'Solo', price: 29, who: 'One coach, growing', lines: ['30 paying clients (+15 at €1 each)', '1 coach seat', '400 AI credits a month', '1 email agent, 50 emails a day', 'Your logo and colours'] },
  { id: 'pro', name: 'Pro', price: 59, who: 'Busy coach or small team', recommended: true, lines: ['75 paying clients (+40 at €1 each)', '3 coach seats', '1,200 AI credits a month', '3 email agents, 200 emails a day', 'Your logo and colours'] },
  { id: 'studio', name: 'Studio', price: 119, who: 'Studios and gyms', lines: ['200 paying clients (+80 at €1 each)', '10 coach seats', '3,500 AI credits a month', '10 email agents, 500 emails a day', 'Your own web address, priority support'] },
];

/** The two add-ons offered as checkboxes (enterprise/src/lib/billing/addons.ts). */
export const SALES_ADDONS = [
  { id: 'payment_recovery', name: 'Payment recovery', price: 9, body: 'Polite reminders on days 1, 3 and 7 when a client’s payment is late. Each waits for your OK.' },
  { id: 'seat', name: 'One more coach seat', price: 12, body: 'Add an assistant or another coach without moving up a plan.' },
];

/** Everything the offer promises if it doesn't work out (OFFER.md), shown in full in the checkout. */
export const GUARANTEE: string[] = [
  '14 days free, no card',
  'Nothing charged without a choice',
  '30-day money-back guarantee',
  'Cancel any time',
  'Your data leaves with you',
  'Founding price, locked for life',
];

export const FOUNDING = [
  'Your price locked for life',
  'The founding coaches group: same-working-day replies, Mon–Fri, European hours',
  'A vote on what gets built next',
];

/** The FAQ: each question is a coach's own words from voc.db (where: the source), answered by what Pro does. */
/** The FAQ: questions based on what coaches ask most in voc.db, answered by what Pro does. */
export const SALES_FAQ = [
  { q: 'Do these apps actually save time, or is it just one more thing to manage?', a: 'Setup is one upload: the move-in tool brings your clients over from your old app or a spreadsheet. After that the time saved is the admin you stop doing: check-in forms go out on a schedule, answers file themselves into the client record, payments are tracked, and follow-ups are drafted for you to approve.' },
  { q: 'Can I take recurring payments and run training in the same place?', a: 'Yes. Training plans, meal plans and payments sit on the same client page. Take one-off, instalment or monthly payments through Stripe, PayPal, Revolut Pay or Skrill in 28 currencies, with 0% CalBudge fee. Late payments show on your finance page.' },
  { q: 'How do I spot a client who’s about to cancel?', a: 'Missed check-ins, adherence dropping, weight stalling and training load out of line with recovery. CalBudge looks for exactly those every day and puts the client at the top of your Needs Attention list, with a suggested next step, the week it starts.' },
  { q: 'Can AI help with client messages and programmes without taking over?', a: 'CalBudge’s AI drafts follow-up emails, sorts your inbox and suggests plan changes from a client’s numbers. It never sends anything on its own: every email and reminder waits for your OK. You can run everything without AI too; the free plan has none.' },
  { q: 'Does it track the detailed stuff, not just weight?', a: 'Yes. Set-by-set training plans with estimated 1RMs and training load, steps, sleep and heart rate from wearables, body measurements, habits, supplements and nutrition adherence, all on the client’s page with trends over time.' },
  { q: 'Can I send clients reports with their data?', a: 'Every client has a report page built from their check-ins, wearables and workout logs: weekly trends, adherence, training volume and strength, and recovery, all worked out from their data.' },
  { q: 'Can I manage a small group of clients together?', a: 'Put them in a group. A group gets one combined page for health, bookings, messages, payments and schedule, and you can assign a template or habit to everyone at once and compare groups with each other.' },
  { q: 'What happens to the price when I add a few more clients?', a: 'No tier jumps here. Each paying client over your plan’s limit is €1 a month, so 5 more clients cost €5. Leads and prospects never count, and Founding Coaches keep their price for life.' },
  { q: 'I already have 20+ clients in another app. Is moving worth the hassle?', a: 'That’s what the free move-in tool is for. Export from Trainerize, TrueCoach, Everfit, Kahunas, My PT Hub or PT Distinction, upload the file, and every client lands with an onboarding form for whatever the old app couldn’t export. Clients don’t need to download anything.' },
  { q: 'Does having my own branding actually matter?', a: 'Clients see your logo, colours and business name on their forms, plans and sign-up pages on every paid plan. Studio adds client pages on your own web address.' },
];


// ---------- Warm and hot traffic pages (/pro/warm, /pro/hot), from the "Landing Page Variants" diagram ----------
// Cold keeps the full page. Warm: about half, no problem-awareness sections: reminder, offer, guarantee,
// competitor comparison, pricing, checkout. Hot: about a third: reminder, then pricing with scarcity up front.

export const VARIANTS = {
  warm: {
    path: '/pro/warm',
    source: 'sales_warm',
    eyebrow: 'Welcome back',
    h1: 'Your Sundays are still waiting.',
    mark: 'Sundays',
    intro: 'Check-ins, payments, plans and leads in one place, with **the checking done before Monday**. Here’s the offer, the guarantee and how it compares.',
    cta: 'See the offer',
    ctaHref: '#offer',
  },
  hot: {
    path: '/pro/hot',
    source: 'sales_hot',
    eyebrow: 'Founding Coach price · closing soon',
    h1: 'Lock your price before it’s gone.',
    mark: 'price',
    intro: 'Pick a plan, **reserve your founding price** and import your clients on launch day. 14 days free, then 30 days to change your mind.',
    cta: 'Lock my price',
    ctaHref: '#pricing',
  },
} as const;
export type SalesVariant = keyof typeof VARIANTS;

/** The offer stack for warm traffic (OFFER.md): the core, what only Founding Coaches get, what everyone gets. */
export const OFFER_STACK = {
  core: [
    { title: 'Client data', body: 'Macros, splits, check-ins, wearables and trends on one page per client.' },
    { title: 'CRM', body: 'Sign-up pages, one pipeline, follow-ups drafted for your OK, bookings on your calendar.' },
    { title: 'Finance', body: 'Payment links at 0% CalBudge fee, revenue over time and late payments flagged.' },
  ],
  founding: ['Your price locked for life', 'The founding coaches group, with same-working-day replies', 'A vote on what gets built next'],
  everyone: ['Free move-in tool from your old app or a spreadsheet', '0% CalBudge fee on client payments', '25% off a month for each coach you refer'],
};

/**
 * Competitor comparison, from each company's public pricing page on 29 Dec 2026 (USD, as listed there).
 * Re-check before publishing and every few months: prices and terms change. Rows where a competitor
 * is ahead stay in; a comparison that only ever wins isn't believed.
 */
export const COMPARE_CHECKED = '29 Dec 2026';
export const COMPARE = {
  cols: ['CalBudge', 'Trainerize', 'TrueCoach', 'Everfit'],
  rows: [
    { label: 'Price as you grow', cells: ['€1 per extra client, no tier jumps', 'Priced in client-seat tiers', 'Plan jumps at 5, 20 and 50 clients', 'Price steps per client band (5, 10, 20, 35…)'], win: 0 },
    { label: 'Taking client payments', cells: ['Included, 0% CalBudge fee', 'Stripe payments: $10/mo add-on', 'No extra fees listed', 'Payments add-on from $9/mo'], win: 0 },
    { label: 'Money-back guarantee', cells: ['30 days on your first payment, monthly plans', 'No refunds for unused time', '90 days, first-time annual plans only', 'None listed on pricing page'], win: 0 },
    { label: 'Free trial', cells: ['14 days, no card', '30 days, no card', '14 days, no card', 'Free trial, no card'], win: 1 },
    { label: 'Free plan', cells: ['Up to 3 paying clients', '1 client', 'None', 'Up to 5 clients'], win: 3 },
  ],
};


// ---------- Demo + advertorial (/pro/demo), from the Meta ads funnel diagram ----------
// Ad -> ad-type page -> this page -> sign-up. A short story built from what coaches wrote online, then
// the demo. Labelled as CalBudge's own page. Quotes are verbatim from the research and say where they're from.
// Pro isn't out yet: the page says so, and asks only for an email (no card, no countdown).
export const DEMO_SOURCE = 'meta_demo' as const;

export const DEMO_ADVERTORIAL = {
  label: 'From CalBudge',
  h1: 'The Sunday-night shift every online coach knows',
  /** The gold-marked word in the headline. */
  mark: 'every',
  dek: 'What coaches say goes wrong between sessions, and what it looks like when **one app does the checking for you**.',
  byline: 'The CalBudge team · 3 min read',
  cta: 'Get the demo first',
  /**
   * Each card: a quote from PAINS (verbatim, with its source) as the title, then a short line in the coach's
   * own words. Quoted phrases in the bodies are verbatim from coaches in voc-scout/output/quotes.csv.
   */
  story: [
    { quote: 1, body: 'Your last session ends and **the second shift starts**: “piecing everything together from **WhatsApp and spreadsheets**”, “trying to remember **what 8 different people did last Tuesday**.”' },
    { quote: 2, body: 'You don’t lose clients overnight. **The check-ins get shorter, then stop**, and you’re left “**fearful of old ones leaving**.”' },
    { quote: 0, body: 'You coach for a living, then spend the month **chasing who paid** and working out how to remind them “**without sounding rude**.”' },
    { quote: 3, body: 'You know your setup is **held together by hand**. But “it’s **really hard to migrate your clients over**”, so you stay.' },
  ],
  turn: {
    heading: 'So we built the checking into the app',
    body: 'Clients, check-ins, payments and leads in one place, gone through for you every morning. **Who’s gone quiet, whose adherence is dropping, who owes you**: one list. The AI drafts the follow-ups, and **nothing goes out without your OK**. Moving in is **one upload** from Trainerize, TrueCoach, Everfit or a spreadsheet.',
  },
  honest: 'CalBudge Pro is coming soon. Founding coaches get **the demo first** and **keep their price for life**. No card, just your email.',
  /** The banner at the top: not seasonal, no code, no countdown. */
  banner: { text: 'Early access is open: founding coaches get the demo first and keep their price for life.', cta: 'Get early access', storageKey: 'cb_banner_early_access' },
};
