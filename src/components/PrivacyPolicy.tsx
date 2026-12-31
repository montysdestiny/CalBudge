import { type ReactNode, useEffect, useState } from 'react';
import { Container } from '@/components/Section';
import { CONSENT_STORAGE_KEY } from '@/lib/consent';

// Plain-language privacy policy. Keep it in step with the code: what's
// stored (lib/consent.ts), what analytics receive (main.tsx, lib/consent.ts)
// and the Content-Security-Policy in vercel.json that limits where the page
// can send data. Bump LAST_UPDATED when anything here changes.

const LAST_UPDATED = '22 December 2026';

const SECTIONS = [
  'Your calculator answers',
  'Client files on the coaches page',
  'What we do collect',
  'The email list',
  'What’s stored on your device',
  'Who processes data for us',
  'Your rights',
  'Children',
  'Changes and contact',
];

const slug = (text: string) => text.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');

function H2({ children }: { children: string }) {
  return (
    <h2 id={slug(children)} className="mt-14 scroll-mt-24 font-display text-[1.75rem] leading-tight font-bold tracking-tight text-ink">
      {children}
    </h2>
  );
}

function P({ children }: { children: ReactNode }) {
  return <p className="mt-3 text-base leading-relaxed text-muted-text">{children}</p>;
}

function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-muted-text">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

const Strong = ({ children }: { children: ReactNode }) => <strong className="font-bold text-ink">{children}</strong>;

const linkClass = 'font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink';

// The address is never in the prerendered HTML, where scrapers harvest it:
// the server renders "calbudgehelp [at] outlook.com" and the browser turns it
// into a mailto link after hydration.
const EMAIL_USER = 'calbudgehelp';
const EMAIL_DOMAIN = 'outlook.com';

function ContactEmail() {
  const [ready, setReady] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- must differ from the server render
  useEffect(() => setReady(true), []);
  if (!ready) return <span className="font-medium text-ink">{`${EMAIL_USER} [at] ${EMAIL_DOMAIN}`}</span>;
  const address = `${EMAIL_USER}@${EMAIL_DOMAIN}`;
  return (
    <a href={`mailto:${address}`} className={linkClass}>
      {address}
    </a>
  );
}

export default function PrivacyPolicy({ onCookieSettings }: { onCookieSettings: () => void }) {
  return (
    <>
      <section className="dark-band ledger-lines mt-3 mx-3 rounded-[28px] sm:mx-6 bg-ink pt-14 pb-16 sm:pt-20">
        <Container className="relative">
          <h1 className="animate-block-in font-display text-5xl leading-none font-bold tracking-[-0.03em] text-paper sm:text-7xl">Privacy policy</h1>
          <p className="mt-4 text-sm text-onink-text">Last updated {LAST_UPDATED}</p>
          <p className="mt-8 max-w-3xl border-l-2 border-accent pl-5 text-lg leading-relaxed text-paper">
            <strong className="font-bold text-accent">The short version:</strong> CalBudge has no accounts. Your calculator answers and any
            client file you open on the coaches page are processed in your browser. They are never uploaded to us and
            never stored, unless you choose to email yourself your numbers or join the CalBudge Pro list. Google Analytics
            only runs if you accept cookies.
          </p>
        </Container>
      </section>
      <Container className="grid gap-12 py-14 lg:grid-cols-[240px_1fr] sm:py-20">
        <nav aria-label="On this page" className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
          <div className="text-[0.9375rem] text-hint-text">On this page</div>
          <ul className="mt-3 space-y-2 text-sm">
            {SECTIONS.map(t => (
              <li key={t}>
                <a href={`#${slug(t)}`} className="text-muted-text hover:text-ink">{t}</a>
              </li>
            ))}
          </ul>
        </nav>
        <article className="max-w-2xl [&>h2:first-child]:mt-0">
      <H2>Your calculator answers</H2>
      <P>
        Everything you enter (age, height, weight, training, goals) is calculated in your browser. It is not sent to
        our server or to anyone else, and it is not saved: reload or close the page and it is gone.
      </P>
      <P>
        If you choose <Strong>Copy link to my plan</Strong>, your answers are written into the link itself, after the{' '}
        <code className="font-mono text-[0.8125rem]">#</code>. Browsers never send that part of a link to a website,
        and we remove it from everything our analytics see. Anyone you give the link to can see the answers in it, so
        share it only with people you are happy to show them to.
      </P>

      <H2>Client files on the coaches page</H2>
      <P>
        When you choose a CSV on the <a href="/coaches" className={linkClass}>coaches page</a>, your browser reads it
        on your device. It is <Strong>never uploaded</Strong>: not to our server, not to Vercel, not to Google.
      </P>
      <List
        items={[
          'Nothing from the file is stored: not on a server, and not in your browser’s cookies, local storage or other storage.',
          'The results exist only in the open page. Press Clear, reload or close the tab and they are gone.',
          'The PDF and CSV reports are created in your browser and saved straight to your device.',
          'If any client names use non-Latin letters, the page downloads a font file from our own site so the PDF can print them. That request contains no client data.',
          'Analytics on this page record that it was visited. They never see file names, contents or results.',
        ]}
      />
      <P>
        The site is also set up so that the browser itself blocks it from sending data anywhere other than our own
        site, our cookieless visit statistics (Umami), Google’s ad service and, if you accepted cookies, Google
        Analytics (a Content-Security-Policy). Your calculator answers are never sent to any of them. Because you control the files,
        you are responsible for having your clients’ permission to use their details.
      </P>

      <H2>What we do collect</H2>
      <P>
        <Strong>Cookieless page statistics (Vercel Web Analytics).</Strong> To see which pages are used, we count page
        views: the page address (without anything after a <code className="font-mono text-[0.8125rem]">#</code>), the
        site that referred you, your browser, operating system, device type and country. It sets no cookies and does
        not identify you; according to Vercel, visitors are counted using a hash of the request that is discarded after
        a day. Our legal basis is our legitimate interest in understanding how the site is used.
      </P>
      <P>
        <Strong>Cookieless visit statistics (Umami).</Strong> We count each page view: the page, the site that referred
        you, your browser, operating system, device type and country, and, if you came through a tagged link such as
        one in an email from us (an address containing <code className="font-mono text-[0.8125rem]">utm_</code>), the
        link's campaign tags. It sets no cookies, does not identify you, and doesn't run at all if your browser sends
        Do Not Track. Our legal basis is our legitimate interest in knowing how the site and our links are used.
      </P>
      <P>
        <Strong>Google Analytics, only with your consent.</Strong> If you click Accept on the cookie banner, Google
        Analytics sets cookies (<code className="font-mono text-[0.8125rem]">_ga</code> and{' '}
        <code className="font-mono text-[0.8125rem]">_ga_*</code>) and records which pages you visit, roughly where
        you are (country or city), your device and how you interact with the page. Google Analytics’ own advertising
        features are turned off. Google keeps this data for at most 14 months. If you decline, Google Analytics never
        loads. You can change your mind at any time in{' '}
        <button
          type="button"
          onClick={onCookieSettings}
          className="cursor-pointer border-none bg-transparent p-0 font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
        >
          cookie settings
        </button>
        .
      </P>
      <P>
        <Strong>Ads (Google AdSense).</Strong> CalBudge is free and shows ads from Google. In the EEA, the UK and
        Switzerland, Google’s consent message asks first: with your consent Google may use cookies to show ads based on
        your interests and measure them; without it, Google shows ads that aren’t personalised and uses only what it
        needs to serve them and prevent fraud. Elsewhere, Google may use cookies for personalised ads, which you can turn
        off at{' '}
        <a href="https://adssettings.google.com" className="font-medium text-ink underline underline-offset-2">adssettings.google.com</a>
        . Google’s ads never receive your calculator answers. How Google uses data:{' '}
        <a href="https://policies.google.com/technologies/partner-sites" className="font-medium text-ink underline underline-offset-2">policies.google.com/technologies/partner-sites</a>
        .
      </P>
      <P>
        <Strong>Server logs.</Strong> Like any website host, Vercel processes your IP address and basic request
        details to deliver the pages and protect the site from abuse.
      </P>

      <H2>The email list</H2>
      <P>
        If you join the CalBudge Pro early-access list, or ask us to email you your numbers, we receive your email
        address, your first name if you give it, the page you signed up on, how you found CalBudge if you choose to say, and (for “email me my numbers”) your
        calorie target, maintenance, macros and goal. Nothing else from the calculator is sent.
      </P>
      <List
        items={[
          <>We use them to send you your numbers and CalBudge Pro news and offers: about one email every 3 days until the demo opens in February 2027, then launch emails.</>,
          <>The legal basis is your consent, given with the tick box. Every email has an unsubscribe link, and unsubscribing stops all of them.</>,
          <>We keep your details until you unsubscribe, then delete them within 30 days.</>,
          <>Your address is stored by our email provider and in our own inbox, which our outreach software reads to keep a list of who signed up. It is never sold or shared.</>,
        ]}
      />

      <H2>What’s stored on your device</H2>
      <P>
        One item in your browser’s local storage,{' '}
        <code className="font-mono text-[0.8125rem]">{CONSENT_STORAGE_KEY}</code>, remembers whether you accepted or
        declined cookies, so we don’t ask again. Google’s consent message stores your choice in its own cookie. Google
        Analytics cookies are added only if you accept; Google’s ad cookies as described above.
      </P>

      <H2>Who processes data for us</H2>
      <List
        items={[
          <>
            <Strong>Vercel Inc.</Strong> hosts the site and provides the cookieless page statistics.
          </>,
          <>
            <Strong>Umami Software, Inc.</Strong> provides the cookieless visit statistics (Umami Cloud).
          </>,
          <>
            <Strong>Google LLC</Strong> provides Google Analytics (only if you consent) and the ads (Google AdSense).
          </>,
          <>
            <Strong>MailerLite (UAB MailerLite, Lithuania)</Strong> stores the email list and sends the emails, only if you sign up.
          </>,
          <>
            <Strong>Formspree, Inc.</Strong> forwards each sign-up to our inbox, only if you sign up.
          </>,
        ]}
      />
      <P>
        Most are based in the United States, so this data may be processed there. We don’t sell data or share it with
        anyone else.
      </P>

      <H2>Your rights</H2>
      <P>
        Depending on where you live (for example under the UK or EU GDPR), you can ask to access, correct or delete
        personal data about you, object to its use, or withdraw consent. Because we don’t have accounts or store your
        answers, we usually hold nothing that we can link to you, unless you joined the email list. You can also complain to your local data protection
        authority.
      </P>

      <H2>Children</H2>
      <P>CalBudge is not intended for anyone under 13, and the calculator doesn’t accept ages below 13.</P>

      <H2>Changes and contact</H2>
      <P>
        If this policy changes, we’ll update this page and the date at the top. For questions or privacy requests,
        email <ContactEmail />.
      </P>
        </article>
      </Container>
    </>
  );
}
