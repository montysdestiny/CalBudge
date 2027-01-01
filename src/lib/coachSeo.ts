import type { Article, HubId } from '@/lib/articles';

// Coach (B2B) SEO content, built from the SEO section of the strategy board (Miro, Jan 2027):
//   Inbound  -> article pages on CalBudge, by offer/search intent, grouped into 3 hubs:
//               Hub 1 CRM, Hub 2 Client data, Hub 3 Payment tracking (several articles per hub)
//            -> competitor comparison on cost, effectiveness and reliability
//   Tools and templates as landing pages (kept up to date, aim for weekly):
//               tools: revenue calculator, fitness ICP generator, multi-client TDEE tool (/coaches),
//               email generator. Shareable, email to save the result, audit which perform and cut the rest.
//               templates: finance tracker, multi-client data sheet, onboarding form, payment funnel, calendar.
//            -> a CTA to the matching CalBudge Pro tool -> the demo -> the payment funnel.
//   Article format: backlinks + top-of-page CTA, title with a CTA that follows the page, TL;DR, article,
//               demo, funnel (src/components/Article.tsx renders it for every `coach` page).
// Keyword research and the topic list: marketing/seo/keywords.md (outside this public repo).
//
// Honesty rules (same as the Pro sales pages): CalBudge Pro isn't out yet, so every Pro feature is
// "coming in CalBudge Pro" and the CTA is early access. Quotes are word for word from public posts,
// labelled "what a coach wrote online", never as reviews. Competitor facts come from their public pricing
// pages (lib/proSales.ts COMPARE, checked 29 Dec 2026, and the tier prices below); re-check every few months.

export const PUB = '2027-01-01';
export const DEMO = { path: '/pro#demo-try', label: 'Watch the CalBudge Pro demo' };

export function coach(a: Omit<Article, 'coach' | 'published' | 'faqs' | 'related'> & Partial<Pick<Article, 'faqs' | 'related'>>): Article {
  return { coach: true, published: PUB, faqs: [], related: [], ...a };
}

// ---------------------------------------------------------------- hubs

export const HUBS: Record<HubId, { slug: string; name: string; blurb: string }> = {
  crm: { slug: 'coaching-crm', name: 'Leads and clients (CRM)', blurb: 'Keep leads warm, keep clients from going quiet, and know who needs a message today.' },
  'client-data': { slug: 'client-data-for-coaches', name: 'Client data', blurb: 'Check-ins, progress and wearable data in one record per client, instead of eight apps.' },
  payments: { slug: 'coaching-payment-tracking', name: 'Payment tracking', blurb: 'Who paid, who’s late and what you earned, without a spreadsheet at the end of the month.' },
};

const hubPages: Article[] = [
  coach({
    slug: HUBS.crm.slug,
    hubOf: 'crm',
    linkLabel: 'CRM for coaches',
    title: 'CRM for Personal Trainers and Online Coaches: Guides and Free Tools | CalBudge',
    description: 'Guides, templates and free tools for managing leads and clients as a personal trainer or online coach: follow-ups, retention and knowing who to message today.',
    h1: 'Leads and clients: the coach’s CRM hub',
    dek: 'How to keep leads warm and clients from quietly dropping off, with templates and free tools you can use today.',
    ogTitle: 'The coach’s CRM hub',
    ogSubtitle: 'Leads, follow-ups and client retention',
    readMinutes: 2,
    stage: 'mid',
    shortAnswer:
      'A CRM for a coach is a list of every lead and client with what happens next: who to follow up, who hasn’t checked in, who’s due to renew. You can run one in a spreadsheet to start. The guides below show how, and the free tools do the fiddly parts.',
    body: [
      { p: 'Coaches don’t lose clients overnight. The messages get shorter, a check-in gets skipped, and by the time you notice, they’ve gone. A CRM, even a simple one, is how you notice in week 3 instead of week 6.' },
      { p: 'Start with the guides, grab a template, and use the free tools. Each page links to the next.' },
    ],
    calculator: DEMO,
  }),
  coach({
    slug: HUBS['client-data'].slug,
    hubOf: 'client-data',
    linkLabel: 'Client data for coaches',
    title: 'Client Data for Coaches: Tracking Progress, Check-Ins and Wearables | CalBudge',
    description: 'Guides and templates for tracking client progress as a coach: check-in forms, progress spreadsheets, wearable data and what to actually look at each week.',
    h1: 'Client data: the coach’s tracking hub',
    dek: 'Check-ins, progress and wearable data in one place per client, and what to look at each week.',
    ogTitle: 'The coach’s client data hub',
    ogSubtitle: 'Check-ins, progress and wearables',
    readMinutes: 2,
    stage: 'mid',
    shortAnswer:
      'Keep one record per client with their check-ins, weight trend, training and (if they wear one) their watch or ring data. Review it on a fixed day with the same few questions. The guides below show what to track, and the templates give you a ready sheet and check-in form.',
    body: [
      { p: 'One coach wrote online that their week was “trying to remember what 8 different people did last Tuesday.” The fix isn’t more data. It’s the same data, in the same place, every week.' },
    ],
    calculator: DEMO,
  }),
  coach({
    slug: HUBS.payments.slug,
    hubOf: 'payments',
    linkLabel: 'Payment tracking for coaches',
    title: 'Payment Tracking for Personal Trainers: Guides, Templates and Tools | CalBudge',
    description: 'How personal trainers and online coaches track client payments, chase late ones politely and see what they actually earn, with free templates and an income calculator.',
    h1: 'Payments: the coach’s money hub',
    dek: 'Who paid, who’s late and what you actually earn, without a spreadsheet marathon at the end of the month.',
    ogTitle: 'The coach’s payment hub',
    ogSubtitle: 'Tracking, chasing and income',
    readMinutes: 2,
    stage: 'mid',
    shortAnswer:
      'List every client with their price, due date and whether they’ve paid, check it on the same day each week, and send a short, polite reminder the day a payment is late. The guides below have the wording, the templates have the tracker, and the income calculator shows what your client list is really worth.',
    body: [
      { p: 'A coach wrote online: “I’m finding myself energetically drained from chasing payments, reminders and cancellations.” Most of that drain is not knowing who owes what. Fix the list first, and the chasing gets short.' },
    ],
    calculator: { path: '/tools/personal-trainer-income-calculator', label: 'Open the income calculator' },
  }),
];

// ---------------------------------------------------------------- hub articles

const hubArticles: Article[] = [
  // Hub 1 CRM
  coach({
    slug: 'client-retention-strategies-for-personal-trainers',
    hub: 'crm',
    stage: 'top',
    linkLabel: 'Client retention for personal trainers',
    title: 'Client Retention Strategies for Personal Trainers: Catch Them Before They Go Quiet | CalBudge',
    description: 'Clients rarely quit out loud. They go quiet. Six client retention strategies for personal trainers and online coaches, with the early signs to watch and what to send.',
    h1: 'Client retention for personal trainers: catch them before they go quiet',
    dek: 'Clients rarely quit out loud. The check-ins get shorter, then stop. Here’s how to spot it in week 3, not week 6.',
    ogTitle: 'Catch clients before they go quiet',
    ogSubtitle: 'Retention strategies for personal trainers',
    readMinutes: 5,
    shortAnswer:
      'Most clients don’t quit, they drift: shorter check-ins, a missed week, slower replies. Retention is noticing that drift early and reaching out personally before they decide to leave. Watch check-in length, adherence and reply time every week, and message anyone who slips on two of the three.',
    body: [
      { h2: 'Why clients leave (it’s rarely the programme)' },
      { p: 'Coaches often blame price or results. But the pattern in coaches’ own posts is quieter. Week 1, every check-in is on time. Week 3, it’s shorter. Week 5, nothing. One coach wrote online: “i coached a client for 6 weeks before i realized i was losing her between sessions.”' },
      { p: 'Another, after “a few hundred clients”, put the timing exactly: “the actual work happens in the gaps between them, the random tuesday three weeks in when nothing’s wrong but nothing’s pulling forward either, and if nobody shows up for that moment the habit doesn’t survive.” Their conclusion: “**motivation is a terrible predictor of retention.**”' },
      { p: 'By the time a client says they’re leaving, the decision was made weeks ago. **Retention happens in the weeks before the cancel email**, not after it.' },
      { h2: 'The three early signs' },
      { list: [
        '**Check-ins getting shorter.** Three lines where there used to be ten.',
        '**Adherence slipping.** Fewer logged workouts, meals or steps than their usual.',
        '**Slower replies.** A day turns into three.',
      ] },
      { p: 'One sign is a bad week. **Two signs at once is a client at risk.** That’s your cue to message them yourself, today.' },
      { h2: 'Seven retention strategies that work' },
      { list: [
        '**Review everyone on a fixed day.** Same day, same three signs. It takes minutes with a simple tracker ([free template](/templates/client-tracking-spreadsheet)).',
        '**Send a personal note, not a reminder.** “Saw last week was busy. What got in the way?” beats “Don’t forget your check-in!”',
        '**Add one midweek touch.** A coach wrote online: “What worked better was a simple text checkin, just me sending a oneliner midweek.” It covers the gap between weekly check-ins, where clients drift.',
        '**Shrink the ask.** If they’re struggling, cut the plan to one habit for a week. A small win restarts momentum.',
        '**Show progress they can’t see.** Trend lines over 6 to 8 weeks, not this week’s scale number.',
        '**Plan the renewal conversation early.** Talk about the next block two weeks before the current one ends.',
        '**Ask the ones who leave why.** One short question. Patterns show up after three or four answers.',
      ] },
      { tip: 'Not sure what to write? The [free client email generator](/tools/client-email-generator) has a “went quiet” message you can edit and send.' },
      { h2: 'Keeping track without extra admin' },
      { p: 'A spreadsheet works up to a point. Past 15 or 20 clients, the weekly review is the first thing to slip, which is exactly when you need it. As one coach admitted: “i was dropping the ball on check-ins when i was tired or busy.” That’s the job we’re building CalBudge Pro for: **one list of who’s gone quiet, whose adherence is dropping and who’s stalled**, so you message them in week 3. It’s coming soon. You can watch the demo below.' },
    ],
    faqs: [
      { q: 'What is a good client retention rate for a personal trainer?', a: 'There’s no reliable industry-wide figure, and it varies with the offer (a 12-week programme ends by design). Track your own: of the clients active at the start of a month, how many are still active at the end. Then work on making that number go up.' },
      { q: 'How often should I check in with clients?', a: 'Weekly is the common rhythm for online coaching: one structured check-in plus quick replies in between. What matters more is reviewing every client on the same day, so nobody slips through.' },
    ],
    related: ['crm-for-personal-trainers', 'how-to-track-client-progress-online-coaching', 'client-check-in-form-questions'],
    calculator: DEMO,
  }),
  coach({
    slug: 'crm-for-personal-trainers',
    hub: 'crm',
    stage: 'mid',
    linkLabel: 'CRM for personal trainers',
    title: 'CRM for Personal Trainers: What It Should Actually Do (and a Free Way to Start) | CalBudge',
    description: 'What a CRM for personal trainers and online fitness coaches needs to do: leads, follow-ups, client status and payments. How to run one in a spreadsheet, and when to move on.',
    h1: 'CRM for personal trainers: what it should actually do',
    dek: 'You don’t need sales software built for car dealers. You need one list that tells you who to message today.',
    ogTitle: 'CRM for personal trainers',
    ogSubtitle: 'What it should do, and a free way to start',
    readMinutes: 5,
    shortAnswer:
      'A personal trainer’s CRM needs four things: every lead with a next step and a date, every client with their status (active, at risk, renewing), their payment status, and a daily list of who to contact. Start in a spreadsheet. Move to software when the weekly review starts slipping, usually around 15 to 20 clients.',
    body: [
      { h2: 'Why generic CRMs feel wrong for coaches' },
      { p: 'Most CRMs are built for sales teams: deals, pipelines, quotas. A coach’s “deal” doesn’t end at the sale. It starts there. You need to know who’s paying, who’s checking in and who’s drifting, not just who signed.' },
      { p: 'As one coach wrote online: “I’m 100% hitting my ceiling with admin and follow-ups.” Another described the usual setup: “I’m an online PT who’s finally outgrown my messy combo of Google Sheets, WhatsApp, PDFs and random apps.” The point of a CRM is to replace that combo, not add another app to update.' },
      { p: 'A fair warning from a coach who’s seen it go wrong: “coaching CRMs are a tax on coaches who haven’t figured out what they actually need.” So **decide what the CRM must tell you before you pick one.** That’s the list below.' },
      { h2: 'The four things it must do' },
      { list: [
        '**Leads with a next step.** Name, where they came from, what you last said, and the date you’ll follow up.',
        '**Client status.** Active, at risk, renewing or paused, updated weekly.',
        '**Payments next to the person.** Paid, due or late, right there, not in a separate app.',
        '**Today’s list.** Who to message today, and why. If it can’t tell you that, it’s just a contact book.',
      ] },
      { h2: 'Start with a spreadsheet' },
      { p: 'One tab for leads, one for clients, one row each. Columns: name, stage, last contact, next step, next date, payment status. Sort by “next date” every morning. The [free client tracking spreadsheet](/templates/client-tracking-spreadsheet) and [sales and payment funnel tracker](/templates/coaching-sales-and-payment-funnel-tracker) are ready to copy.' },
      { h2: 'When to move on from the spreadsheet' },
      { list: [
        'You miss a follow-up you meant to send.',
        'You find out a client was unhappy only when they cancel.',
        'You spend more than an hour a week updating the sheet.',
      ] },
      { p: 'Coaching apps like Trainerize, TrueCoach and Everfit handle programmes and check-ins well; lead follow-ups and payments are usually separate tools or add-ons ([compared here](/guides/best-apps-for-online-fitness-coaches)). **CalBudge Pro puts leads, clients, check-ins and payments on one list**, and drafts the follow-ups for you to approve. It’s coming soon; founding coaches get the demo first.' },
    ],
    faqs: [
      { q: 'Do personal trainers need a CRM?', a: 'Once you have more than a handful of leads and clients, yes, even if it’s a spreadsheet. The cost of not having one is missed follow-ups and clients you notice leaving too late.' },
      { q: 'Is a free CRM like HubSpot good for personal trainers?', a: 'It can hold contacts and deals, but it doesn’t know about check-ins, adherence or client payments, so you end up keeping those somewhere else. Many coaches find a simple sheet closer to how they work.' },
    ],
    related: ['client-retention-strategies-for-personal-trainers', 'how-to-track-client-payments-personal-trainer', 'best-apps-for-online-fitness-coaches'],
    calculator: DEMO,
  }),

  // Hub 2 Client data
  coach({
    slug: 'how-to-track-client-progress-online-coaching',
    hub: 'client-data',
    stage: 'top',
    linkLabel: 'How to track client progress',
    title: 'How to Track Client Progress as an Online Coach (What to Measure Each Week) | CalBudge',
    description: 'The best way to track client progress in online coaching: what to measure weekly, how to read trends instead of single weigh-ins, and a free tracking template.',
    h1: 'How to track client progress as an online coach',
    dek: 'What to measure each week, how to read it, and how to stop piecing it together from five apps.',
    ogTitle: 'How to track client progress',
    ogSubtitle: 'What to measure each week, and how to read it',
    readMinutes: 5,
    shortAnswer:
      'Track a small, fixed set every week: average bodyweight (not one weigh-in), adherence to the plan, training performance on a few key lifts, and how the client feels (energy, sleep, hunger). Look at 4-week trends, not single weeks, and review every client on the same day.',
    body: [
      { h2: 'Measure less, but the same way every week' },
      { p: 'The usual problem isn’t too little data. It’s data in too many places. One coach, looking for a better setup, wrote that they “don’t want to be piecing everything together from WhatsApp and spreadsheets.” Pick a short list and keep it the same for everyone.' },
      { p: 'Scale makes it worse. A coach with wearable clients wrote: “At 30+ clients I can’t manually look at each client’s HR data across the week.” What they wanted was something they could “**scan in 5 minutes per client per week**.” Use that as your target: if your review takes longer, you’re tracking too much or in too many places.' },
      { h2: 'The weekly set' },
      { table: {
        columns: ['What', 'How', 'Why'],
        rows: [
          ['Bodyweight', 'Daily weigh-ins, use the 7-day average', 'One weigh-in swings by 1 to 2 kg with water and food'],
          ['Adherence', 'Days on plan out of 7 (training, nutrition, steps)', 'Explains most stalls before you change the plan'],
          ['Performance', '2 or 3 key lifts or sessions', 'Shows progress when the scale doesn’t'],
          ['How they feel', 'Energy, sleep, hunger, stress, 1 to 5 each', 'Early warning for burnout or a plan that’s too hard'],
          ['Measurements or photos', 'Every 2 to 4 weeks', 'Body change that the scale hides'],
        ],
      } },
      { h2: 'Read trends, not weeks' },
      { p: 'Compare this week’s averages with four weeks ago. A stall is **three weeks with no change in the average** at good adherence. Anything shorter is noise, and changing the plan on noise is how clients lose trust.' },
      { p: 'Then show the client the trend. A coach put it well: “‘Trust the process’ is much less convincing than showing someone that their squat has increased by 20kg.” **Send one progress number a month** (a lift, a waist measurement, the 4-week weight average), even when the scale is flat.' },
      { p: 'If the client wears a watch or ring, steps, sleep and resting heart rate add context: a bad week of sleep often explains a bad week of everything else.' },
      { tip: 'Use the [free client tracking spreadsheet](/templates/client-tracking-spreadsheet) for the weekly set, and the [check-in form questions](/guides/client-check-in-form-questions) to collect it.' },
      { h2: 'When one sheet isn’t enough' },
      { p: 'With many clients, the tracking is easy; **the reviewing is what slips**. CalBudge Pro will put each client’s check-ins, weight trend, training and wearable data on one page, with the ones who need you at the top. It’s coming soon. The demo below shows how it will work.' },
    ],
    faqs: [
      { q: 'How often should online coaching clients weigh in?', a: 'Daily weigh-ins averaged over the week give the most reliable trend. If daily weighing causes stress for a client, two or three a week at the same time of day works too.' },
      { q: 'What is the best app to track client progress?', a: 'Any tool that keeps the same weekly measurements in one place per client works. Start with a spreadsheet; coaching apps help once you have more clients to review each week.' },
    ],
    related: ['client-check-in-form-questions', 'client-retention-strategies-for-personal-trainers', 'how-to-calculate-macros-for-clients'],
    calculator: DEMO,
  }),
  coach({
    slug: 'client-check-in-form-questions',
    hub: 'client-data',
    stage: 'mid',
    linkLabel: 'Client check-in form questions',
    title: 'Client Check-In Form for Personal Trainers: 12 Questions to Ask Every Week | CalBudge',
    description: 'A weekly client check-in form for personal trainers and online coaches: the 12 questions worth asking, how to keep it under 3 minutes, and a free template.',
    h1: 'The weekly client check-in form: 12 questions worth asking',
    dek: 'Short enough that clients fill it in, specific enough that you can act on it.',
    ogTitle: 'The weekly check-in form',
    ogSubtitle: '12 questions for personal trainers',
    readMinutes: 4,
    shortAnswer:
      'A good weekly check-in takes the client under 3 minutes: average weight, days on plan, one training highlight, energy, sleep, hunger and stress on a 1-to-5 scale, the biggest win, the biggest obstacle, and one question for you. Same questions every week, so you can compare.',
    body: [
      { h2: 'Why short forms get better answers' },
      { p: 'One coach summed up why this form matters: “The check in is where retention lives.” **A long form gets skipped**, and a skipped check-in is one of the first signs a client is drifting. Keep it to what you’ll actually use, and keep it the same every week so the answers compare.' },
      { p: 'Coaches asking for better software describe the same need: “a dedicated check in feature that updates metrics and pictures.” Whatever you use, make sure the answers land next to the client’s numbers, not in a separate inbox.' },
      { h2: 'The 12 questions' },
      { list: [
        'Average weight this week (or today’s, if they don’t weigh daily).',
        'How many days did you follow your nutrition plan? (0 to 7)',
        'How many planned sessions did you complete?',
        'Average daily steps (from their phone or watch).',
        'Energy this week, 1 to 5.',
        'Sleep quality, 1 to 5.',
        'Hunger, 1 to 5.',
        'Stress, 1 to 5.',
        'Best thing that happened with training or food this week?',
        'What got in the way?',
        'Anything hurting or niggling?',
        'One question for me?',
      ] },
      { h2: 'How to respond' },
      { p: 'Reply to the win first, then the obstacle, then one change for next week. One change, not five. And watch the form itself: **shorter answers week on week are a signal**, even when the numbers look fine.' },
      { tip: 'The [free client intake form](/templates/personal-training-client-intake-form) covers the first conversation; this form covers every week after.' },
      { p: 'In CalBudge Pro, check-in forms will go out on a schedule and the answers will file themselves into the client’s record, next to their data. It’s coming soon.' },
    ],
    related: ['how-to-track-client-progress-online-coaching', 'client-retention-strategies-for-personal-trainers', 'crm-for-personal-trainers'],
    calculator: { path: '/templates/personal-training-client-intake-form', label: 'Get the free intake form' },
  }),

  // Hub 3 Payment tracking
  coach({
    slug: 'how-to-chase-late-payments-personal-trainer',
    hub: 'payments',
    stage: 'top',
    linkLabel: 'How to chase late payments',
    title: 'How to Chase Late Payments as a Personal Trainer (Without Sounding Rude) | CalBudge',
    description: 'How personal trainers and online coaches can chase overdue client payments politely: when to send, what to say on day 1, 3 and 7, and how to stop it happening.',
    h1: 'How to chase late payments without sounding rude',
    dek: 'Every coach has sent “Hey, just checking in on that payment.” Here’s what to send, and when.',
    ogTitle: 'Chase late payments politely',
    ogSubtitle: 'What to send on day 1, 3 and 7',
    readMinutes: 4,
    shortAnswer:
      'Send a short, friendly reminder the day a payment is late, a clearer one on day 3 with the amount and a payment link, and a direct one on day 7 that mentions pausing sessions. Keep it about the payment, not the person. Most late payments are forgotten, not refused.',
    body: [
      { h2: 'Why it feels awkward' },
      { p: 'You coach these people. You know their kids’ names. Asking for money feels like it breaks the relationship. A coach asked online: “How do you remind your clients of the cancellation policy without sounding rude and only about the money?” Another described the other side of it: “Acting as my own debt collector because people ‘forgot’ their invoice for the third time.”' },
      { p: 'The fix is a routine. **When every late payment gets the same messages on the same days, it’s not personal**, it’s just how your business works.' },
      { h2: 'What to send' },
      { table: {
        columns: ['When', 'Tone', 'Example'],
        rows: [
          ['Day 1', 'Friendly', '“Hi Sam, quick one: this month’s payment didn’t come through. Here’s the link in case it slipped: [link]. Thanks!”'],
          ['Day 3', 'Clear', '“Hi Sam, a reminder that €120 for January is still open. You can pay here: [link]. Let me know if anything’s changed.”'],
          ['Day 7', 'Direct', '“Hi Sam, January’s €120 is now a week late. I’ll need to pause our sessions from Monday until it’s settled. Happy to talk if something’s up.”'],
        ],
      } },
      { tip: 'The [free client email generator](/tools/client-email-generator) writes all three with your client’s name, amount and date filled in.' },
      { h2: 'Stop it happening' },
      { list: [
        '**Take payment before the period, not after.** Monthly in advance.',
        '**Use automatic payments** (card on file or direct debit) where you can.',
        '**Put the terms in writing** at onboarding: due date, grace period, what happens when it’s late.',
        '**Check payments on one fixed day a week**, so day 1 is really day 1.',
      ] },
      { p: 'One coach wrote online how they set it up: “I have very clear policies: a 4-month minimum commitment, autopay set up at onboarding, and a contract that explicitly states ghosting isn’t allowed.” **Autopay set up at onboarding** is the part that removes most chasing.' },
      { p: 'CalBudge Pro will track every payment next to the client and draft these reminders for you to approve, with 0% CalBudge fee on what clients pay you (card fees still apply). It’s coming soon; you can see the demo below.' },
    ],
    faqs: [
      { q: 'Should I charge a late fee as a personal trainer?', a: 'You can, if it’s in your written terms from the start. Many coaches find pausing sessions after a set number of days works better than a fee, because it keeps the focus on getting back on track.' },
    ],
    related: ['how-to-track-client-payments-personal-trainer', 'crm-for-personal-trainers', 'client-retention-strategies-for-personal-trainers'],
    calculator: { path: '/tools/client-email-generator', label: 'Write the reminder for me' },
  }),
  coach({
    slug: 'how-to-track-client-payments-personal-trainer',
    hub: 'payments',
    stage: 'mid',
    linkLabel: 'How to track client payments',
    title: 'How to Track Client Payments as a Personal Trainer (Free Template) | CalBudge',
    description: 'A simple system for personal trainers to track client payments, invoices and income: what to record, a weekly routine, and a free finance tracker template.',
    h1: 'How to track client payments as a personal trainer',
    dek: 'One list, one weekly check, and you always know who owes what.',
    ogTitle: 'How to track client payments',
    ogSubtitle: 'A simple system, and a free template',
    readMinutes: 4,
    shortAnswer:
      'Record every client’s price, billing day and payment method, then log each payment against them with the date it arrived. Check the list on one fixed day a week, chase anything late the same day, and total it monthly for income and tax. A spreadsheet is enough to start.',
    body: [
      { h2: 'The problem with month-end tracking' },
      { p: 'A coach wrote online: “I’ve been manually invoicing my clients after manually entering all my sessions into a spreadsheet from my calendar at the end of the month.” By month-end, late payments are already weeks old.' },
      { h2: 'What to record' },
      { list: [
        '**Per client:** price, billing day, payment method, start date.',
        '**Per payment:** date due, date paid, amount, any fee taken by the payment provider.',
        '**Per month:** total received, total outstanding, fees, and software costs.',
      ] },
      { h2: 'The weekly routine' },
      { list: ['Open the tracker on the same day each week.', 'Mark what came in.', 'Send the day-1 reminder to anything late ([wording here](/guides/how-to-chase-late-payments-personal-trainer)).', 'Glance at the month total.'] },
      { tip: 'The [free personal trainer finance tracker](/templates/personal-trainer-finance-tracker) has the columns and monthly totals built in. To see what your client list is worth over a year, try the [income calculator](/tools/personal-trainer-income-calculator).' },
      { h2: 'Watch the fees' },
      { p: 'Some coaching platforms take a percentage of client payments or charge a payments add-on. On €3,000 a month of client payments, a 5% fee is €150 a month, €1,800 a year. Card fees add up too: one coach posted their year’s numbers online, including “Credit Card Processing Fees: $7,071.48 (3.9%)”. **Log the fee on every payment**, or your income looks bigger than it is. CalBudge Pro will take 0% of client payments (card fees still apply). It’s coming soon.' },
      { h2: 'Own your payment account' },
      { p: 'If your coaching app also takes your payments, check what happens when you leave. A coach wrote online: “If I cancel the TrueCoach subscription I know that the Stripe associated with it will be cancelled also, and I will have to find an alternate payment processor for that client.” **Keep payments in an account you own** (your own Stripe or PayPal), and your payment history stays yours for tax time.' },
    ],
    related: ['how-to-chase-late-payments-personal-trainer', 'crm-for-personal-trainers', 'best-apps-for-online-fitness-coaches'],
    calculator: { path: '/templates/personal-trainer-finance-tracker', label: 'Get the free finance tracker' },
  }),
];

// ---------------------------------------------------------------- competitor comparisons (cost, effectiveness, reliability)

// Monthly list prices in USD on monthly billing, before add-ons, from each company's pricing (late 2026).
// CalBudge Pro: the launch prices on /pro (EUR). Re-check every few months and update CHECKED.
const CHECKED = 'January 2027';
const COST_TABLE = {
  columns: ['Clients', 'CalBudge Pro (coming soon)', 'Trainerize', 'TrueCoach', 'Everfit'],
  rows: [
    ['3', '€0 (free plan)', '$25 (Pro, 5 clients)', '$29.98 (Starter, 5)', '$0 (Starter, 5)'],
    ['10', '€29 (Solo, 30)', '$50 (Pro, 15)', '$69.98 (Standard, 20)', '$29 (Pro, 10)'],
    ['25', '€29 (Solo, 30)', '$79 (Pro, 30)', '$164.98 (Pro, 50)', '$75 (Pro, 35)'],
    ['40', '€39 (Solo + 10 × €1)', '$135 (Pro, 50)', '$164.98 (Pro, 50)', '$95 (Pro, 50)'],
  ],
  caption: `Monthly billing, before add-ons. Trainerize, TrueCoach and Everfit in USD as listed on their pricing in late 2026; CalBudge Pro in EUR at its launch prices. Checked ${CHECKED}. Prices change: check each company’s pricing page.`,
};

const EXPORT_LIMITS = {
  columns: ['App', 'What its client export leaves behind'],
  rows: [
    ['Trainerize', 'No bulk export of workout logs, body stats or meal plans'],
    ['TrueCoach', 'Export leaves out goals, private notes, progress photos, nutrition and messages'],
    ['Everfit', 'No documented client export on every account; support can send a CSV'],
  ],
  caption: 'From each app’s own help pages, checked December 2026.',
};

const compareFaqs = [
  { q: 'Is CalBudge Pro available now?', a: 'Coming soon: it opens in February 2027. Founding coaches who join the early-access list get the demo first and keep their launch price for life.' },
  { q: 'Can I move my clients from my current app?', a: 'Yes. CalBudge Pro’s free move-in tool takes the client export from Trainerize, TrueCoach, Everfit, Kahunas, My PT Hub, PT Distinction or a spreadsheet, and sends each client an onboarding form for anything the old app couldn’t export.' },
];

function alternatives(app: 'Trainerize' | 'TrueCoach' | 'Everfit', slug: string, strengths: string, pricing: string, gap: string, voices: string): Article {
  return coach({
    slug,
    hub: 'crm',
    stage: 'bottom',
    linkLabel: `${app} alternatives`,
    title: `${app} Alternatives for Coaches (2027): Cost, Features and Reliability Compared | CalBudge`,
    description: `Looking for a ${app} alternative? ${app}, CalBudge Pro and other coaching apps compared on cost as you grow, what each does well, and what you can take with you if you leave.`,
    h1: `${app} alternatives: cost, features and reliability compared`,
    dek: `Where ${app} is strong, where coaches look elsewhere, and what it costs as your client list grows.`,
    ogTitle: `${app} alternatives`,
    ogSubtitle: 'Cost, features and reliability compared',
    readMinutes: 6,
    shortAnswer: `${app} is a solid, established coaching app: ${strengths} Coaches look for alternatives mostly over price jumps as they add clients and over paying for separate tools for leads and payments. Everfit and Trainerize have free entry plans; CalBudge Pro (opening February 2027) charges €1 per extra client instead of tier jumps and takes 0% of client payments.`,
    body: [
      { h2: 'Where ' + app + ' is strong' },
      { p: `${strengths} It’s live today with apps for your clients, while CalBudge Pro is coming soon. If it works for you and the price is fine, there’s no need to move.` },
      { h2: 'What coaches say about ' + app },
      { p: voices },
      { h2: 'Cost as you grow' },
      { p: pricing },
      { table: COST_TABLE },
      { h2: 'Effectiveness: what each does' },
      { table: {
        columns: ['', 'CalBudge Pro (coming soon)', 'Trainerize', 'TrueCoach', 'Everfit'],
        rows: [
          ['Price as you grow', '€1 per extra client, no tier jumps', 'Client-seat tiers', 'Plan jumps at 5, 20 and 50 clients', 'Price steps per client band'],
          ['Taking client payments', 'Included, 0% CalBudge fee', 'Stripe payments: $10/mo add-on', 'No extra fees listed', 'Payments add-on from $9/mo'],
          ['Free plan', 'Up to 3 paying clients', '1 client', 'None', 'Up to 5 clients'],
          ['Free trial', '14 days, no card', '30 days, no card', '14 days, no card', 'Free trial, no card'],
        ],
        caption: 'Pricing-page facts checked 29 December 2026. Where a competitor is ahead, it says so.',
      } },
      { h2: 'Reliability: can you leave with your data?' },
      { p: 'Reliability isn’t only uptime. It’s whether your client history is yours. ' + gap },
      { table: EXPORT_LIMITS },
      { p: 'Before you commit to any app, export your client list once, on day one, and keep it. That’s your safety net whatever you use.' },
      { h2: 'Which to choose' },
      { list: [
        `**Stay on ${app}** if it does what you need and the next tier doesn’t hurt.`,
        '**Everfit** if you want a free plan for up to 5 clients and don’t mind paying for add-ons later.',
        '**TrueCoach** if you want a focused training app and your client count sits comfortably inside a plan.',
        '**CalBudge Pro** if your week is lost to follow-ups and chasing payments, and you want leads, client data and payments in one place. It opens in February; join early access for the demo first.',
      ] },
    ],
    faqs: compareFaqs,
    related: ['best-apps-for-online-fitness-coaches', 'crm-for-personal-trainers', 'how-to-track-client-payments-personal-trainer'],
    calculator: DEMO,
  });
}

const comparisons: Article[] = [
  coach({
    slug: 'best-apps-for-online-fitness-coaches',
    hub: 'crm',
    stage: 'bottom',
    linkLabel: 'Best apps for online fitness coaches',
    title: 'Best Apps for Online Fitness Coaches (2027): Trainerize vs TrueCoach vs Everfit vs CalBudge Pro | CalBudge',
    description: 'Trainerize, TrueCoach, Everfit and CalBudge Pro compared for online fitness coaches: cost at 3, 10, 25 and 40 clients, what each does best, and what you can export if you leave.',
    h1: 'The best apps for online fitness coaches, compared',
    dek: 'Cost as your client list grows, what each app is best at, and what you can take with you if you leave.',
    ogTitle: 'Best apps for online coaches',
    ogSubtitle: 'Trainerize vs TrueCoach vs Everfit vs CalBudge Pro',
    readMinutes: 7,
    shortAnswer:
      'Trainerize and Everfit are the most complete programme-and-check-in apps, and both have free entry plans. TrueCoach is the simplest, with plan jumps at 5, 20 and 50 clients. CalBudge Pro (opening February 2027) is built around the admin: leads, follow-ups and payments next to client data, at €1 per extra client and 0% of client payments.',
    body: [
      { h2: 'Cost: what you pay as you grow' },
      { p: 'Most coaching apps price in client bands, so the bill jumps when you add the client that crosses a line. At 21 clients, TrueCoach moves from $69.98 to $164.98 a month. A coach described how that feels over a year: “Started at £29/mo, now £58/mo, and the next tier above mine is £95/mo which I’ll probably hit by end of year.” Here’s the monthly cost at four roster sizes.' },
      { table: COST_TABLE },
      { h2: 'Effectiveness: what each is best at' },
      { list: [
        '**Trainerize:** a broad feature set and a branded client app option. Nutrition, payments and video are paid add-ons on most plans.',
        '**TrueCoach:** clean programme delivery and messaging. Fewer extras, simple to run.',
        '**Everfit:** free for up to 5 clients, strong programme builder, add-ons for meal plans, automation and payments.',
        '**CalBudge Pro (coming soon):** leads, client records, check-ins, wearable data and payments in one place, with an AI that drafts follow-ups for you to approve. Coming soon.',
      ] },
      { h2: 'Reliability: can you leave with your data?' },
      { p: 'Check what comes with you before you commit. Here’s what each app’s export leaves behind, from their own help pages.' },
      { table: EXPORT_LIMITS },
      { h2: 'How to choose' },
      { p: 'If your pain is **programming**, pick the app whose workout builder you like most. If your pain is **admin** (chasing payments, following up leads, noticing who’s gone quiet), that’s the gap CalBudge Pro is built for. Its free move-in tool takes the export from any of the apps above.' },
    ],
    faqs: compareFaqs,
    related: ['trainerize-alternatives', 'truecoach-alternatives', 'everfit-alternatives'],
    calculator: DEMO,
  }),
  alternatives('Trainerize', 'trainerize-alternatives',
    'a wide feature set, a branded client app option and integrations with many fitness devices.',
    'Trainerize’s Pro plan starts at $25 a month for 5 clients and steps up through 15, 30 and 50 client seats. Advanced nutrition, Stripe payments and video coaching are separate add-ons on most plans, so the real bill is often higher than the base price.',
    'Trainerize lets you export your client list, but not workout logs, body stats or meal plans in bulk.',
    'Coaches are split. One wrote in an app review that moving to Trainerize was “a day and night difference and huge improvement that every single client of mine commented on.” Another, in 2026: “Trainerize used to be spot on but since they changed the app to a more modern feel it’s been full of bugs, crashes, and service outages.” **Try it on a free trial with two or three real clients** before moving everyone.'),
  alternatives('TrueCoach', 'truecoach-alternatives',
    'a clean, focused app for delivering programmes and messaging clients.',
    'TrueCoach has three published plans: Starter ($29.98 a month, 5 clients), Standard ($69.98, 20) and Pro ($164.98, 50), with custom pricing above that. Going from 20 to 21 clients adds $95 a month.',
    'TrueCoach emails you a CSV of active clients, but the export leaves out goals, private notes, progress photos, nutrition and messages.',
    'The complaints coaches post are mostly about price and lock-in, not the programming. “Now as a coach I have surpassed my current number of client paywall on TrueCoach and have to upgrade.” “Truecoach just raised their price almost 20% without sending out any warning.” And from a business with 300 online clients, who felt they were “basically at TrueCoach’s mercy.” **If you’re near 20 or 50 clients, price the next plan before you sign your next client.**'),
  alternatives('Everfit', 'everfit-alternatives',
    'a generous free plan for up to 5 clients and a strong programme builder.',
    'Everfit is free for 5 clients; Pro starts around $19 to $29 a month and steps up by client band (about $49 at 20, $75 at 35 and $95 at 50). Meal plans, automation and payments are add-ons.',
    'Everfit doesn’t document a client export on every account; if yours doesn’t show one, their support can send a CSV.',
    'Plenty of coaches like it. One wrote in an app review: “I have better client retention than I did before using Everfit because my clients really enjoy the app.” Others on Reddit say “Everfit is always extremely slow to load everything,” and one called it the “lesser evil” of the apps they’d tried. On branding, a coach wrote that clients “still see the EverFit branding underneath your logo” unless you pay for the fully branded app. **Check branding and add-on prices on the pricing page** if either matters to you.'),
];

// ---------------------------------------------------------------- tools (landing pages with a working tool)

const tools: Article[] = [
  coach({
    slug: 'personal-trainer-income-calculator',
    section: 'tools',
    widget: 'revenue',
    hub: 'payments',
    stage: 'top',
    linkLabel: 'Personal trainer income calculator',
    title: 'Personal Trainer Income Calculator: Monthly and Yearly Revenue (Free) | CalBudge',
    description: 'Free income calculator for personal trainers and online coaches: monthly and yearly revenue from your clients and prices, what churn costs you, and what platform fees take.',
    h1: 'Personal trainer income calculator',
    dek: 'What your client list earns in a month and a year, what churn costs, and how much goes on fees.',
    ogTitle: 'Personal trainer income calculator',
    ogSubtitle: 'Monthly and yearly revenue, churn and fees',
    readMinutes: 2,
    shortAnswer:
      'Monthly revenue is clients × average monthly price. Over a year, subtract the clients you lose each month and add the new ones you sign, then take off payment and platform fees. Enter your numbers above for the monthly, yearly and after-fees figures. Share the result with a link.',
    body: [
      { h2: 'How the calculator works' },
      { list: [
        '**Monthly revenue** = active clients × average monthly price.',
        '**Next 12 months:** each month you keep (100% − churn) of clients and add your new clients, then sum the revenue.',
        '**Fees:** your payment provider’s fee plus any percentage your coaching platform takes, on everything clients pay.',
      ] },
      { p: 'Churn is the share of clients who leave each month. If 2 of 20 leave in a month, that’s 10%. Even small changes in churn move yearly income a lot, which is why [retention](/guides/client-retention-strategies-for-personal-trainers) is worth the effort.' },
    ],
    faqs: [
      { q: 'How much do personal trainers make a year?', a: 'It depends almost entirely on client numbers, price and how long clients stay. 20 clients at €150 a month is €3,000 a month before fees; losing 10% a month without replacing them cuts the year by thousands. The calculator shows your own numbers.' },
    ],
    related: ['how-to-track-client-payments-personal-trainer', 'client-retention-strategies-for-personal-trainers', 'how-to-chase-late-payments-personal-trainer'],
    calculator: { path: '/pro#demo-try', label: 'See your real revenue in CalBudge Pro' },
  }),
  coach({
    slug: 'fitness-ideal-client-profile-generator',
    section: 'tools',
    widget: 'icp',
    hub: 'crm',
    stage: 'top',
    linkLabel: 'Fitness ideal client profile generator',
    title: 'Fitness Ideal Client Profile Generator: Define Your Ideal Coaching Client (Free) | CalBudge',
    description: 'Free ideal client profile (ICP) generator for personal trainers and fitness coaches. Answer 6 questions and get your ideal client, where to find them and the words to use.',
    h1: 'Fitness ideal client profile generator',
    dek: 'Six questions, and you get a one-paragraph ideal client, where to find them and the words that land with them.',
    ogTitle: 'Fitness ICP generator',
    ogSubtitle: 'Define your ideal coaching client',
    readMinutes: 2,
    shortAnswer:
      'An ideal client profile describes the one kind of person you coach best: who they are, what they want, what’s in their way and where they spend time. It makes your posts, ads and offers easier to write. Answer the questions above for a profile you can copy and share.',
    body: [
      { h2: 'Why niche down' },
      { p: 'A coach wrote online: “Facebook used to bring leads easily. Now it feels like shouting into the void.” A specific person is easier to reach than “everyone who wants to get fit”, because you know where they are and what they’re saying.' },
      { h2: 'How to use your profile' },
      { list: ['Write every post to that one person.', 'Use their words, not fitness jargon, in your bio and ads.', 'Say no to leads who don’t fit, politely. It frees time for the ones who do.'] },
    ],
    related: ['crm-for-personal-trainers', 'client-retention-strategies-for-personal-trainers'],
    calculator: { path: '/pro#demo-try', label: 'See how CalBudge Pro finds leads' },
  }),
  coach({
    slug: 'client-email-generator',
    section: 'tools',
    widget: 'email',
    hub: 'crm',
    stage: 'top',
    linkLabel: 'Client email generator',
    title: 'Client Email Generator for Coaches: Check-Ins, Late Payments and Win-Backs (Free) | CalBudge',
    description: 'Free email and message generator for personal trainers: weekly check-in, late payment reminders (day 1, 3, 7), went-quiet win-back, welcome and renewal. Fill in and copy.',
    h1: 'Client email generator for coaches',
    dek: 'The messages coaches put off writing: late payments, a client who went quiet, renewals. Fill in the blanks and copy.',
    ogTitle: 'Client email generator',
    ogSubtitle: 'Check-ins, late payments, win-backs',
    readMinutes: 2,
    shortAnswer:
      'Pick the situation, add the client’s name and details, and choose friendly or direct. You get a short message ready to send by email, WhatsApp or DM. Edit anything before you copy it. Nothing you type leaves your browser.',
    body: [
      { h2: 'Tips for messages clients answer' },
      { list: ['Keep it under 80 words.', 'One ask per message.', 'Use their name and one specific detail from their last check-in.', 'For money, say the amount and give the link. Vague is more awkward than clear.'] },
      { p: 'More on timing and wording: [how to chase late payments](/guides/how-to-chase-late-payments-personal-trainer) and [catching clients before they go quiet](/guides/client-retention-strategies-for-personal-trainers).' },
    ],
    related: ['how-to-chase-late-payments-personal-trainer', 'client-retention-strategies-for-personal-trainers', 'client-check-in-form-questions'],
    calculator: { path: '/pro#demo-try', label: 'See CalBudge Pro draft these for you' },
  }),
  coach({
    slug: 'tools',
    section: 'root',
    indexOf: 'tools',
    stage: 'top',
    linkLabel: 'Free tools for coaches',
    title: 'Free Tools for Personal Trainers and Online Coaches | CalBudge',
    description: 'Free tools for personal trainers and online coaches: income, pricing and retention calculators, invoice generator, ideal client profile generator, client email generator and a bulk macro calculator.',
    h1: 'Free tools for coaches',
    dek: 'Calculators and generators for the business side of coaching. Free, no account, and they run in your browser.',
    ogTitle: 'Free tools for coaches',
    ogSubtitle: 'Income, ideal client, emails and macros',
    readMinutes: 1,
    shortAnswer: 'Seven free tools for the business side of coaching: income, pricing and retention calculators, an invoice generator, an ideal client profile generator, a client email generator and a calorie and macro calculator for a whole client list. Most results can be shared with a link.',
    body: [],
    calculator: DEMO,
  }),
];

// ---------------------------------------------------------------- templates (landing pages with downloads)

const T = (file: string) => `/templates/files/${file}`;

const templates: Article[] = [
  coach({
    slug: 'personal-trainer-finance-tracker',
    section: 'templates',
    hub: 'payments',
    stage: 'mid',
    linkLabel: 'Personal trainer finance tracker',
    title: 'Personal Trainer Finance Tracker Spreadsheet (Free Template) | CalBudge',
    description: 'Free finance tracker spreadsheet for personal trainers: client payments, fees, expenses and monthly income totals. Opens in Excel, Google Sheets and Numbers.',
    h1: 'Personal trainer finance tracker (free spreadsheet)',
    dek: 'Client payments, fees and expenses, with monthly totals built in.',
    ogTitle: 'Finance tracker for PTs',
    ogSubtitle: 'Free spreadsheet template',
    readMinutes: 2,
    shortAnswer: 'A ready spreadsheet with one row per payment (client, amount, due, paid, fee) and one per expense, plus monthly totals for income, outstanding and fees. Download it, open it in Excel, Google Sheets or Numbers, and replace the example rows.',
    downloads: [
      { label: 'Download the finance tracker (CSV)', href: T('personal-trainer-finance-tracker.csv'), note: 'Opens in Excel, Google Sheets (File → Import) and Numbers. Totals update as you add rows.' },
    ],
    body: [
      { h2: 'What’s inside' },
      { list: ['Payments: date due, client, amount, date paid, method, fee, status.', 'Expenses: software, gym rent, equipment, insurance.', 'Totals: received, outstanding, fees and net for the month.'] },
      { p: 'Use it with the weekly routine in [how to track client payments](/guides/how-to-track-client-payments-personal-trainer).' },
    ],
    related: ['how-to-track-client-payments-personal-trainer', 'how-to-chase-late-payments-personal-trainer'],
    calculator: { path: '/pro#demo-try', label: 'See the finances page in CalBudge Pro' },
  }),
  coach({
    slug: 'client-tracking-spreadsheet',
    section: 'templates',
    hub: 'client-data',
    stage: 'mid',
    linkLabel: 'Client tracking spreadsheet',
    title: 'Personal Training Client Tracking Spreadsheet (Free Multi-Client Template) | CalBudge',
    description: 'Free client tracking spreadsheet for personal trainers and online coaches: every client’s weekly weight average, adherence, energy and status on one sheet.',
    h1: 'Client tracking spreadsheet for coaches (free)',
    dek: 'Every client’s week on one sheet: weight trend, adherence, how they feel, and who needs you.',
    ogTitle: 'Client tracking spreadsheet',
    ogSubtitle: 'Free multi-client template',
    readMinutes: 2,
    shortAnswer: 'One row per client per week: average weight, days on plan, sessions done, steps, energy, sleep, check-in length and status. Sort by status each week to see who needs a message. Download the template and replace the example clients.',
    downloads: [
      { label: 'Download the client tracker (CSV)', href: T('client-tracking-spreadsheet.csv'), note: 'Opens in Excel, Google Sheets and Numbers.' },
    ],
    body: [
      { h2: 'How to use it' },
      { list: ['Add a row per client each week from their check-in.', 'Set status to “at risk” when two of the three early signs show (shorter check-ins, lower adherence, slower replies).', 'Message every “at risk” client the same day.'] },
      { p: 'What each column means and how to read trends: [how to track client progress](/guides/how-to-track-client-progress-online-coaching). Need calorie and macro targets for every client? The [bulk calculator](/coaches) does the whole list from one file.' },
    ],
    related: ['how-to-track-client-progress-online-coaching', 'client-retention-strategies-for-personal-trainers'],
    calculator: { path: '/pro#demo-try', label: 'See client records in CalBudge Pro' },
  }),
  coach({
    slug: 'personal-training-client-intake-form',
    section: 'templates',
    hub: 'client-data',
    stage: 'mid',
    linkLabel: 'Client intake form',
    title: 'Personal Trainer Client Intake and Onboarding Form (Free Template) | CalBudge',
    description: 'Free client intake and onboarding form for personal trainers: goals, training history, health screening, lifestyle and consent. Copy into Google Forms or print.',
    h1: 'Client intake and onboarding form (free template)',
    dek: 'Everything to ask a new client before the first session, in one form.',
    ogTitle: 'Client intake form',
    ogSubtitle: 'Free onboarding template for PTs',
    readMinutes: 3,
    shortAnswer: 'A new-client form in five parts: contact details, goals, training history, health screening and lifestyle, then consent and payment terms. Download the questions as a spreadsheet to paste into Google Forms, Typeform or your coaching app, or print it.',
    downloads: [
      { label: 'Download the intake form questions (CSV)', href: T('client-intake-form.csv'), note: 'One question per row with its answer type, ready to paste into Google Forms or print.' },
    ],
    body: [
      { h2: 'The five parts' },
      { list: [
        '**Contact:** name, email, phone, emergency contact.',
        '**Goals:** main goal, why now, what success looks like in 12 weeks.',
        '**Training history:** experience, current routine, injuries.',
        '**Health screening:** conditions, medication, anything a doctor has advised (for anything flagged, ask them to check with their doctor before starting).',
        '**Lifestyle:** sleep, job, stress, typical day of eating, steps.',
        '**Terms:** payment, cancellations, late payments, consent to store their data.',
      ] },
      { tip: 'Put your payment and late-payment terms here, at the start. It makes [chasing a late payment](/guides/how-to-chase-late-payments-personal-trainer) much easier later.' },
    ],
    related: ['client-check-in-form-questions', 'how-to-track-client-progress-online-coaching'],
    calculator: { path: '/pro#demo-try', label: 'See onboarding forms in CalBudge Pro' },
  }),
  coach({
    slug: 'coaching-sales-and-payment-funnel-tracker',
    section: 'templates',
    hub: 'payments',
    stage: 'mid',
    linkLabel: 'Sales and payment funnel tracker',
    title: 'Coaching Sales and Payment Funnel Tracker (Free Template) | CalBudge',
    description: 'Free funnel tracker for online coaches: every lead from first message to consult, offer and first payment, with follow-up dates and conversion rates.',
    h1: 'Sales and payment funnel tracker (free template)',
    dek: 'Every lead from first message to first payment, with the next follow-up date.',
    ogTitle: 'Sales and payment funnel tracker',
    ogSubtitle: 'Free template for online coaches',
    readMinutes: 2,
    shortAnswer: 'One row per lead through five stages: new, talking, consult booked, offer sent, paid (or lost, with the reason). Each row has a next step and a date, and the summary shows how many move from one stage to the next. Download it and sort by next date every morning.',
    downloads: [
      { label: 'Download the funnel tracker (CSV)', href: T('coaching-sales-and-payment-funnel.csv'), note: 'Opens in Excel, Google Sheets and Numbers.' },
    ],
    body: [
      { h2: 'Why track the funnel' },
      { p: 'A coach wrote online: “People say they can’t afford it, want a month to think, or ghost.” Another: “The rest were either price shopping, ‘just getting information,’ or ghosted after I sent my rates.” Tracking shows where they drop: if most stop after the consult, it’s the offer; if most never book, it’s the follow-up.' },
      { p: 'More on running leads: [CRM for personal trainers](/guides/crm-for-personal-trainers).' },
    ],
    related: ['crm-for-personal-trainers', 'how-to-track-client-payments-personal-trainer'],
    calculator: { path: '/pro#demo-try', label: 'See funnels in CalBudge Pro' },
  }),
  coach({
    slug: 'coaching-calendar-template',
    section: 'templates',
    hub: 'crm',
    stage: 'mid',
    linkLabel: 'Coaching calendar template',
    title: 'Coaching Calendar Template: Weekly Schedule for Personal Trainers (Free) | CalBudge',
    description: 'Free weekly coaching calendar template for personal trainers and online coaches: sessions, check-in reviews, content and admin blocks, so admin stops eating your evenings.',
    h1: 'Coaching calendar template (free)',
    dek: 'A weekly schedule with fixed blocks for sessions, check-in reviews, content and admin.',
    ogTitle: 'Coaching calendar template',
    ogSubtitle: 'Free weekly schedule for PTs',
    readMinutes: 2,
    shortAnswer: 'A Monday-to-Sunday grid in one-hour slots with example blocks: client sessions, one check-in review block, a payments check, content, lead follow-ups and time off. Download it, move the blocks to fit your week, and keep admin inside its blocks.',
    downloads: [
      { label: 'Download the weekly calendar (CSV)', href: T('coaching-calendar-week.csv'), note: 'Opens in Excel, Google Sheets and Numbers.' },
    ],
    body: [
      { h2: 'Why fixed blocks' },
      { p: 'One coach counted “30 hours of client sessions plus 10 hours of classes, not including admin, programming, onboarding, and check-ins.” Another: “The combination of classes / sessions and admin work puts me around 45-50 hours a week.” **Admin without a block grows into your evenings.** Giving it fixed blocks caps it.' },
      { list: ['One check-in review block (most coaches need 1 to 2 hours for 20 clients).', 'One payments check, the same day each week.', 'Two short lead follow-up blocks.', 'A real day off.'] },
    ],
    related: ['client-check-in-form-questions', 'how-to-track-client-payments-personal-trainer'],
    calculator: { path: '/pro#demo-try', label: 'See bookings in CalBudge Pro' },
  }),
  coach({
    slug: 'templates',
    section: 'root',
    indexOf: 'templates',
    stage: 'mid',
    linkLabel: 'Free templates for coaches',
    title: 'Free Templates for Personal Trainers: Spreadsheets and Forms | CalBudge',
    description: 'Free templates for personal trainers and online coaches: finance tracker, invoice, client tracking spreadsheet, consultation and intake forms, sales funnel tracker and weekly calendar.',
    h1: 'Free templates for coaches',
    dek: 'Spreadsheets and forms for running a coaching business. Download, open in Excel or Google Sheets, and go.',
    ogTitle: 'Free templates for coaches',
    ogSubtitle: 'Spreadsheets and forms for PTs',
    readMinutes: 1,
    shortAnswer: 'Seven free templates: a finance tracker, an invoice, a multi-client tracking spreadsheet, a consultation form, a client intake form, a sales and payment funnel tracker and a weekly coaching calendar. Each opens in Excel, Google Sheets or Numbers.',
    body: [],
    calculator: DEMO,
  }),
];

export const COACH_ARTICLES: Article[] = [...hubPages, ...hubArticles, ...comparisons, ...tools, ...templates];

/** The pages in a hub, in funnel order (top, mid, bottom), plus Pro articles that belong there. */
export const PRO_IN_HUB: Record<HubId, string[]> = {
  crm: ['agentic-ai-for-coaches', 'what-is-calbudge-pro'],
  'client-data': ['calbudge-pro-features'],
  payments: [],
};
