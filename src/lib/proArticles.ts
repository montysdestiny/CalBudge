// CalBudge Pro launch articles. Written to the content-skills / claude-blog /
// article-writing rules: answer first, specifics over adjectives, no invented
// numbers or customers. Every feature named exists in the Pro build
// (enterprise/TODO.md). Anything that needs a service we don't pay for yet
// (Terra: Garmin, Samsung, live MyFitnessPal sync) is left out on purpose.

import type { Article } from '@/lib/articles';

const PRO_CTA = { path: '/pro', label: 'Get early access to CalBudge Pro' };

export const PRO_ARTICLES: Article[] = [
  {
    slug: 'what-is-calbudge-pro',
    linkLabel: 'What is CalBudge Pro?',
    title: 'What Is CalBudge Pro? The Coaching App for Trainers and Nutrition Coaches | CalBudge',
    description:
      'CalBudge Pro is a coaching app and CRM for personal trainers and nutrition coaches: clients, plans, check-ins, bookings, payments and follow-up emails in one place.',
    h1: 'What is CalBudge Pro?',
    dek: 'The coaching app built on the CalBudge calculator: one place for clients, plans, check-ins, bookings, payments and the emails that bring clients in.',
    ogTitle: 'What is CalBudge Pro?',
    ogSubtitle: 'The coaching app for trainers and nutrition coaches',
    published: '2026-12-22',
    readMinutes: 5,
    pro: true,
    shortAnswer:
      'CalBudge Pro is a web app for personal trainers and nutrition coaches. It keeps every client’s targets, plans, check-ins, health data and payments on one page, sends forms and plans to clients as links, and runs your follow-up emails with AI agents you approve. There is a free plan for your first 3 paying clients. The demo opens to the early-access list in February 2027.',
    body: [
      { h2: 'Who it is for' },
      {
        p: 'Coaches who sell 1-to-1 coaching, online or in person, alone or in a team of up to 12. If you work out a client’s calories and macros, write their plan, check in every week and take a monthly payment, Pro is built around that loop.',
      },
      {
        p: 'It grew out of the free [bulk calculator for coaches](/coaches), which works out targets for a whole client list from one spreadsheet. Pro picks up where that stops: the plans, check-ins and payments the numbers feed into.',
      },
      { h2: 'What a week looks like in it' },
      {
        list: [
          'Monday: a new lead fills in your sign-up page. They land on your prospects board, and a follow-up email is drafted for you to approve.',
          'Tuesday: they book a call. You approve the request in the inbox and it goes on your calendar, with the clash check done for you.',
          'Wednesday: they sign up. Their onboarding form goes out by WhatsApp, and the answers fill in their record: height, weight, training days, food preferences.',
          'Thursday: you set their targets (the same maths as the free calculator), build a meal and training plan from a template, and send both as one link.',
          'Sunday: their check-in form arrives with steps and sleep from their Oura ring. Their payment link was paid on Friday, so there is nothing to chase.',
        ],
      },
      { h2: 'What it replaces' },
      {
        table: {
          columns: ['Job', 'What coaches often use', 'In CalBudge Pro'],
          rows: [
            ['Client records', 'A spreadsheet per client', 'One record with every change kept'],
            ['Meal and training plans', 'PDFs or Google Docs', 'Plans from templates, sent as a link'],
            ['Check-ins', 'Google Forms, then copying answers', 'Forms that fill in the record'],
            ['Booking calls', 'A separate booking link', 'Requests approved from the inbox'],
            ['Payments', 'Payment links and reminders by text', 'Links in 28 currencies, late payers listed'],
            ['Follow-ups and newsletters', 'A separate email tool', 'Sequences and AI email agents'],
          ],
          caption: 'The middle column is a typical setup, not a survey result.',
        },
      },
      { h2: 'What it costs' },
      {
        p: 'There is a free plan for your first 3 paying clients, with unlimited leads and prospects. Paid plans add AI and more clients, and only clients who have signed and are paying count toward the limit. CalBudge takes 0% of what your clients pay you; Stripe, PayPal, Revolut and Skrill still charge their own processing fee.',
      },
      { h2: 'What it does not do' },
      {
        list: [
          'There is no client app to install. Clients get links by email, WhatsApp, Telegram or text.',
          'Live sync with Garmin and Samsung watches is not included at launch. Apple Health exports and CSV files from any app work from day one.',
          'It does not give medical advice. Supplements and bloodwork are recorded by the coach, who stays responsible for them.',
        ],
      },
    ],
    faqs: [
      { q: 'Is CalBudge Pro the same as the free calculator?', a: 'No. The calculator stays free with no sign-up. Pro is a separate app for coaches that uses the same formulas for client targets.' },
      { q: 'Can I bring my existing clients?', a: 'Yes. Import them from a spreadsheet or CSV. Clients with missing details get an onboarding form automatically, and their answers fill in the gaps.' },
      { q: 'Which languages does it support?', a: 'English, Spanish, French, German, Italian, Portuguese and Greek.' },
    ],
    calculator: PRO_CTA,
    related: ['calbudge-pro-features', 'agentic-ai-for-coaches', 'how-to-calculate-macros-for-clients'],
  },
  {
    slug: 'agentic-ai-for-coaches',
    linkLabel: 'Agentic AI for coaches',
    title: 'Agentic AI for Coaches: AI That Does the Follow-Up, Not Just the Chat | CalBudge',
    description:
      'What agentic AI means for personal trainers and nutrition coaches, what CalBudge Pro’s agents actually do, and the limits that keep the coach in charge.',
    h1: 'Agentic AI for coaches: what it does and where it stops',
    dek: 'Most AI in coaching software answers when you ask. An agent finishes a job: it writes the follow-up, checks it against your rules and puts it in your outbox.',
    ogTitle: 'Agentic AI for coaches',
    ogSubtitle: 'AI that does the follow-up, with the coach in charge',
    published: '2026-12-22',
    updated: '2026-12-26',
    readMinutes: 6,
    pro: true,
    shortAnswer:
      'Agentic AI is AI that carries out a task from start to finish, such as writing and sending a follow-up email to every lead who went quiet this week, instead of answering one question at a time. In CalBudge Pro, agents run follow-up and newsletter emails within daily limits you set, a Copilot answers questions from your client data, and every email waits in an approval outbox until you approve it.',
    body: [
      { h2: 'Assistant or agent: the practical difference' },
      {
        p: 'An assistant waits for a prompt. You type “write a check-in reminder for Sam”, copy the answer, paste it into WhatsApp and send it. You did four of the five steps.',
      },
      {
        p: 'An agent is given the job once: “every Monday, email leads who haven’t replied in 7 days.” It finds those leads, writes each email from what it knows about them, checks it against your limits and queues it. Your step is reading the outbox and pressing approve, editing or skipping. Nothing goes out until you do.',
      },
      { h2: 'What the agents in CalBudge Pro do' },
      {
        list: [
          'Email agents write follow-up sequences and newsletters for you to approve, started by events on your pipeline: a new lead, a consultation booked, a lead marked lost, a client signed or finished.',
          'The Copilot answers questions from your own client data, such as “who missed two check-ins this month?” or “how has Ana’s weight moved since October?”',
          'The Copilot edits your onboarding forms and sign-up pages when you describe the change in a sentence.',
          'AI insights and meal reviews flag things worth a look, such as logged intake that doesn’t match the scale over 3 weeks.',
          'If you already use Claude, ChatGPT or Cursor, you can connect them to your CalBudge data with a key (an MCP connection) and ask questions there.',
        ],
      },
      { h2: 'The limits that keep you in charge' },
      {
        list: [
          'Every agent has a daily email cap, and each plan has a monthly AI budget that can’t be exceeded by accident.',
          'Every outgoing email waits in an approval outbox, where you approve, edit or skip it. Reminders, scheduled forms and payment reminders to clients wait for your OK too.',
          'Agents don’t change plans, prices or targets. Those stay with the coach.',
          'Cycle tracking and bloodwork are never sent to an AI model.',
          'The free plan has no AI at all. A rule-based engine still flags missed check-ins and stalled progress.',
        ],
      },
      { h2: 'Where AI is the wrong tool' },
      {
        p: 'Deciding a client’s calories, changing their training after an injury, or answering a client who is upset: these need the coach. CalBudge Pro calculates targets with published formulas (Mifflin-St Jeor and Katch-McArdle), not with a language model, and leaves the judgement calls to you.',
      },
      { h2: 'Why this matters for a small coaching business' },
      {
        p: 'The work agents take on is the work that slips first when you are busy: the follow-up to the lead from last Tuesday, the reminder to the client who went quiet, the monthly newsletter you meant to send. Those are also the jobs that bring in and keep paying clients.',
      },
    ],
    faqs: [
      { q: 'Will the AI message my clients without me knowing?', a: 'No. Every email an agent writes, and every automated reminder or form, waits in your outbox until you approve it, and every send is logged.' },
      { q: 'Which AI model does CalBudge Pro use?', a: 'Claude, made by Anthropic, for the Copilot, insights and email agents. Each plan has a monthly AI budget, shown as credits.' },
      { q: 'Is AI included on the free plan?', a: 'No. The free plan uses the rule-based insights engine. AI features start on the paid plans.' },
    ],
    calculator: PRO_CTA,
    related: ['what-is-calbudge-pro', 'calbudge-pro-features', 'best-macro-calculator-for-personal-trainers'],
  },
  {
    slug: 'calbudge-pro-features',
    linkLabel: 'CalBudge Pro features',
    title: 'CalBudge Pro Features: Everything in the Coaching App | CalBudge',
    description:
      'Every CalBudge Pro feature for coaches: client records with history, nutrition and training plans, check-ins, wearables, onboarding forms, booking, payments, sign-up pages and AI agents.',
    h1: 'CalBudge Pro features: the full list',
    dek: 'What’s in the coaching app, area by area, and what each part replaces.',
    ogTitle: 'CalBudge Pro features',
    ogSubtitle: 'Everything in the coaching app',
    published: '2026-12-22',
    readMinutes: 6,
    pro: true,
    shortAnswer:
      'CalBudge Pro covers client records with full history, nutrition and training plans, an exercise library, check-ins and wearable data, onboarding forms, an inbox and calendar for bookings, client payments with 0% CalBudge fee, sign-up pages, email follow-ups and AI agents. It runs in 7 languages, and clients need nothing installed.',
    body: [
      { h2: 'Clients' },
      {
        list: [
          'One record per client: targets, plans, check-ins, health data, payments and notes.',
          'Full history: every earlier plan and import is kept, so you can compare two dates or restore an old plan.',
          'A health and consistency score per client, and a dashboard that groups what needs attention by client.',
          'Team seats on paid plans (up to 12 coaches), with clients assigned per coach.',
        ],
      },
      { h2: 'Nutrition' },
      {
        list: [
          'Calorie and macro targets with Mifflin-St Jeor or Katch-McArdle, as full coaching or macros only.',
          'Meal plans from templates, grocery lists and a recipe library.',
          'A supplements list in the Nutrition tab, with rules for the EU, Greece, the UK, the US, Canada and Australia/New Zealand.',
          'Food logs from MyFitnessPal, Cronometer, MacroFactor or Cal AI through CSV files or an Apple Health export.',
        ],
      },
      { h2: 'Training' },
      {
        list: [
          'Training plans and templates, with personal records updated as sessions come in.',
          'A library of 897 exercises with photos and steps, plus your own video for any exercise.',
          'Workout imports from Strong, Hevy and FitNotes, or any CSV, PDF or pasted text.',
        ],
      },
      { h2: 'Check-ins and health data' },
      {
        list: [
          'Weekly check-in forms, with steps and sleep filled in from the client’s device.',
          'A Health tab with steps, active calories, resting heart rate, HRV, sleep, weight, body fat and VO2 max.',
          'Direct connections to Oura, WHOOP, Withings and Fitbit, and Apple Health export imports.',
          'Bloodwork, with lab reports read from PDF or CSV on our own server.',
        ],
      },
      { h2: 'Onboarding' },
      {
        list: [
          'Three starter forms, your own saved forms, and Copilot edits in plain language.',
          'Send by email, WhatsApp, Telegram, text or link. Answers fill in the record, with checks for impossible values.',
          'Imported clients with missing details get the form automatically.',
        ],
      },
      { h2: 'Inbox, calendar and messages' },
      {
        list: [
          'Booking requests in one inbox: approve and the call goes on the right coach’s calendar, with a clash check.',
          'Gmail and Outlook mail and calendar connections.',
          'Messages to clients by email, WhatsApp, Telegram or text, each one logged.',
        ],
      },
      { h2: 'Payments and finance' },
      {
        list: [
          'Payment links through Stripe, PayPal, Revolut Pay or Skrill, in 28 currencies.',
          '0% CalBudge fee on what clients pay. The payment provider’s own fee still applies.',
          'A finance page with revenue, recurring income, outstanding payments and who is late.',
        ],
      },
      { h2: 'Getting new clients' },
      {
        list: [
          'A prospects board with lead sources, reasons for lost leads and pipeline analytics.',
          'Five ready-made sign-up pages, or your own, with visits, sign-ups and paying clients tracked per page without cookies.',
          'Follow-up sequences and newsletters, with AI email agents and an approval outbox.',
        ],
      },
      { h2: 'Data, privacy and branding' },
      {
        list: [
          'Your name, logo and colour on forms, sign-up pages, messages and payment pages.',
          'CSV export for every area, plus a full export of your account.',
          'A HIPAA mode with a 15-minute idle sign-out and an audit log of every record viewed.',
          'Hosting in Frankfurt, in the EU.',
        ],
      },
    ],
    faqs: [
      { q: 'Do clients need an app?', a: 'No. Everything reaches clients as a link. That also means nothing runs on their watch or phone in the background.' },
      { q: 'Can I try it before launch?', a: 'Yes. People on the early-access list get the demo first, in February 2027.' },
      { q: 'Does CalBudge Pro work for a gym with several coaches?', a: 'Yes. Studio includes 10 coach seats and can add 2 more, with each client assigned to a coach and views per coach.' },
    ],
    calculator: PRO_CTA,
    related: ['what-is-calbudge-pro', 'agentic-ai-for-coaches', 'how-to-calculate-macros-for-clients'],
  },
];
