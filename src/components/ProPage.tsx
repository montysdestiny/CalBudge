import { ArrowRight } from 'lucide-react';
import EarlyAccessForm from '@/components/EarlyAccessForm';
import { Faq } from '@/components/HomeContent';
import { AccentHeading, Container, SectionHeading, revealDelay } from '@/components/Section';
import { articlePath, findArticle } from '@/lib/articles';
import type { LandingPage } from '@/lib/pages';
import { PRO_ADS, PRO_FAQ, PRO_FEATURES } from '@/lib/pro';

// /pro (the CalBudge Pro announcement) and the three Meta-ad landing pages.

const PRO_GUIDES = ['what-is-calbudge-pro', 'agentic-ai-for-coaches', 'calbudge-pro-features'];

function SignupBand({ source, cta, heading }: { source: Parameters<typeof EarlyAccessForm>[0]['source']; cta: string; heading: string }) {
  return (
    <section aria-labelledby={`signup-${source}`} className="ledger-lines mt-20 overflow-hidden rounded-3xl bg-ink p-7 text-paper sm:p-10">
      <h2 id={`signup-${source}`} className="text-[1.75rem] leading-tight font-medium tracking-tight">{heading}</h2>
      <p className="mt-2 mb-6 max-w-xl text-onink-text">
        The demo opens to this list first, in February. Until then, about one email every 3 days on what’s being built and why.
      </p>
      <EarlyAccessForm source={source} cta={cta} onInk label="CalBudge Pro early access (bottom of page)" />
    </section>
  );
}

export function ProAnnouncement({ page }: { page: LandingPage }) {
  const guides = PRO_GUIDES.map(findArticle).filter(a => !!a);
  return (
    <>
      <Container className="max-w-4xl pt-12 sm:pt-20">
        <div className="text-[0.9375rem] font-medium text-gold-ink">Coming February 2027 · Early access open</div>
        <h1 className="mt-3 text-[2.5rem] leading-[1.05] font-medium tracking-[-0.03em] text-balance text-ink sm:text-[3.75rem]">
          <AccentHeading text={page.h1} accent={page.h1Accent} />
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-text">{page.intro}</p>
        <div className="mt-8 max-w-2xl">
          <EarlyAccessForm source="early_access" label="CalBudge Pro early access (top of page)" />
        </div>
      </Container>

      <section aria-labelledby="features" className="mt-24">
        <Container>
          <SectionHeading id="features" eyebrow="What’s inside">Everything you run a coaching business on</SectionHeading>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PRO_FEATURES.map((f, i) => (
              <li key={f.title} data-reveal style={revealDelay(i % 3)} className="rounded-2xl bg-card p-6 shadow-ring">
                <h3 className="text-lg font-medium text-ink">{f.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-text">{f.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="timeline" className="mt-24">
        <Container className="max-w-4xl">
          <SectionHeading id="timeline" eyebrow="What happens next">From the list to your first client</SectionHeading>
          <ol className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              ['Now', 'Join the early-access list. You’ll get short updates on what’s being built, about every 3 days.'],
              ['February', 'The demo opens to the list first. Try it with demo clients before you move anything.'],
              ['Launch', 'Import your clients from a spreadsheet and start on the free plan, or pick a paid one.'],
            ].map(([when, what], i) => (
              <li key={when} data-reveal style={revealDelay(i)} className="rounded-2xl border border-line p-5">
                <div className="text-sm font-medium text-gold-ink">{when}</div>
                <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted-text">{what}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {guides.length > 0 && (
        <section aria-labelledby="read-more" className="mt-24">
          <Container className="max-w-4xl">
            <SectionHeading id="read-more" eyebrow="Read more">Before the demo opens</SectionHeading>
            <ul className="mt-8 grid gap-3">
              {guides.map(g => (
                <li key={g!.slug}>
                  <a href={articlePath(g!.slug)} className="flex items-center justify-between gap-4 rounded-2xl bg-card px-5 py-4 shadow-ring hover:text-ink">
                    <span>
                      <span className="block font-medium text-ink">{g!.h1}</span>
                      <span className="mt-0.5 block text-sm text-muted-text">{g!.dek}</span>
                    </span>
                    <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-ink" />
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <Container className="max-w-4xl">
        <SignupBand source="early_access" cta="Get early access" heading="Get the demo before anyone else" />
      </Container>

      <Faq items={PRO_FAQ} />
    </>
  );
}

export function ProAdPage({ page }: { page: LandingPage }) {
  const ad = PRO_ADS[page.proAd!];
  return (
    <>
      <Container className="max-w-3xl pt-12 sm:pt-20">
        <div className="text-[0.9375rem] font-medium text-gold-ink">{ad.eyebrow}</div>
        <h1 className="mt-3 text-[2.5rem] leading-[1.05] font-medium tracking-[-0.03em] text-balance text-ink sm:text-[3.5rem]">
          <AccentHeading text={ad.h1} accent={ad.h1Accent} />
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-text">{ad.intro}</p>
        <div className="mt-8">
          <EarlyAccessForm source={ad.source} cta={ad.cta} label="CalBudge Pro early access (top of page)" />
        </div>
        {ad.blocks.map(b => (
          <section key={b.heading} className="mt-14">
            <h2 className="text-[1.625rem] leading-tight font-medium tracking-[-0.02em] text-ink">{b.heading}</h2>
            {b.body && <p className="mt-3 text-[1.0625rem] leading-relaxed text-muted-text">{b.body}</p>}
            {b.list && (
              <ul className="mt-4 list-disc space-y-2 pl-5 text-[1.0625rem] leading-relaxed text-muted-text marker:text-gold-ink">
                {b.list.map(l => <li key={l}>{l}</li>)}
              </ul>
            )}
          </section>
        ))}
        <SignupBand source={ad.source} cta={ad.cta} heading="See it before it opens" />
        <p className="mt-6 text-sm text-hint-text">
          More about CalBudge Pro: <a href="/pro" className="underline">the full announcement</a>.
        </p>
      </Container>
      <Faq items={PRO_FAQ.slice(0, 4)} />
    </>
  );
}
