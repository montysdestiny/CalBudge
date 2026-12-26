// CalBudge Pro launch pages: the announcement page (/pro) and three landing pages for
// Meta ads (contrarian, pain point, question). Every feature named here exists in the
// Pro build; keep it that way (check enterprise/TODO.md before adding a claim).
// Things that need paid services we don't run yet (Terra: Garmin, Samsung, live food-app
// sync) are deliberately left out.

import type { SignupSource } from '@/lib/earlyAccess';

export interface ProFeature {
  title: string;
  body: string;
}

export const PRO_FEATURES: ProFeature[] = [
  { title: 'Clients and full history', body: 'Every client on one page: targets, check-ins, progress, payments and notes. Change a plan and the old one is kept, so you can compare any two dates or bring it back in one click.' },
  { title: 'Nutrition and recipes', body: 'Calorie and macro targets from the same maths as the free calculator, meal plans, grocery lists, a recipe library and a supplements list with rules for your region.' },
  { title: 'Training', body: 'Plans and templates, personal records, and a library of 897 exercises with photos and steps. Add your own demo video to any exercise. Import workouts from Strong, Hevy or FitNotes.' },
  { title: 'Check-ins and wearables', body: 'Weekly check-in forms, steps, sleep, heart rate and weight in one Health tab. Connects to Oura, WHOOP, Withings and Fitbit, and imports Apple Health exports.' },
  { title: 'Onboarding forms', body: 'Start from a ready-made form or write your own. Send it by email, WhatsApp, Telegram or text. Answers land in the client record, checked for typos like 700 kg.' },
  { title: 'Inbox and calendar', body: 'Booking requests come into one inbox. Approve one and it goes on the right coach’s calendar, with a clash check and the client’s confirmation sent for you.' },
  { title: 'Payments', body: 'Payment links through Stripe, PayPal, Revolut Pay or Skrill in 28 currencies. CalBudge takes 0% of what your clients pay (the payment provider still charges its own fee).' },
  { title: 'Sign-up pages and email', body: 'Branded sign-up pages for your offers, follow-up emails when a lead goes quiet, and a CRM page that shows visits, sign-ups and paying clients per page.' },
  { title: 'AI agents', body: 'Agents that write your follow-up emails within daily limits you set, a Copilot that answers questions from your client data, and an approval outbox: nothing goes out until you approve it.' },
];

export const PRO_FAQ = [
  { q: 'When does CalBudge Pro open?', a: 'People on the early-access list get the demo first, in February 2027. Join the list and you’ll get the link the day it opens.' },
  { q: 'Is there a free plan?', a: 'Yes. The free plan covers your first 3 paying clients, with unlimited leads and prospects. AI features are on the paid plans.' },
  { q: 'Do my clients need to download an app?', a: 'No. Plans, forms, messages and payment links reach clients as a link by email, WhatsApp, Telegram or text. Nothing to install, nothing to drain their phone battery.' },
  { q: 'Does CalBudge take a cut of my client payments?', a: 'No, CalBudge takes 0%. Stripe, PayPal, Revolut and Skrill charge their own processing fee, as they do everywhere.' },
  { q: 'Where is the data kept?', a: 'On servers in Frankfurt, in the EU. Cycle tracking and bloodwork are never sent to an AI model.' },
  { q: 'Will the free calculator stay free?', a: 'Yes. calbudge.com and the bulk calculator for coaches stay free with no sign-up.' },
];

export interface ProAdPage {
  source: SignupSource;
  eyebrow: string;
  h1: string;
  h1Accent?: string;
  intro: string;
  blocks: { heading: string; body?: string; list?: string[] }[];
  cta: string;
}

/** Meta ad landing pages. Not in the sitemap and marked noindex: they exist for ads. */
export const PRO_ADS: Record<'contrarian' | 'pain' | 'question', ProAdPage> = {
  contrarian: {
    source: 'meta_contrarian',
    eyebrow: 'For personal trainers and nutrition coaches',
    h1: 'Stop adding apps to your coaching business.',
    h1Accent: 'Stop adding apps',
    intro:
      'WhatsApp for messages, a spreadsheet for check-ins, a PDF for the meal plan, Calendly for calls, a Stripe link for payment. If that’s your setup, you are the thing holding it together. CalBudge Pro puts all five in one place.',
    blocks: [
      {
        heading: 'What it replaces',
        list: [
          'The check-in spreadsheet: weekly forms that fill in the client’s record by themselves.',
          'The meal-plan PDF: plans and targets clients open from one link, with every old version kept.',
          'The booking link: requests come into your inbox and go on your calendar with one click.',
          'The payment chase: payment links in 28 currencies, and you see who is late at a glance.',
          'The follow-up you forgot: emails that go out when a lead goes quiet, after you approve them.',
        ],
      },
      { heading: 'What it costs', body: 'There’s a free plan for your first 3 paying clients. CalBudge takes 0% of what your clients pay you.' },
    ],
    cta: 'Get the demo first',
  },
  pain: {
    source: 'meta_pain',
    eyebrow: 'For coaches who spend Sunday on admin',
    h1: 'Your Sunday shouldn’t go on check-ins.',
    h1Accent: 'check-ins',
    intro:
      'Chasing six check-ins. Rewriting a plan because the old file got lost. Texting someone to ask if they paid. If that’s how your weekend goes, CalBudge Pro does that part for you.',
    blocks: [
      {
        heading: 'What happens instead',
        list: [
          'Check-in forms go out on the day you pick, and answers land in each client’s record.',
          'Steps, sleep and weight arrive from Oura, WHOOP, Withings, Fitbit or an Apple Health export.',
          'Every version of every plan is kept, so “which file is the new one?” never comes up.',
          'Late payments show up on one screen, with a payment link ready to send.',
        ],
      },
      { heading: 'Who it’s for', body: 'Online and in-person coaches with a handful to a few hundred clients, working alone or in a team of up to 12.' },
    ],
    cta: 'Get early access',
  },
  question: {
    source: 'meta_question',
    eyebrow: 'A two-minute check for coaches',
    h1: 'How many hours did admin take you last week?',
    h1Accent: 'admin',
    intro: 'Count honestly. Then look at where they went.',
    blocks: [
      {
        heading: 'Did you…',
        list: [
          'Message a client to remind them about their check-in?',
          'Copy numbers from a form into a spreadsheet?',
          'Send a plan twice because they couldn’t find the first one?',
          'Ask someone whether they had paid?',
          'Forget to follow up with someone who asked about coaching?',
        ],
      },
      {
        heading: 'If you said yes to two or more',
        body: 'Those are the jobs CalBudge Pro takes over: check-in forms that fill in the record, plans kept in one place with every version, payment tracking, and follow-up emails you approve before they go.',
      },
    ],
    cta: 'Show me the demo',
  },
};
