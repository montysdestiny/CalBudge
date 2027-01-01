// CalBudge Pro early access: one sign-up goes to two places.
//  1. MailerLite (the email list): sends the welcome email at once, the "your numbers"
//     email for people who saved their results, and the launch emails after that.
//  2. Formspree: emails each sign-up to the inbox Sellbird reads, so every person is
//     also a lead in Sellbird (formspree.io is one of Sellbird's known form senders).
// Both are set with build-time env vars (Vercel > Settings > Environment variables):
//   VITE_MAILERLITE_ACCOUNT  the account number in MailerLite's embed code
//   VITE_MAILERLITE_FORM     the form id in MailerLite's embed code
//   VITE_FORMSPREE_FORM      the id at the end of https://formspree.io/f/<id>
// Setup steps: marketing/pro-launch/SETUP.md (outside this public repo).

export type SignupSource =
  | 'early_access'
  | 'save_results'
  | 'article'
  | 'meta_contrarian'
  | 'meta_pain'
  | 'meta_question'
  | 'meta_demo'
  | 'meta_sales'
  | 'sales_warm'
  | 'sales_hot'
  | 'tool_result'
  | 'template'
  | 'coach_article';

/** "How did you find us?" (optional). Sent with the Sellbird copy and the analytics event;
 *  MailerLite stores it only once a "found_via" custom field exists there. */
export const FOUND_OPTIONS = [
  { id: 'search', label: 'Google or another search engine' },
  { id: 'ai', label: 'An AI assistant (ChatGPT, Claude, Perplexity...)' },
  { id: 'instagram', label: 'Instagram' },
  { id: 'youtube', label: 'YouTube' },
  { id: 'reddit', label: 'Reddit or a forum' },
  { id: 'friend', label: 'A friend or a coach' },
  { id: 'article', label: 'An article, podcast or review site' },
  { id: 'ad', label: 'An ad' },
  { id: 'other', label: 'Something else' },
] as const;
export type FoundVia = (typeof FOUND_OPTIONS)[number]['id'];

export interface SavedNumbers {
  kcal: number;
  tdee: number;
  proteinG: number | null;
  carbsG: number | null;
  fatG: number | null;
  goal: string;
}

export interface SignupInput {
  email: string;
  firstName?: string;
  source: SignupSource;
  numbers?: SavedNumbers;
  /** Where on the site they signed up (path), for the funnel report. */
  page: string;
  foundVia?: FoundVia;
  /** What they picked on a sales page (plan and add-ons), for the Sellbird copy only. */
  interest?: string;
  /** A free tool's shareable result link ("email me this result"). MailerLite keeps it only once a
   *  "result_link" custom field exists there; an automation on that field sends it. */
  resultLink?: string;
}

const env = import.meta.env as Record<string, string | undefined>;
// Not secrets: both appear in MailerLite's public embed code. Env vars override them.
const ML_ACCOUNT = env.VITE_MAILERLITE_ACCOUNT || '2882511';
const ML_FORM = env.VITE_MAILERLITE_FORM || '207561036913444286';
const FORMSPREE = env.VITE_FORMSPREE_FORM || 'xyejbyjk';

export const signupsOpen = Boolean(ML_ACCOUNT && ML_FORM);
/** "Email me this result" on the free coach tools. Off until MailerLite has the result_link field and
 *  an automation that sends it (marketing/seo/SETUP.md); until then the tools offer a copyable link only. */
export const resultEmailsOn = env.VITE_MAILERLITE_RESULT_FIELD === 'on';

export const CONSENT_TEXT =
  'Email me CalBudge Pro news and offers (about one email every 3 days until launch, then launch emails). I can unsubscribe any time.';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const validEmail = (s: string) => EMAIL_RE.test(s.trim());

export async function signUp(input: SignupInput): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!validEmail(input.email)) return { ok: false, error: 'Please enter a valid email address.' };
  if (!signupsOpen) return { ok: false, error: 'Sign-ups open in a few days. Email calbudgehelp@outlook.com and we will add you by hand.' };
  const email = input.email.trim();
  const n = input.numbers;

  const ml = new FormData();
  ml.append('fields[email]', email);
  if (input.firstName) ml.append('fields[name]', input.firstName.trim().slice(0, 60));
  ml.append('fields[signup_source]', input.source);
  ml.append('fields[signup_page]', input.page);
  if (input.foundVia && env.VITE_MAILERLITE_FOUND_FIELD === 'on') ml.append('fields[found_via]', input.foundVia);
  if (input.resultLink) ml.append('fields[result_link]', input.resultLink.slice(0, 900));
  if (n) {
    ml.append('fields[kcal]', String(n.kcal));
    ml.append('fields[tdee]', String(n.tdee));
    if (n.proteinG != null) ml.append('fields[protein_g]', String(n.proteinG));
    if (n.carbsG != null) ml.append('fields[carbs_g]', String(n.carbsG));
    if (n.fatG != null) ml.append('fields[fat_g]', String(n.fatG));
    ml.append('fields[goal]', n.goal);
  }
  ml.append('ml-submit', '1');
  ml.append('anticsrf', 'true');

  try {
    const res = await fetch(`https://assets.mailerlite.com/jsonp/${ML_ACCOUNT}/forms/${ML_FORM}/subscribe`, { method: 'POST', body: ml });
    const body = (await res.json().catch(() => null)) as { success?: boolean } | null;
    if (!res.ok || body?.success === false) return { ok: false, error: "That didn't go through. Please try again in a minute." };
  } catch {
    return { ok: false, error: "Couldn't reach the sign-up service. Check your connection and try again." };
  }

  // Sellbird copy. Best effort: the person is already on the list if this fails.
  if (FORMSPREE) {
    const lines: Record<string, string> = { Email: email, Source: input.source, Page: input.page };
    if (input.firstName) lines.Name = input.firstName.trim().slice(0, 60);
    if (input.foundVia) lines['Found us via'] = FOUND_OPTIONS.find(o => o.id === input.foundVia)?.label ?? input.foundVia;
    if (input.interest) lines.Interested = input.interest.slice(0, 200);
    if (input.resultLink) lines['Result link'] = input.resultLink.slice(0, 900);
    if (n) lines.Numbers = `${n.kcal} kcal target, ${n.tdee} maintenance${n.proteinG != null ? `, ${n.proteinG}g protein` : ''}, goal ${n.goal}`;
    fetch(`https://formspree.io/f/${FORMSPREE}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...lines, _replyto: email, _subject: `CalBudge Pro sign-up (${input.source})` }),
    }).catch(() => {});
  }
  return { ok: true };
}
