import type { Article } from '@/lib/articles';

// Programmatic integration pages: "CalBudge Pro + [app]" from the SEO board's programmatic database
// (Programmatic database -> CalBudge integrated tools -> [Tool 1] and [Tool 2] integration: apps,
// services, templates). One record per real connection in CalBudge Pro (enterprise: lib/migration.ts,
// lib/wearable-catalog.ts, lib/trackers.ts, lib/integrations/providers.ts). Add a row here when Pro adds
// a connection; never list one Pro doesn't have. Pro isn't out yet, so every page says "coming".

type Kind = 'move' | 'wearable' | 'tracker' | 'payments' | 'workspace' | 'template';

interface Integration {
  slug: string;
  name: string;
  kind: Kind;
  /** What comes into CalBudge Pro, in a few words. */
  brings: string;
  /** Specific steps or notes (move-in: the export steps from lib/migration.ts). */
  steps?: string[];
  /** What stays behind in the other app, or a limit worth knowing. */
  note?: string;
  /** Wearables that connect through the phone app (Apple Health or Health Connect). */
  viaPhone?: boolean;
}

const WEAR = 'steps, sleep, resting heart rate, HRV and recovery where the device records them, and weight or body fat from smart scales';
const FOOD = 'daily calories and macros from the client’s food log';

export const INTEGRATIONS: Integration[] = [
  // Apps coaches move from (the free move-in tool)
  { slug: 'trainerize', name: 'Trainerize', kind: 'move', brings: 'your client list (names, emails, phone numbers)', steps: ['In Trainerize, open Clients, then All Clients.', 'Choose Export, then CSV, and save the file.', 'For programmes, open each one and print it to PDF.'], note: 'Trainerize doesn’t export workout logs, body stats or meal plans in bulk.' },
  { slug: 'truecoach', name: 'TrueCoach', kind: 'move', brings: 'your client list', steps: ['In TrueCoach, open your client list and choose Export clients.', 'TrueCoach emails you a CSV of active clients. Export archived clients separately if you want them too.'], note: 'TrueCoach’s export leaves out goals, private notes, progress photos, nutrition and messages.' },
  { slug: 'everfit', name: 'Everfit', kind: 'move', brings: 'your client list', steps: ['In Everfit, open Clients and look for an Export option in the client menu.', 'If your account doesn’t show one, ask Everfit support for a CSV of your clients.'], note: 'Workout history and messages usually stay in Everfit.' },
  { slug: 'kahunas', name: 'Kahunas', kind: 'move', brings: 'your client list', steps: ['Kahunas doesn’t document a client export. Ask Kahunas support for a CSV of your clients.', 'Or copy names and emails into a spreadsheet and upload that.'], note: 'Check-in history and templates usually stay in Kahunas.' },
  { slug: 'my-pt-hub', name: 'My PT Hub', kind: 'move', brings: 'your client list', steps: ['In My PT Hub, open your client list and look for an export or download option.', 'If there isn’t one, ask their support for a CSV of your clients.'], note: 'Workout and nutrition history usually stay behind.' },
  { slug: 'pt-distinction', name: 'PT Distinction', kind: 'move', brings: 'your client list', steps: ['In PT Distinction, open your client list and look for an export option.', 'If there isn’t one, ask their support for a CSV of your clients.'], note: 'Workout and nutrition history usually stay behind.' },
  // Templates: spreadsheets
  { slug: 'google-sheets-and-excel', name: 'Google Sheets and Excel', kind: 'template', brings: 'any client spreadsheet with a name column', steps: ['Export your sheet as CSV or Excel (Google Sheets: File → Download).', 'Upload it to the move-in tool. Email and phone columns let the onboarding form go out automatically.'], note: 'Columns CalBudge Pro doesn’t recognise are listed so you can check them.' },
  // Wearables
  { slug: 'apple-watch', name: 'Apple Watch', kind: 'wearable', brings: WEAR, viaPhone: true },
  { slug: 'garmin', name: 'Garmin', kind: 'wearable', brings: WEAR },
  { slug: 'fitbit', name: 'Fitbit and Pixel Watch', kind: 'wearable', brings: WEAR },
  { slug: 'oura', name: 'Oura Ring', kind: 'wearable', brings: WEAR },
  { slug: 'whoop', name: 'WHOOP', kind: 'wearable', brings: WEAR },
  { slug: 'withings', name: 'Withings', kind: 'wearable', brings: WEAR },
  { slug: 'polar', name: 'Polar', kind: 'wearable', brings: WEAR },
  { slug: 'coros', name: 'COROS', kind: 'wearable', brings: WEAR },
  { slug: 'samsung-galaxy-watch', name: 'Samsung Galaxy Watch', kind: 'wearable', brings: WEAR, viaPhone: true },
  // Food trackers
  { slug: 'myfitnesspal', name: 'MyFitnessPal', kind: 'tracker', brings: FOOD },
  { slug: 'cronometer', name: 'Cronometer', kind: 'tracker', brings: FOOD },
  { slug: 'macrofactor', name: 'MacroFactor', kind: 'tracker', brings: FOOD },
  { slug: 'lose-it', name: 'Lose It!', kind: 'tracker', brings: FOOD },
  { slug: 'fatsecret', name: 'FatSecret', kind: 'tracker', brings: FOOD },
  { slug: 'yazio', name: 'YAZIO', kind: 'tracker', brings: FOOD },
  { slug: 'lifesum', name: 'Lifesum', kind: 'tracker', brings: FOOD },
  // Payments
  { slug: 'stripe', name: 'Stripe', kind: 'payments', brings: 'card payments and subscriptions from clients, with each payment matched to the client' },
  { slug: 'paypal', name: 'PayPal', kind: 'payments', brings: 'PayPal payments from clients, matched to the client' },
  { slug: 'revolut-pay', name: 'Revolut Pay', kind: 'payments', brings: 'Revolut Pay payments from clients, matched to the client' },
  // Services
  { slug: 'gmail-and-google-calendar', name: 'Gmail and Google Calendar', kind: 'workspace', brings: 'lead emails into the CRM, replies you approve sent from your own address, and bookings in your calendar' },
  { slug: 'outlook', name: 'Outlook', kind: 'workspace', brings: 'lead emails into the CRM, replies you approve sent from your own address, and bookings in your calendar' },
  { slug: 'whatsapp-business', name: 'WhatsApp Business', kind: 'workspace', brings: 'client and lead messages next to their record' },
];

const KIND_LABEL: Record<Kind, string> = {
  move: 'Move your clients',
  template: 'Move your clients',
  wearable: 'Wearables',
  tracker: 'Food trackers',
  payments: 'Payments',
  workspace: 'Email, calendar and messages',
};
export const INTEGRATION_GROUPS = KIND_LABEL;
export const INTEGRATION_GROUPS_ES: Record<Kind, string> = {
  move: 'Trae a tus clientes',
  template: 'Trae a tus clientes',
  wearable: 'Relojes y pulseras',
  tracker: 'Apps de nutrición',
  payments: 'Pagos',
  workspace: 'Email, calendario y mensajes',
};

function page(i: Integration): Article {
  const move = i.kind === 'move' || i.kind === 'template';
  const h1 = move ? `Move from ${i.name} to CalBudge Pro` : `CalBudge Pro + ${i.name} integration`;
  const short = move
    ? `Export ${i.brings} from ${i.name} and upload the file to CalBudge Pro’s free move-in tool. Every client lands with an onboarding form for what ${i.name} couldn’t export, and clients don’t need to download anything. CalBudge Pro opens in February 2027.`
    : i.kind === 'wearable'
      ? `When a client connects their ${i.name}${i.viaPhone ? ' through their phone' : ''}, CalBudge Pro brings in ${i.brings}, next to their check-ins. You see the trend on one page per client, with the ones who need you at the top. CalBudge Pro opens in February 2027.`
      : i.kind === 'tracker'
        ? `Clients keep logging food in ${i.name}. CalBudge Pro brings in ${i.brings} next to their targets and check-ins, so you can see adherence without asking for screenshots. CalBudge Pro opens in February 2027.`
        : i.kind === 'payments'
          ? `Connect your own ${i.name} account and CalBudge Pro tracks ${i.brings}: who paid, who’s late and your monthly income. CalBudge takes 0% of client payments (${i.name}’s own fees still apply). CalBudge Pro opens in February 2027.`
          : `Connect ${i.name} and CalBudge Pro brings in ${i.brings}. Nothing is sent without your OK. CalBudge Pro opens in February 2027.`;
  const body: Article['body'] = [
    { h2: move ? 'How to move' : 'What comes in' },
    move ? { list: i.steps! } : { p: `CalBudge Pro brings in ${i.brings}.${i.viaPhone ? ` ${i.name} data comes through the client’s phone (Apple Health or Health Connect), so they connect it once in the CalBudge Pro client page.` : ''}` },
  ];
  if (move) body.push({ p: 'Then upload the file in CalBudge Pro. The move-in tool matches the columns, shows you anything it didn’t recognise, and sends each client an onboarding form to fill in what’s missing.' });
  if (i.note) body.push({ tip: i.note });
  body.push(
    { h2: 'What you can do with it' },
    {
      list: move
        ? ['See every client in one list with their status: active, at risk or renewing.', 'Send check-in forms on a schedule; answers file themselves into the client record.', 'Track payments next to each client, with 0% CalBudge fee.']
        : i.kind === 'wearable' || i.kind === 'tracker'
          ? ['Spot a client drifting early: fewer steps, worse sleep, lower adherence.', 'Show clients their own trends in a weekly report.', 'Keep it all next to their check-ins, not in another app.']
          : i.kind === 'payments'
            ? ['See who’s paid and who’s late on one list.', 'Get polite reminders drafted on days 1, 3 and 7, each waiting for your OK.', 'See revenue over 3, 6 or 12 months.']
            : ['Leads from your inbox land in the CRM with the next step.', 'The AI drafts replies and follow-ups; nothing is sent until you approve it.', 'Bookings go straight into your calendar.'],
    },
    { p: 'CalBudge Pro is coming soon. Founding coaches get the demo first and keep their launch price for life. [See all integrations](/integrations).' },
  );
  return {
    slug: i.slug,
    section: 'integrations',
    coach: true,
    stage: move ? 'bottom' : 'mid',
    linkLabel: i.name,
    title: move ? `Move from ${i.name} to CalBudge Pro: Export and Import Your Clients | CalBudge` : `CalBudge Pro + ${i.name} Integration for Coaches | CalBudge`,
    description: move
      ? `How to export your clients from ${i.name} and move them to CalBudge Pro with the free move-in tool: the steps, what comes across and what stays behind.`
      : `Connect ${i.name} to CalBudge Pro: ${i.brings.slice(0, 90)}, next to each client’s check-ins and payments.`,
    h1,
    dek: move ? `The export steps, what comes across and what stays behind in ${i.name}.` : `What comes in from ${i.name}, and what you can do with it.`,
    ogTitle: h1,
    ogSubtitle: KIND_LABEL[i.kind],
    published: '2027-01-01',
    readMinutes: 2,
    shortAnswer: short,
    body,
    faqs: [],
    related: move ? ['best-apps-for-online-fitness-coaches', 'crm-for-personal-trainers'] : ['how-to-track-client-progress-online-coaching', 'client-retention-strategies-for-personal-trainers'],
    calculator: { path: '/pro#demo-try', label: 'Watch the CalBudge Pro demo' },
  };
}

const INDEX: Article = {
  slug: 'integrations',
  section: 'root',
  coach: true,
  indexOf: 'integrations',
  stage: 'mid',
  linkLabel: 'CalBudge Pro integrations',
  title: 'CalBudge Pro Integrations: Trainerize, Wearables, Food Trackers, Stripe and More | CalBudge',
  description: 'Every app CalBudge Pro connects to: move from Trainerize, TrueCoach or Everfit, sync Garmin, Oura, WHOOP and Apple Watch, food logs from MyFitnessPal, and payments via Stripe and PayPal.',
  h1: 'CalBudge Pro integrations',
  dek: 'The apps CalBudge Pro connects to: where your clients come from, what they wear, what they log and how they pay.',
  ogTitle: 'CalBudge Pro integrations',
  ogSubtitle: 'Move-in, wearables, food trackers, payments',
  published: '2027-01-01',
  readMinutes: 1,
  shortAnswer: `CalBudge Pro connects to ${INTEGRATIONS.length} apps and services: a free move-in tool for Trainerize, TrueCoach, Everfit and others, wearables like Garmin, Oura and WHOOP, food trackers like MyFitnessPal, payments through Stripe, PayPal and Revolut Pay, and your email and calendar. It opens in February 2027.`,
  body: [],
  faqs: [],
  related: [],
  calculator: { path: '/pro#demo-try', label: 'Watch the CalBudge Pro demo' },
};

export const INTEGRATION_PAGES: Article[] = [INDEX, ...INTEGRATIONS.map(page)];
