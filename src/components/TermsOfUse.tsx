import type { ReactNode } from 'react';
import { Container } from '@/components/Section';

// Plain-language terms of use for the free site. Keep in step with the privacy
// policy (components/PrivacyPolicy.tsx) and what the site does. CalBudge Pro has
// its own terms in the Pro app. Bump LAST_UPDATED when anything here changes.

const LAST_UPDATED = '26 December 2026';

const SECTIONS = [
  'What CalBudge is',
  'Not medical advice',
  'Using the site',
  'Quoting and linking',
  'Ads and other sites',
  'The email list',
  'CalBudge Pro',
  'Liability',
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

const a = 'font-medium text-ink underline underline-offset-2';

export default function TermsOfUse() {
  return (
    <>
      <section className="dark-band ledger-lines mt-3 mx-3 rounded-[28px] sm:mx-6 bg-ink pt-14 pb-16 sm:pt-20">
        <Container className="relative">
          <h1 className="animate-block-in font-display text-5xl leading-none font-bold tracking-[-0.03em] text-paper sm:text-7xl">Terms of use</h1>
          <p className="mt-4 text-sm text-onink-text">Last updated {LAST_UPDATED}</p>
          <p className="mt-8 max-w-3xl border-l-2 border-accent pl-5 text-lg leading-relaxed text-paper">
            <strong className="font-bold text-accent">The short version:</strong> CalBudge is free to use with no account. Its numbers are
            estimates from published formulas, not medical advice. Quote and link to it freely; please don&rsquo;t copy whole pages.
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
          <H2>What CalBudge is</H2>
          <P>
            CalBudge is a free calorie budget calculator with guides on calories, protein and macros, made by Alexander Montgomery (see{' '}
            <a href="/about" className={a}>about CalBudge</a>). Using the site means you accept these terms. If you don&rsquo;t, please don&rsquo;t use it.
          </P>

          <H2>Not medical advice</H2>
          <P>
            The calculators work out estimates from published formulas (such as Mifflin-St Jeor for BMR) and the answers you give. Real needs vary
            from person to person, so treat every number as a starting point, not a prescription. CalBudge does not diagnose or treat anything.
          </P>
          <P>
            Talk to a doctor or registered dietitian before changing how you eat if you are pregnant or breastfeeding, under 18, have or have had
            an eating disorder, have a medical condition, or take medication. Stop and get help if dieting makes you unwell.
          </P>

          <H2>Using the site</H2>
          <List
            items={[
              'CalBudge is for people aged 13 and over; the calculator doesn’t accept younger ages.',
              'Search engines and AI assistants are welcome to read and cite the site. Please don’t overload it with automated requests or try to break its security.',
              'The site is offered as it is. We work to keep the numbers right and the site running, but can’t promise it is always available or error-free.',
            ]}
          />

          <H2>Quoting and linking</H2>
          <P>
            The words, tables and design of CalBudge belong to CalBudge. You&rsquo;re welcome to quote short parts, share your results and link to
            any page, with a link back. Please don&rsquo;t republish whole guides or copy the site.
          </P>

          <H2>Ads and other sites</H2>
          <P>
            CalBudge shows ads from Google AdSense to stay free, and links to other sites and apps. We don&rsquo;t control those sites or what
            advertisers offer, so check them yourself. How ads and analytics use data is in the <a href="/privacy" className={a}>privacy policy</a>.
          </P>

          <H2>The email list</H2>
          <P>
            If you ask to be emailed your numbers or join the CalBudge Pro list, we send you what you asked for and CalBudge Pro news, as set out
            in <a href="/privacy#the-email-list" className={a}>the privacy policy</a>. Every email has a one-click unsubscribe link.
          </P>

          <H2>CalBudge Pro</H2>
          <P>
            CalBudge Pro, the paid software for coaches, has its own terms of service, which you accept when you create a Pro account. These terms
            cover only this free site.
          </P>

          <H2>Liability</H2>
          <P>
            CalBudge is free, and as far as the law allows we aren&rsquo;t liable for loss that comes from relying on its estimates or from the site
            being unavailable. Nothing here limits liability that the law doesn&rsquo;t allow to be limited, or your rights as a consumer.
          </P>

          <H2>Changes and contact</H2>
          <P>
            If these terms change, we&rsquo;ll update this page and the date at the top. Questions: <a href="mailto:calbudgehelp@outlook.com" className={a}>calbudgehelp@outlook.com</a>.
          </P>
        </article>
      </Container>
    </>
  );
}
