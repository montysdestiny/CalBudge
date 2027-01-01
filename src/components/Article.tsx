import { ArrowRight } from 'lucide-react';
import { Faq } from '@/components/HomeContent';
import EarlyAccessForm from '@/components/EarlyAccessForm';
import RichText from '@/components/RichText';
import { Container, revealDelay } from '@/components/Section';
import { Fragment, useEffect, useState } from 'react';
import CoachTool from '@/components/CoachTools';
import { ARTICLES, type Article, type ArticleBlock, articlePath, findArticle, isConsumerGuide } from '@/lib/articles';
import { PRO_IN_HUB } from '@/lib/coachSeo';
import { INTEGRATION_GROUPS, INTEGRATION_GROUPS_ES, INTEGRATIONS } from '@/lib/integrations';
import { track } from '@/lib/consent';
import { type Lang, ui } from '@/lib/i18n';
import type { LandingPage } from '@/lib/pages';
import { SOURCES } from '@/lib/sources';

// Guide pages (kind 'article') and the guides index (kind 'guides'). Fully
// prerendered: no wizard here, the CTA links to the matching calculator.

export function formatDateEs(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  const months = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  return `${d} de ${months[m - 1]} de ${y}`;
}

export function formatDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${d} ${months[m - 1]} ${y}`;
}

function Block({ block, mark = false }: { block: ArticleBlock; mark?: boolean }) {
  if ('h2' in block) {
    return <h2 className="mt-12 scroll-mt-24 text-[1.625rem] leading-tight font-medium tracking-[-0.02em] text-ink">{block.h2}</h2>;
  }
  if ('p' in block) {
    return (
      <p className="mt-4 text-[1.0625rem] leading-relaxed text-muted-text">
        <RichText text={block.p} mark={mark} />
      </p>
    );
  }
  if ('list' in block) {
    return (
      <ul className="mt-4 list-disc space-y-2 pl-5 text-[1.0625rem] leading-relaxed text-muted-text marker:text-gold-ink">
        {block.list.map(item => (
          <li key={item}>
            <RichText text={item} mark={mark} />
          </li>
        ))}
      </ul>
    );
  }
  if ('table' in block) {
    const { columns, rows, caption } = block.table;
    return (
      <figure className="mt-6">
        <div className="overflow-x-auto rounded-xl bg-card shadow-ring">
          <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line text-hint-text">
                {columns.map(c => (
                  <th key={c} scope="col" className="px-4 py-3 font-medium">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(row => (
                <tr key={row.join('|')} className="border-b border-line last:border-0">
                  {row.map((cell, i) =>
                    i === 0 ? (
                      <th key={i} scope="row" className="px-4 py-3 font-medium text-ink">{cell}</th>
                    ) : (
                      <td key={i} className="px-4 py-3 text-muted-text tabular-nums">{cell}</td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {caption && <figcaption className="mt-2 text-sm text-hint-text">{caption}</figcaption>}
      </figure>
    );
  }
  return (
    <aside className="mt-8 rounded-xl border-l-4 border-accent bg-card px-5 py-4 text-base leading-relaxed text-muted-text shadow-ring">
      <RichText text={block.tip} mark={mark} />
    </aside>
  );
}

function GuideCard({ article, index }: { article: Article; index: number }) {
  return (
    <li data-reveal style={revealDelay(index)}>
      <a
        href={articlePath(article.slug)}
        className="group flex h-full flex-col rounded-2xl bg-card p-6 shadow-ring transition-shadow duration-150 hover:shadow-[0_0_0_1px_var(--color-ink),0_6px_18px_-8px_rgb(27_42_74/0.35)]"
      >
        <span className="text-sm text-hint-text">{article.readMinutes} {ui(article.lang).minRead}</span>
        <span className="mt-2 text-lg leading-snug font-medium tracking-tight text-ink">{article.h1}</span>
        <span className="mt-2 flex-1 text-sm leading-relaxed text-muted-text">{article.dek}</span>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink">
          {(c => article.section === 'tools' ? c.tool : article.section === 'templates' ? c.template : article.hubOf ? c.hub : c.guide)(ui(article.lang).card)}
          <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
        </span>
      </a>
    </li>
  );
}

function CalculatorCta({ path, label, coach, lang }: { path: string; label: string; coach?: boolean; lang?: Lang }) {
  return (
    <section className="dark-band mt-20 mx-3 rounded-[28px] bg-ink py-14 text-center sm:mx-6 sm:py-16 ledger-lines">
      <Container>
        <h2 className="mx-auto max-w-2xl text-3xl leading-tight font-medium tracking-[-0.025em] text-balance text-paper sm:text-4xl">
          {coach ? ui(lang).bandTitle : 'Get your own numbers in about a minute'}
        </h2>
        <p className="mt-3 text-base text-onink-text">{coach ? ui(lang).bandText : 'Free, no signup. The same formulas as this guide.'}</p>
        <a
          href={path}
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-base font-medium text-ink transition-colors duration-150 hover:bg-accent-hover"
        >
          {label}
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </a>
      </Container>
    </section>
  );
}


/** Breadcrumb for coach pages: For coaches › the hub or section. */
function CoachCrumb({ a }: { a: Article }) {
  const t = ui(a.lang);
  const es = a.lang === 'es';
  const hubArt = a.hub ? ARTICLES.find(x => x.hubOf === a.hub && x.lang === a.lang) : undefined;
  const sec = a.section === 'tools' || a.section === 'templates' || a.section === 'integrations' ? a.section : null;
  const secPath = sec ? (es ? `/es/${({ tools: 'herramientas', templates: 'plantillas', integrations: 'integraciones' } as const)[sec]}` : `/${sec}`) : '';
  const crumb = sec ? [t.sections[sec], secPath] : hubArt ? [hubArt.linkLabel, articlePath(hubArt.slug)] : null;
  return (
    <>
      <a href={t.toolsPath} className="hover:text-ink">{t.forCoaches}</a>
      {crumb && !a.indexOf && !a.hubOf && (
        <>
          {' '}<span aria-hidden="true">›</span>{' '}
          <a href={crumb[1]} className="hover:text-ink">{crumb[0]}</a>
        </>
      )}
    </>
  );
}

/** The CTA that follows the page (from the SEO board: "Title → specific CTA that scrolls with the page"). Always shown once scrolled; no close. */
function StickyCta({ a }: { a: Article }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 520);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-[#0b0f1a]/95 backdrop-blur transition-transform duration-300 ${show ? 'translate-y-0' : 'translate-y-full'}`}
    >
      <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 py-3">
        <p className="hidden flex-1 text-sm text-onink-text sm:block">
          <span className="font-medium text-white">CalBudge Pro</span>{ui(a.lang).sticky}
        </p>
        <a
          href={a.calculator.path}
          onClick={() => track('coach_sticky_cta', { page: a.slug })}
          tabIndex={show ? 0 : -1}
          className="flex-1 rounded-full bg-accent px-5 py-2.5 text-center text-sm font-medium text-ink hover:bg-accent-hover sm:flex-none"
        >
          {a.calculator.label}
        </a>
      </div>
    </div>
  );
}

/** The demo step of the coach funnel: the short product video, then the sign-up. */
function CoachDemo({ side = false, lang }: { side?: boolean; lang?: Lang }) {
  const t = ui(lang);
  if (side) {
    return (
      <section aria-label="CalBudge Pro demo" className="rounded-2xl bg-card p-4 shadow-ring">
        <video className="block aspect-[4/5] max-h-[52vh] w-full rounded-xl bg-[#0b0f1a] object-cover" src={lang === 'es' ? '/sales/vsl-es.mp4' : '/sales/vsl.mp4'} poster={lang === 'es' ? '/sales/vsl-es-poster.jpg' : '/sales/vsl-poster.jpg'} muted loop playsInline autoPlay preload="none" aria-label={t.sideTitle} />
        <p className="mt-3 text-sm font-medium text-ink">{t.sideTitle}</p>
        <p className="mt-1 text-xs leading-relaxed text-muted-text">{t.sideText}</p>
        <div className="mt-3">
          <EarlyAccessForm source="coach_article" cta={t.demoCta} label="CalBudge Pro early access (beside the tool)" compact stacked lang={lang} />
        </div>
      </section>
    );
  }
  return (
    <section aria-labelledby="coach-demo" className="mt-14 grid items-center gap-6 rounded-2xl bg-card p-6 shadow-ring sm:grid-cols-[0.9fr_1.1fr]">
      <video className="block aspect-[4/5] w-full rounded-xl bg-[#0b0f1a]" src={lang === 'es' ? '/sales/vsl-es.mp4' : '/sales/vsl.mp4'} poster={lang === 'es' ? '/sales/vsl-es-poster.jpg' : '/sales/vsl-poster.jpg'} muted loop playsInline autoPlay preload="none" aria-label="CalBudge Pro in 14 seconds: five apps become one, then the Needs attention list, payments, the lead pipeline and the import tool" />
      <div>
        <h2 id="coach-demo" className="text-xl font-medium text-ink">{t.demoTitle}</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-text">{t.demoText}</p>
        <a href="/pro#demo-try" className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
          {t.demoTry} <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </a>
        <div className="mt-5">
          <EarlyAccessForm source="coach_article" cta={t.demoCta} label="CalBudge Pro early access" lang={lang} />
        </div>
      </div>
    </section>
  );
}

/** Halfway down a coach article: the demo offer, with the email field right there. */
function MidCta({ a }: { a: Article }) {
  const tool = /^\/(es\/)?(tools|templates|herramientas|plantillas)\//.test(a.calculator.path);
  const t = ui(a.lang);
  return (
    <aside aria-label="CalBudge Pro early access" className="mt-10 rounded-2xl border border-[rgb(229_185_78/0.6)] bg-card p-6 shadow-ring">
      <p className="text-sm font-medium text-gold-ink">{t.midEyebrow}</p>
      <p className="mt-1 text-lg leading-snug font-medium text-ink">{t.midTitle}</p>
      <p className="mt-1 text-sm leading-relaxed text-muted-text">{t.midText}</p>
      <div className="mt-4">
        <EarlyAccessForm source="coach_article" cta={t.demoCta} label="CalBudge Pro early access (mid-article)" compact lang={a.lang} />
      </div>
      {tool && (
        <a href={a.calculator.path} onClick={() => track('coach_mid_tool', { page: a.slug })} className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
          {t.midFree} {a.calculator.label} <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </a>
      )}
    </aside>
  );
}

const TEMPLATE_OK = 'cb_template_email';

/** Template downloads need an email first (remembered in this browser, so it's asked once). */
function Downloads({ a }: { a: Article }) {
  const [ok, setOk] = useState(false);
  useEffect(() => { try { setOk(localStorage.getItem(TEMPLATE_OK) === '1'); } catch { /* private mode */ } }, []);
  const files = a.downloads!;
  const t = ui(a.lang);
  function fetchAll() {
    for (const d of files) {
      const link = document.createElement('a');
      link.href = d.href; link.download = '';
      document.body.appendChild(link); link.click(); link.remove();
    }
    track('template_download', { template: a.slug });
  }
  if (!ok) {
    return (
      <section aria-label="Download" className="mt-8 rounded-2xl bg-card p-6 shadow-ring">
        <h2 className="text-lg font-medium text-ink">{t.dlTitle}</h2>
        <p className="mt-1 mb-4 text-sm text-muted-text">{t.dlText} {files[0].note}</p>
        <EarlyAccessForm
          source="template"
          cta={t.dlCta}
          label="Email to download the template"
          interest={a.slug}
          compact
          lang={a.lang}
          doneText={t.dlDone}
          onDone={() => { try { localStorage.setItem(TEMPLATE_OK, '1'); } catch { /* private mode */ } fetchAll(); setOk(true); }}
        />
      </section>
    );
  }
  return (
    <section aria-label="Downloads" className="mt-8 space-y-3">
      {files.map(d => (
        <div key={d.href} className="rounded-2xl bg-card p-5 shadow-ring">
          <a href={d.href} download onClick={() => track('template_download', { template: a.slug })} className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-base font-medium text-ink hover:bg-accent-hover">
            {d.label}
            <ArrowRight aria-hidden="true" className="h-4 w-4 rotate-90" />
          </a>
          <p className="mt-2 text-sm text-muted-text">{d.note}</p>
        </div>
      ))}
    </section>
  );
}

/** Under a hub page: its guides, tools, templates and comparisons. */
function HubList({ hub, lang }: { hub: NonNullable<Article['hubOf']>; lang?: Lang }) {
  const t = ui(lang);
  const inHub = ARTICLES.filter(x => x.hub === hub && x.lang === lang);
  const pro = lang ? [] : PRO_IN_HUB[hub].map(findArticle).filter((x): x is Article => !!x);
  const groups: [string, Article[]][] = [
    [t.hubGroups.guides, [...inHub.filter(x => !x.section && x.stage !== 'bottom'), ...pro]],
    [t.hubGroups.tools, inHub.filter(x => x.section === 'tools')],
    [t.hubGroups.templates, inHub.filter(x => x.section === 'templates')],
    [t.hubGroups.comparisons, inHub.filter(x => !x.section && x.stage === 'bottom')],
  ];
  const others = ARTICLES.filter(x => x.hubOf && x.hubOf !== hub && x.lang === lang);
  return (
    <>
      {groups.filter(([, list]) => list.length).map(([name, list]) => (
        <section key={name} className="mt-12">
          <h2 className="text-[1.5rem] leading-tight font-medium tracking-tight text-ink">{name}</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {list.map((x, i) => <GuideCard key={x.slug} article={x} index={i} />)}
          </ul>
        </section>
      ))}
      <p className="mt-10 text-sm text-hint-text">
        {t.otherHubs}{' '}
        {others.map((h, i) => (
          <span key={h.slug}>{i > 0 && ' · '}<a href={articlePath(h.slug)} className="underline underline-offset-2 hover:text-ink">{h.linkLabel}</a></span>
        ))}
      </p>
    </>
  );
}

/** Under /tools, /templates and /integrations: every page in the section. */
function SectionIndex({ of, lang }: { of: NonNullable<Article['indexOf']>; lang?: Lang }) {
  const t = ui(lang);
  const list = ARTICLES.filter(x => x.section === of && x.lang === lang);
  if (of === 'integrations') {
    const byGroup = new Map<string, Article[]>();
    for (const i of INTEGRATIONS) {
      const g = (lang === 'es' ? INTEGRATION_GROUPS_ES : INTEGRATION_GROUPS)[i.kind];
      const art = list.find(x => (x.en ?? x.slug) === i.slug)!;
      byGroup.set(g, [...(byGroup.get(g) ?? []), art]);
    }
    return (
      <>
        {[...byGroup].map(([g, arts]) => (
          <section key={g} className="mt-10">
            <h2 className="text-[1.375rem] font-medium tracking-tight text-ink">{g}</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {arts.map(x => (
                <li key={x.slug}><a href={articlePath(x.slug)} className="inline-block rounded-full bg-card px-4 py-2 text-sm font-medium text-ink shadow-ring hover:shadow-[0_0_0_1px_var(--color-ink)]">{x.linkLabel}</a></li>
              ))}
            </ul>
          </section>
        ))}
      </>
    );
  }
  return (
    <ul className="mt-10 grid gap-4 sm:grid-cols-2">
      {list.map((x, i) => <GuideCard key={x.slug} article={x} index={i} />)}
      {of === 'tools' && (
        <li>
          <a href="/coaches" className="group flex h-full flex-col rounded-2xl bg-card p-6 shadow-ring transition-shadow duration-150 hover:shadow-[0_0_0_1px_var(--color-ink),0_6px_18px_-8px_rgb(27_42_74/0.35)]">
            <span className="text-sm text-hint-text">{t.card.freeTool}</span>
            <span className="mt-2 text-lg leading-snug font-medium tracking-tight text-ink">{t.bulkTitle}</span>
            <span className="mt-2 flex-1 text-sm leading-relaxed text-muted-text">{t.bulkText}</span>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink">{t.card.tool} <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" /></span>
          </a>
        </li>
      )}
    </ul>
  );
}

export function ArticlePage({ page }: { page: LandingPage }) {
  const a = page.article!;
  const related = a.related.map(findArticle).filter((r): r is Article => !!r);
  // The mid-article CTA goes before the third section heading (coach articles long enough to have one).
  const h2s = a.body.flatMap((b, i) => ('h2' in b ? [i] : []));
  const midAt = a.coach && !a.indexOf && !a.hubOf && h2s.length >= 3 ? h2s[2] : -1;
  // Every coach page (articles, tools, templates, hubs, integrations): the demo video sits beside the content.
  const wide = !!a.coach;
  const t = ui(a.lang);

  // Draw the gold marker under each bold phrase as it scrolls into view.
  useEffect(() => {
    if (!a.coach) return;
    const marks = document.querySelectorAll('.coach-mark');
    if (!('IntersectionObserver' in window)) { marks.forEach(m => m.classList.add('in')); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -15% 0px' });
    marks.forEach(m => io.observe(m));
    return () => io.disconnect();
  }, [a.slug, a.coach]);

  return (
    <article>
      <Container className={`${wide ? 'max-w-6xl' : 'max-w-3xl'} pt-12 sm:pt-16`}>
       <div className={wide ? 'lg:grid lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-10' : undefined}>
       <div className="min-w-0">
        {!a.about && (
          <nav aria-label="Breadcrumb" className="text-sm text-hint-text">
            {a.coach ? <CoachCrumb a={a} /> : a.pro ? <a href="/pro" className="hover:text-ink">CalBudge Pro</a> : <a href="/guides" className="hover:text-ink">Guides</a>}
          </nav>
        )}
        <h1 className="mt-3 text-[2.25rem] leading-[1.08] font-medium tracking-[-0.03em] text-balance text-ink sm:text-[3rem]">{a.h1}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-text">{a.dek}</p>
        <p className="mt-4 text-sm text-hint-text">
          {a.about ? 'Updated ' : <>{t.by} <a href="/about" className="underline decoration-line underline-offset-2 hover:text-ink">Alexander Montgomery</a> · {a.updated ? t.updated : ''}</>}
          <time dateTime={a.updated ?? a.published}>{a.lang === 'es' ? formatDateEs(a.updated ?? a.published) : formatDate(a.updated ?? a.published)}</time> · {a.readMinutes} {t.minRead}
        </p>

        {a.widget && (
          <>
            <CoachTool kind={a.widget} slug={a.slug} lang={a.lang} />
            {/* Phones: the demo straight after the tool. Wide screens: it sits beside the tool (aside below). */}
            <div className="lg:hidden"><CoachDemo lang={a.lang} /></div>
          </>
        )}

        <section aria-labelledby="short-answer" className="mt-8 rounded-2xl bg-card p-6 shadow-ring">
          <h2 id="short-answer" className="text-sm font-medium text-gold-ink">{a.coach ? t.tldr : 'The short answer'}</h2>
          <p className="mt-2 text-[1.0625rem] leading-relaxed text-ink">{a.shortAnswer}</p>
          <a href={a.calculator.path} className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
            {a.calculator.label}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </section>


        {a.downloads && <Downloads a={a} />}

        {a.body.map((block, i) => (
          <Fragment key={i}>
            {i === midAt && <MidCta a={a} />}
            <Block block={block} mark={a.coach} />
          </Fragment>
        ))}

        {a.hubOf && <HubList hub={a.hubOf} lang={a.lang} />}
        {a.indexOf && <SectionIndex of={a.indexOf} lang={a.lang} />}

        {a.sources && a.sources.length > 0 && (
          <section aria-labelledby="references" className="mt-12">
            <h2 id="references" className="text-lg font-medium text-ink">{t.references}</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted-text">
              {a.sources.map(id => {
                const s: { text: string; url?: string } = SOURCES[id];
                return (
                  <li key={id}>
                    {s.text}
                    {s.url && (
                      <>
                        {' '}
                        <a href={s.url} rel="noopener" className="break-all underline decoration-line underline-offset-2 hover:text-ink">{s.url.replace('https://', '')}</a>
                      </>
                    )}
                  </li>
                );
              })}
            </ol>
          </section>
        )}

        {a.coach && !a.widget && <div className="lg:hidden"><CoachDemo lang={a.lang} /></div>}

        {a.pro && !a.coach && (
          <section aria-labelledby="pro-signup" className="mt-12 rounded-2xl bg-card p-6 shadow-ring">
            <h2 id="pro-signup" className="text-lg font-medium text-ink">Get the demo first</h2>
            <p className="mt-1 mb-4 text-sm text-muted-text">The early-access list gets the CalBudge Pro demo in February 2027, before anyone else.</p>
            <EarlyAccessForm source="article" />
          </section>
        )}

        {!a.pro && !a.coach && <p className="mt-12 border-t border-line pt-5 text-sm leading-relaxed text-hint-text">
          This guide is general information, not medical advice. If you have a medical condition, are pregnant or have a
          history of disordered eating, talk to a doctor or registered dietitian before changing how you eat.
        </p>}
       </div>
       {wide && (
         <aside className="hidden lg:block">
           <div className="sticky top-24 pt-2"><CoachDemo side lang={a.lang} /></div>
         </aside>
       )}
       </div>
      </Container>

      <Faq items={a.faqs} title={a.lang ? t.faq : undefined} />

      {related.length > 0 && (
        <nav aria-labelledby="related-guides" className="mt-24">
          <Container>
            <h2 id="related-guides" className="text-[1.75rem] leading-tight font-medium tracking-tight text-ink">{a.coach ? t.keepReading : 'Related guides'}</h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {related.map((r, i) => (
                <GuideCard key={r.slug} article={r} index={i} />
              ))}
            </ul>
          </Container>
        </nav>
      )}

      <CalculatorCta path={a.calculator.path} label={a.calculator.label} coach={a.coach} lang={a.lang} />
      {a.coach && <><div aria-hidden="true" className="h-20" /><StickyCta a={a} /></>}
    </article>
  );
}

export function GuidesIndex({ page }: { page: LandingPage }) {
  return (
    <>
      <Container className="pt-12 sm:pt-16">
        <h1 className="text-[2.5rem] leading-[1.05] font-medium tracking-[-0.03em] text-ink sm:text-[3.5rem]">{page.h1}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-text">{page.intro}</p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ARTICLES.filter(isConsumerGuide).map((a, i) => (
            <GuideCard key={a.slug} article={a} index={i} />
          ))}
        </ul>
        <h2 className="mt-16 text-[1.75rem] leading-tight font-medium tracking-tight text-ink">For coaches</h2>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted-text">Running the business side of coaching: leads, client data and payments, with free tools and templates.</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ARTICLES.filter(a => a.hubOf && !a.lang).map((a, i) => (
            <GuideCard key={a.slug} article={a} index={i} />
          ))}
        </ul>
        <p className="mt-4 text-sm text-hint-text">
          <a href="/tools" className="underline underline-offset-2 hover:text-ink">Free tools</a> ·{' '}
          <a href="/templates" className="underline underline-offset-2 hover:text-ink">Templates</a> ·{' '}
          <a href="/guides/best-apps-for-online-fitness-coaches" className="underline underline-offset-2 hover:text-ink">Coaching apps compared</a> ·{' '}
          <a href="/integrations" className="underline underline-offset-2 hover:text-ink">Integrations</a>
        </p>
        <h2 className="mt-16 text-[1.75rem] leading-tight font-medium tracking-tight text-ink">How CalBudge compares</h2>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted-text">Honest side-by-sides with the calculators and tracking apps people weigh it against.</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ARTICLES.filter(a => a.comparison).map((a, i) => (
            <GuideCard key={a.slug} article={a} index={i} />
          ))}
        </ul>
        <h2 className="mt-16 text-[1.75rem] leading-tight font-medium tracking-tight text-ink">Macros by calorie target</h2>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted-text">Protein, carbs and fat for common daily targets, at different bodyweights, and how to split each into meals.</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {ARTICLES.filter(a => a.series === 'calories').map(a => (
            <li key={a.slug}>
              <a href={articlePath(a.slug)} className="inline-block rounded-full bg-card px-4 py-2 text-sm font-medium text-ink shadow-ring hover:shadow-[0_0_0_1px_var(--color-ink)]">{a.linkLabel}</a>
            </li>
          ))}
        </ul>
        <h2 className="mt-16 text-[1.75rem] leading-tight font-medium tracking-tight text-ink">Protein by bodyweight</h2>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted-text">How much protein to eat a day and per meal at your weight, by goal, with food amounts.</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {ARTICLES.filter(a => a.series === 'protein').map(a => (
            <li key={a.slug}>
              <a href={articlePath(a.slug)} className="inline-block rounded-full bg-card px-4 py-2 text-sm font-medium text-ink shadow-ring hover:shadow-[0_0_0_1px_var(--color-ink)]">{a.linkLabel}</a>
            </li>
          ))}
        </ul>
      </Container>
      <CalculatorCta path="/" label="Calculate my budget" />
    </>
  );
}
