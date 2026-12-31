import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, CalendarCheck, Check, ChevronDown, Inbox, Lock, Mail, MousePointerClick, Play, RotateCcw, ShieldCheck, Sparkles, UserPlus, Wallet, X } from 'lucide-react';
import EarlyAccessForm from '@/components/EarlyAccessForm';
import { Faq } from '@/components/HomeContent';
import { Container, SectionHeading, revealDelay } from '@/components/Section';
import { track } from '@/lib/consent';
import type { LandingPage } from '@/lib/pages';
import { PRO_ADS } from '@/lib/pro';
import type { SignupSource } from '@/lib/earlyAccess';
import { PROMO_LIVE, BANNER, COMPARE, COMPARE_CHECKED, FLOW, FOUNDING, OFFER_STACK, VARIANTS, type SalesVariant, GUARANTEE, INTEGRATIONS, OUTPUTS, PAINS, DEMO_ADVERTORIAL, DEMO_SOURCE, PILLARS, SCARCITY, SALES, SALES_ADDONS, SALES_FAQ, SALES_PLANS, SALES_SOURCE } from '@/lib/proSales';
import { cn } from '@/lib/utils';
import BRAND from '@/lib/brandIcons.json';

// /pro/start: the first CalBudge Pro sales page, all on one page, in Pro's dark look.
// Order: banner, fold (headline + button, VSL beside it), problem -> solution rows, the three
// pillars (each with its own loop), the agent demo, pricing and checkout, FAQ.
// Content lives in lib/proSales.ts.

const env = import.meta.env as Record<string, string | undefined>;
/** After launch: Pro's checkout URL. Until then the pricing step ends in an email capture. */
const CHECKOUT = env.VITE_PRO_CHECKOUT_URL;

/** **bold** markers in copy, rendered as <strong>. */
function Rich({ text }: { text: string }) {
  return <>{text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i} className="font-bold text-[#f2f5fa]">{part}</strong> : part))}</>;
}

/** Time left until `iso`, ticking each second. Renders nothing on the server (no hydration mismatch). */
function useCountdown(iso: string) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  if (now == null) return null;
  const ms = Math.max(0, new Date(iso).getTime() - now);
  return { d: Math.floor(ms / 864e5), h: Math.floor(ms / 36e5) % 24, m: Math.floor(ms / 6e4) % 60, s: Math.floor(ms / 1e3) % 60, over: ms === 0 };
}

function Countdown({ iso, label, big = false, center = false }: { iso: string; label: string; big?: boolean; center?: boolean }) {
  if (!PROMO_LIVE) return null;
  return <CountdownInner iso={iso} label={label} big={big} center={center} />;
}

function CountdownInner({ iso, label, big, center }: { iso: string; label: string; big: boolean; center: boolean }) {
  const t = useCountdown(iso);
  const cell = (n: number, u: string) => (
    <span className="flex flex-col items-center rounded-xl bg-[#0b0f1a] px-2.5 py-1.5 shadow-[inset_0_0_0_1px_rgb(229_185_78/0.35)]">
      <span className={cn('font-bold tabular-nums text-[#f2f5fa]', big ? 'text-3xl sm:text-4xl' : 'text-xl sm:text-2xl')}>{String(n).padStart(2, '0')}</span>
      <span className="text-[0.6875rem] tracking-wider text-hint-text uppercase">{u}</span>
    </span>
  );
  return (
    <div className={cn('flex flex-wrap items-center gap-3', center && 'justify-center text-center')}>
      <span className={cn('font-medium', big ? 'w-full text-base text-accent' : 'text-sm text-muted-text')}>{label}</span>
      {t && !t.over ? <span className="flex gap-1.5">{cell(t.d, 'days')}{cell(t.h, 'hrs')}{cell(t.m, 'min')}{cell(t.s, 'sec')}</span> : <span className="text-sm text-hint-text">{t?.over ? 'Closed' : '…'}</span>}
    </div>
  );
}

/** Dismissible discount banner above the header (template: see BANNER in lib/proSales.ts). */
export function SalesBanner({ demo = false }: { demo?: boolean }) {
  if (demo) return <EarlyAccessBanner />;
  return PROMO_LIVE ? <SalesBannerInner /> : null;
}

/** The advertorial's banner: the seasonal banner's look, but not seasonal: no code, no countdown. */
function EarlyAccessBanner() {
  const b = DEMO_ADVERTORIAL.banner;
  const [open, setOpen] = useState(true);
  useEffect(() => {
    try {
      if (localStorage.getItem(b.storageKey) === 'closed') setOpen(false);
    } catch { /* storage blocked: keep it open */ }
  }, [b.storageKey]);
  if (!open) return null;
  return (
    <div className="relative z-50 bg-accent text-[#131e36]">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-3 py-2 pr-10 pl-4 text-sm font-medium">
        <span>{b.text}</span>
        <a href="#signup" onClick={() => track('advertorial_banner_cta')} className="inline-flex shrink-0 items-center gap-1 rounded-md bg-[#131e36] px-3 py-1 text-xs font-bold text-accent hover:bg-[#1b2a4a]">
          {b.cta} <ArrowRight aria-hidden="true" className="h-3 w-3" />
        </a>
        <button type="button" aria-label="Close the banner" onClick={() => { setOpen(false); try { localStorage.setItem(b.storageKey, 'closed'); } catch { /* ignore */ } }} className="absolute right-3 cursor-pointer rounded p-1 hover:bg-black/10">
          <X aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}


function SalesBannerInner() {
  const [open, setOpen] = useState(true);
  useEffect(() => {
    try {
      if (localStorage.getItem(BANNER.storageKey) === 'closed') setOpen(false);
    } catch { /* storage blocked: keep it open */ }
  }, []);
  if (!open) return null;
  return (
    <div className="relative z-50 bg-accent text-[#131e36]">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-3 px-10 py-2 text-sm font-medium">
        <span>
          {BANNER.text} <strong className="rounded bg-[#131e36] px-1.5 py-0.5 font-bold tracking-wider text-accent">{BANNER.code}</strong>
          <BannerLeft />
        </span>
        <a href="#pricing" onClick={() => track('sales_banner_cta')} className="hidden rounded-md bg-[#131e36] px-3 py-1 text-xs font-bold text-accent hover:bg-[#1b2a4a] sm:inline-flex sm:items-center sm:gap-1">
          See pricing <ArrowRight aria-hidden="true" className="h-3 w-3" />
        </a>
        <a href="#pricing" onClick={() => track('sales_banner_cta')} className="rounded-md bg-[#131e36] px-2 py-1 text-xs font-bold text-accent sm:hidden" aria-label="See pricing">
          <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
        </a>
        <button
          type="button"
          aria-label="Close the offer banner"
          onClick={() => {
            setOpen(false);
            try { localStorage.setItem(BANNER.storageKey, 'closed'); } catch { /* ignore */ }
          }}
          className="absolute right-3 cursor-pointer rounded p-1 hover:bg-black/10"
        >
          <X aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

function BannerLeft() {
  const t = useCountdown(SCARCITY.codeEnds);
  if (!t || t.over) return null;
  return <span className="ml-2 hidden font-bold tabular-nums sm:inline">· ends in {t.d}d {t.h}h {t.m}m</span>;
}

/** The page's own menu. Paid traffic: only links that stay on the page. */
export function SalesNav({ variant, demo = false }: { variant?: SalesVariant; demo?: boolean }) {
  const link = 'block rounded-lg px-3 py-2 hover:bg-hover-tint hover:text-ink';
  const items = demo ? [['#said', 'What coaches say'], ['#demo-try', 'Demo'], ['/guides', 'Guides'], ['/coaches', 'For coaches']] : variant === 'hot' ? [['#pricing', 'Pricing'], ['#guarantee', 'Guarantee']] : variant === 'warm' ? [['#offer', 'Offer'], ['#guarantee', 'Guarantee'], ['#compare', 'Compare'], ['#pricing', 'Pricing']] : [['#pillars', 'Features'], ['#demo', 'Demo'], ['#pricing', 'Pricing'], ['#faq', 'FAQ']];
  return (
    <nav aria-label="Page menu" className="flex items-center gap-1 text-sm text-muted-text sm:gap-2">
      <div className="hidden items-center gap-1 md:flex">
        {items.map(([h, l]) => <a key={h} href={h} className={link}>{l}</a>)}
      </div>
      <details className="relative md:hidden">
        <summary aria-label="Menu" className={cn(link, 'flex min-h-10 cursor-pointer list-none items-center gap-1 px-2 [&::-webkit-details-marker]:hidden')}>
          <span className="max-[379px]:sr-only">Menu</span> <ChevronDown aria-hidden="true" className="h-4 w-4" />
        </summary>
        <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-card p-2 shadow-ring">
          {items.map(([h, l]) => <a key={h} href={h} className={link}>{l}</a>)}
        </div>
      </details>
      {demo ? (
        <a href="#signup" onClick={() => track('advertorial_nav_cta')} className="sales-btn sales-btn-silver min-h-10 px-3 sm:px-4">Get early access</a>
      ) : (
        <a href="#pricing" onClick={() => track('sales_import_cta', { where: 'nav' })} className="sales-btn sales-btn-silver min-h-10 px-3 sm:px-4">
          <span className="sm:hidden">Import clients</span>
          <span className="hidden sm:inline">{SALES.navCta}</span>
        </a>
      )}
    </nav>
  );
}

/** The headline with one word highlighted (a gold marker under it), so it scans in one look. */
function Headline({ text, mark }: { text: string; mark: string }) {
  const at = text.lastIndexOf(mark);
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <span className="sales-mark">{mark}</span>
      {text.slice(at + mark.length)}
    </>
  );
}

const CONFETTI = Array.from({ length: 22 }, (_, i) => ({ x: ((i * 47) % 100) - 50, d: 0.6 + ((i * 13) % 7) / 10, c: ['#e5b94e', '#f3dc8f', '#6fcf8e', '#9fb6ef'][i % 4], r: (i * 61) % 360 }));
const COL_SHORT = ['Lead', 'Call', 'Onboarding', 'Client'];

/** Starts on the visitor's click, types the draft, waits for their Approve, then runs to the payment. */
function AgentDemo({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(-1);
  const [typed, setTyped] = useState(0);
  const [revenue, setRevenue] = useState(1530);
  const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const last = FLOW.steps.length - 1;

  useEffect(() => {
    if (step < 0 || step === 2) return;
    if (step === last) {
      onDone();
      // Count the month's revenue up by the new client's payment.
      let n = 0;
      const id = setInterval(() => { n += 1; setRevenue(1530 + Math.round((120 * n) / 24)); if (n >= 24) clearInterval(id); }, 30);
      return () => clearInterval(id);
    }
    if (step === 1 && !reduced && typed < FLOW.draft.length) {
      const t = setTimeout(() => setTyped(n => Math.min(FLOW.draft.length, n + 3)), 16);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setStep(s => s + 1), step === 0 ? 1100 : 1300);
    return () => clearTimeout(t);
  }, [step, typed, reduced, onDone, last]);

  function start() { setTyped(0); setRevenue(1530); setStep(0); track('sales_demo_start'); }
  const col = step >= 6 ? 3 : step >= 5 ? 1 : 0;
  const shown = reduced ? FLOW.draft : FLOW.draft.slice(0, typed);
  const stage = (n: number) => cn('transition-all duration-500', step >= n ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0');

  return (
    <div className="sales-glow relative rounded-[2rem] p-[2px]">
      <div className="relative overflow-hidden rounded-[calc(2rem-2px)] bg-[#0f1522]">
        {/* Top bar: steps, progress and the month's revenue */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3">
          <ol className="flex gap-1 overflow-x-auto text-xs">
            {FLOW.steps.map((s, i) => (
              <li key={s} className={cn('flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 transition-colors duration-300', step === i ? 'bg-accent text-[#131e36]' : step > i ? 'text-emerald-300' : 'text-hint-text')}>
                {step > i ? <Check aria-hidden="true" className="h-3 w-3" /> : <span className="tabular-nums">{i + 1}</span>} {s}
              </li>
            ))}
          </ol>
          <div className={cn('rounded-xl px-3 py-1.5 text-right transition-colors duration-500', step === last ? 'bg-emerald-400/15' : 'bg-card')}>
            <div className="text-[0.6875rem] text-hint-text">Revenue this month</div>
            <div className={cn('text-lg font-bold tabular-nums', step === last ? 'text-emerald-300' : 'text-ink')}>€{revenue.toLocaleString('en')}</div>
          </div>
        </div>
        <div className="h-1 bg-line"><div className="h-full bg-gradient-to-r from-[#a8862a] to-[#f3dc8f] transition-[width] duration-700" style={{ width: `${Math.max(0, step) / last * 100}%` }} /></div>

        {/* Pipeline: one card that slides across as the deal moves */}
        <div className="grid grid-cols-4 gap-2 border-b border-line p-4">
          {FLOW.columns.map((c, i) => (
            <div key={c} className={cn('h-[88px] rounded-xl border border-line p-2 transition-colors duration-500', col === i && step >= 0 && 'border-accent/70 bg-accent/5')}>
              <div className="text-[0.6875rem] font-medium text-hint-text sm:text-xs"><span className="sm:hidden">{COL_SHORT[i]}</span><span className="hidden sm:inline">{c}</span></div>
              {col === i && step >= 0 && (
                <div key={`card-${col}`} className="sales-fly mt-2 rounded-lg bg-card px-2 py-1.5 shadow-[0_0_0_1px_rgb(229_185_78/0.6),0_10px_30px_-10px_rgb(229_185_78/0.6)]">
                  <div className="flex items-center gap-1.5 truncate text-xs font-medium text-ink"><UserPlus aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-accent" />{FLOW.lead.name}</div>
                  {step >= 6 && <div className="text-[0.6875rem] text-emerald-300">Paying</div>}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="grid gap-4 p-5 sm:p-6 lg:grid-cols-2">
          <div className="space-y-3">
            <div className={stage(0)}>
              <div className="flex items-center gap-2 text-xs font-medium text-gold-ink"><UserPlus aria-hidden="true" className="h-3.5 w-3.5" /> New lead</div>
              <p className="mt-1 text-[0.9375rem] text-ink">{FLOW.lead.name}</p>
              <p className="text-sm text-muted-text">{FLOW.lead.from}</p>
            </div>
            <div className={cn(stage(1), 'relative rounded-2xl bg-paper p-4')}>
              <div className="flex items-center gap-2 text-xs font-medium text-gold-ink"><Sparkles aria-hidden="true" className="h-3.5 w-3.5" /> Email agent · draft</div>
              <p className="mt-2 min-h-[6.5rem] text-[0.9375rem] leading-relaxed text-ink">
                {shown}
                {step === 1 && typed < FLOW.draft.length && <span className="sales-caret" aria-hidden="true" />}
              </p>
              <div className="relative mt-3 flex flex-wrap items-center gap-3">
                {step === 2 ? (
                  <>
                    <button type="button" onClick={() => { track('sales_demo_action', { step: 'approve' }); setStep(3); }} className="sales-btn sales-btn-gold sales-pulse px-6 py-3 text-base">
                      <Check aria-hidden="true" className="h-4 w-4" /> Approve and send
                    </button>
                    <span className="sales-nudge flex items-center gap-1.5 text-sm font-bold text-accent"><MousePointerClick aria-hidden="true" className="h-5 w-5" /> Your turn: click it</span>
                  </>
                ) : step > 2 ? (
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-300"><Check aria-hidden="true" className="h-4 w-4" /> Sent from your own inbox</span>
                ) : null}
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <div className={cn(stage(4), 'rounded-2xl border border-line p-4')}>
              <div className="flex items-center gap-2 text-xs font-medium text-gold-ink"><Inbox aria-hidden="true" className="h-3.5 w-3.5" /> Inbox · sorted for you <span className="ml-auto rounded-full bg-accent/15 px-2 py-0.5 text-accent">Wants to book</span></div>
              <p className="mt-2 text-[0.9375rem] text-ink"><Mail aria-hidden="true" className="mr-1.5 inline h-4 w-4 text-muted-text" />“{FLOW.reply}”</p>
            </div>
            <div className={cn(stage(5), 'rounded-2xl border border-line p-4')}>
              <div className="flex items-center gap-2 text-xs font-medium text-gold-ink"><CalendarCheck aria-hidden="true" className="h-3.5 w-3.5" /> Booked, clash-checked</div>
              <p className="mt-2 text-[0.9375rem] text-ink">{FLOW.booked}</p>
            </div>
            <div className={cn(stage(6), 'relative rounded-2xl border border-emerald-400/40 bg-emerald-400/5 p-4')}>
              <div className="flex items-center gap-2 text-xs font-medium text-emerald-300"><Wallet aria-hidden="true" className="h-3.5 w-3.5" /> Paid by payment link · 0% CalBudge fee</div>
              <p className="mt-2 text-xl font-bold text-ink">{FLOW.paid}</p>
              {step === last && !reduced && (
                <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2">
                  {CONFETTI.map((c, i) => <span key={i} className="sales-confetti" style={{ '--x': `${c.x * 4}px`, '--r': `${c.r}deg`, background: c.c, animationDuration: `${c.d}s` } as React.CSSProperties} />)}
                </div>
              )}
            </div>
            {step === last && (
              <button type="button" onClick={start} className="inline-flex cursor-pointer items-center gap-1.5 text-sm text-muted-text hover:text-ink">
                <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" /> Play again
              </button>
            )}
          </div>
        </div>

        {/* Start screen: a video-style thumbnail; the visitor presses play */}
        {step < 0 && (
          <button type="button" onClick={start} aria-label="Play the demo: a lead becomes a paying client in 10 seconds" className="group absolute inset-0 z-10 cursor-pointer overflow-hidden text-center">
            <video src="/sales/demo-preview.mp4" poster="/sales/demo-thumb.jpg" autoPlay muted loop playsInline preload="metadata" aria-hidden="true" className="absolute inset-0 h-full w-full scale-105 object-cover object-top opacity-60 blur-[1.5px] transition duration-700 group-hover:scale-100 group-hover:opacity-90 group-hover:blur-0" />
            <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_45%,rgb(11_15_26/0.35),rgb(11_15_26/0.9))] transition-opacity duration-700 group-hover:opacity-60" />
            <span className="absolute top-4 left-4 rounded-md bg-black/60 px-2 py-1 text-xs font-bold text-white">DEMO</span>
            <span className="absolute right-4 bottom-4 rounded-md bg-black/60 px-2 py-1 text-xs font-bold text-white tabular-nums">0:10</span>
            <span className="relative grid h-full place-items-center p-6">
              <span>
                <span className="sales-play relative mx-auto grid h-28 w-28 place-items-center">
                  <span aria-hidden="true" className="sales-ripple" />
                  <span aria-hidden="true" className="sales-ripple [animation-delay:0.8s]" />
                  <span className="relative grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-[#a8862a] via-[#e5b94e] to-[#f3dc8f] text-[#131e36] shadow-[0_0_60px_-5px_rgb(229_185_78/0.8)] transition duration-300 group-hover:scale-110 group-hover:shadow-[0_0_90px_5px_rgb(229_185_78/0.9)]">
                    <Play aria-hidden="true" className="ml-1.5 h-10 w-10 transition-transform duration-300 group-hover:scale-110" fill="currentColor" />
                  </span>
                </span>
                <span className="mt-6 block text-2xl font-bold text-[#f2f5fa] sm:text-3xl">
                  <span className="group-hover:hidden">Run the demo</span>
                  <span className="hidden text-accent group-hover:inline">Press play · 10 seconds</span>
                </span>
                <span className="mt-2 block text-muted-text">Watch a lead become a paying client. You make one click.</span>
              </span>
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

/** The guarantee, in full (inside the checkout on cold/hot pages, its own section on warm). */
function GuaranteeBlock() {
  return (
          <div id="guarantee" className="bg-[linear-gradient(180deg,rgb(229_185_78/0.08),transparent)] p-7 sm:p-9">
            <div className="flex flex-wrap items-center gap-4">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#a8862a] to-[#f3dc8f] text-[#131e36]"><ShieldCheck aria-hidden="true" className="h-8 w-8" /></span>
              <div>
                <h3 className="text-[1.5rem] leading-tight font-bold tracking-tight text-[#f2f5fa] sm:text-[1.75rem]">Our guarantee: try it free, then 30 days to change your mind</h3>
                <p className="mt-1 text-muted-text">No small print.</p>
              </div>
            </div>
            <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {GUARANTEE.map(g => (
                <li key={g} className="flex items-center gap-2.5 text-[1.0625rem] font-medium text-[#f2f5fa]"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-[#131e36]"><Check aria-hidden="true" className="h-4 w-4" /></span>{g}</li>
              ))}
            </ul>
          </div>
  );
}

function Pricing({ source, guarantee = true, urgent = false }: { source: SignupSource; guarantee?: boolean; urgent?: boolean }) {
  const [plan, setPlan] = useState<(typeof SALES_PLANS)[number]['id']>('pro');
  const [extras, setExtras] = useState<string[]>([]);
  const chosen = SALES_PLANS.find(p => p.id === plan)!;
  const picked = SALES_ADDONS.filter(a => extras.includes(a.id));
  const total = chosen.price + picked.reduce((s, a) => s + a.price, 0);
  const interest = [chosen.name, ...picked.map(a => a.name)].join(' + ');
  // TEMPLATE: the discount terms aren't set (see BANNER); shown here as off the monthly price.
  const discount = PROMO_LIVE ? Math.round(total * BANNER.percent) / 100 : 0;
  const checkout = CHECKOUT ? `${CHECKOUT}?plan=${plan}&addons=${extras.join(',')}${PROMO_LIVE ? `&code=${BANNER.code}` : ''}&next=/app/import` : null;
  return (
    <section aria-labelledby="pricing" className={urgent ? 'mt-12 sm:mt-16' : 'mt-28 sm:mt-36'}>
      <Container className="max-w-5xl">
        <SectionHeading id="pricing" eyebrow="Pick your plan">One price per month. No tier jumps.</SectionHeading>
        <p className="mt-3 max-w-2xl text-muted-text">Every plan: <strong className="font-bold text-accent">0% CalBudge fee</strong> on client payments, the free move-in tool, and €1 a month for each paying client over your limit. Leads and prospects never count.</p>
        {PROMO_LIVE && <div className={cn('mt-8 grid gap-4 rounded-3xl border border-accent/40 bg-[linear-gradient(135deg,rgb(229_185_78/0.12),rgb(229_185_78/0.02))] p-5 sm:p-6 lg:grid-cols-2', urgent && 'sales-urgent border-accent p-6 sm:p-8')}>
          <Countdown iso={SCARCITY.foundingEnds} label="Founding Coach price closes in" big={urgent} />
          <Countdown iso={SCARCITY.codeEnds} label={`Code ${BANNER.code} (−${BANNER.percent}%) ends in`} big={urgent} />
          <p className="text-sm text-muted-text lg:col-span-2">After the deadline, new coaches pay the price at that time, with no lifetime lock and no founding group. Coaches who start before it keep their price for life.</p>
        </div>}
        <div className="mt-10 grid gap-4 md:grid-cols-3" role="radiogroup" aria-label="Plan">
          {SALES_PLANS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              role="radio"
              aria-checked={plan === p.id}
              onClick={() => setPlan(p.id)}
              data-reveal
              style={revealDelay(i)}
              className={cn('sales-panel relative cursor-pointer rounded-3xl p-6 text-left', plan === p.id && 'outline-2 outline-accent', p.recommended && 'md:-my-3 md:py-9')}
            >
              {p.recommended && <span className="absolute -top-3 left-6 rounded-full bg-accent px-3 py-1 text-xs font-medium text-[#131e36]">Recommended</span>}
              <div className="text-sm text-hint-text">{p.who}</div>
              <div className="mt-1 text-xl font-medium text-ink">{p.name}</div>
              <div className="mt-3 text-ink"><span className="text-[2.25rem] font-medium tracking-tight">€{p.price}</span> / month</div>
              <ul className="mt-4 space-y-1.5 text-[0.9375rem] text-muted-text">
                {p.lines.map(l => <li key={l} className="flex gap-2"><Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-accent" />{l}</li>)}
              </ul>
            </button>
          ))}
        </div>
        <fieldset className="mt-8 grid gap-3 sm:grid-cols-2">
          <legend className="mb-3 font-medium text-ink">Add if you need them</legend>
          {SALES_ADDONS.map(a => (
            <label key={a.id} className="sales-panel flex cursor-pointer items-start gap-3 rounded-2xl p-4">
              <input type="checkbox" className="mt-1 size-4 accent-[var(--color-accent)]" checked={extras.includes(a.id)} onChange={e => setExtras(x => (e.target.checked ? [...x, a.id] : x.filter(y => y !== a.id)))} />
              <span>
                <span className="font-medium text-ink">{a.name} · €{a.price}/month</span>
                <span className="mt-0.5 block text-sm text-muted-text">{a.body}</span>
              </span>
            </label>
          ))}
        </fieldset>

        {/* Checkout */}
        <div id="signup" className="mt-12 scroll-mt-24 grid overflow-hidden rounded-3xl shadow-[0_0_0_1px_rgb(229_185_78/0.4),0_30px_60px_-30px_rgb(0_0_0/0.9)] lg:grid-cols-[1fr_1.1fr]">
          <div className="bg-[#111725] p-7 sm:p-9">
            <div className="flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-accent uppercase"><Lock aria-hidden="true" className="h-3.5 w-3.5" /> Checkout</div>
            <h2 className="mt-2 text-[1.75rem] leading-tight font-bold tracking-tight text-[#f2f5fa]">Your order</h2>
            <dl className="mt-6 space-y-3 text-[0.9375rem]">
              <div className="flex justify-between gap-4"><dt className="text-ink">CalBudge {chosen.name}</dt><dd className="tabular-nums text-ink">€{chosen.price.toFixed(2)}/mo</dd></div>
              {picked.map(a => <div key={a.id} className="flex justify-between gap-4"><dt className="text-muted-text">{a.name}</dt><dd className="tabular-nums text-muted-text">€{a.price.toFixed(2)}/mo</dd></div>)}
              {PROMO_LIVE && <div className="flex justify-between gap-4 text-emerald-300"><dt>Code {BANNER.code} (−{BANNER.percent}%)</dt><dd className="tabular-nums">−€{discount.toFixed(2)}</dd></div>}
              <div className="border-t border-line pt-3 flex justify-between gap-4"><dt className="text-muted-text">Due today</dt><dd className="font-bold tabular-nums text-[#f2f5fa]">€0.00</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted-text">After your 14-day free trial</dt><dd className="text-xl font-bold tabular-nums text-[#f2f5fa]">€{(total - discount).toFixed(2)}/mo</dd></div>
            </dl>
            <ul className="mt-6 space-y-1.5 text-sm text-muted-text">
              {FOUNDING.map(f => <li key={f} className="flex gap-2"><Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{f}</li>)}
            </ul>
          </div>
          <div className="bg-ink-raised p-7 text-paper sm:p-9">
            <ol className="flex flex-wrap gap-1.5 text-[0.6875rem] font-medium whitespace-nowrap sm:gap-2 sm:text-xs">
              <li className="rounded-full bg-accent px-3 py-1 text-[#131e36]">1 · Account</li>
              <li className="rounded-full border border-line-onink px-3 py-1 text-onink-text">2 · Payment</li>
              <li className="rounded-full border border-line-onink px-3 py-1 text-onink-text">3 · Import your clients</li>
            </ol>
            <p className="mt-5 text-lg font-medium text-[#f2f5fa]">{checkout ? 'Start with your email. Card details are taken by Stripe on the next step.' : 'Pro opens in February. Reserve this order now and we email your checkout link on launch day.'}</p>
            <div className="mt-5">
              {checkout ? (
                <a href={checkout} onClick={() => track('sales_checkout', { plan })} className="sales-btn sales-btn-gold w-full px-7 py-4 text-lg">
                  Continue to secure checkout <ArrowRight aria-hidden="true" className="h-5 w-5" />
                </a>
              ) : (
                <EarlyAccessForm source={source} cta="Reserve my order" onInk minimal compact interest={PROMO_LIVE ? `${interest} · ${BANNER.code}` : interest} label="Checkout (reserve order)" />
              )}
            </div>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-onink-text">
              <span className="flex items-center gap-1.5"><ShieldCheck aria-hidden="true" className="h-4 w-4 text-accent" /> Payments by Stripe</span>
              <span className="flex items-center gap-1.5"><Check aria-hidden="true" className="h-4 w-4 text-accent" /> Cancel any time</span>
              <span className="flex items-center gap-1.5"><Check aria-hidden="true" className="h-4 w-4 text-accent" /> Full refund within 30 days of your first payment</span>
            </div>
          </div>
          {guarantee && <div className="border-t border-accent/30 lg:col-span-2"><GuaranteeBlock /></div>}
        </div>
      </Container>
    </section>
  );
}

/** The P.S. diagram: integrations flow into CalBudge and out to the parts of the workflow they enrich.
 *  Cycles through the groups on its own; hovering or tapping a group picks it. */
// Brand marks from simple-icons (CC0), on white tiles. Brands simple-icons doesn't carry get their name as a wordmark.
const ICON_KEY: Record<string, keyof typeof BRAND> = {
  Fitbit: 'fitbit', 'Apple Health': 'apple', WhatsApp: 'whatsapp', Telegram: 'telegram', Gmail: 'gmail', 'Google Calendar': 'googlecalendar',
  Stripe: 'stripe', PayPal: 'paypal', 'Revolut Pay': 'revolut', Hevy: 'hevy', Claude: 'claude', MCP: 'modelcontextprotocol',
};
function Logo({ name, size = 'md', on = false }: { name: string; size?: 'sm' | 'md' | 'lg'; on?: boolean }) {
  const k = ICON_KEY[name];
  const icon = k ? BRAND[k] : null;
  return (
    <span title={name} className={cn('grid shrink-0 place-items-center rounded-2xl bg-white transition-all duration-300', size === 'lg' ? 'h-16 w-16' : size === 'md' ? 'h-11 w-11' : 'h-9 w-9', on ? 'scale-110 shadow-[0_0_0_3px_rgb(229_185_78/0.9),0_0_40px_4px_rgb(229_185_78/0.7)]' : 'shadow-[0_8px_20px_-8px_rgb(0_0_0/0.9)]')}>
      {name === 'SMS' ? (
        <Mail aria-hidden="true" className="h-5 w-5 text-[#131e36]" />
      ) : icon ? (
        <svg viewBox="0 0 24 24" className={size === 'lg' ? 'h-9 w-9' : size === 'md' ? 'h-6 w-6' : 'h-5 w-5'} aria-hidden="true"><path d={icon.path} fill={`#${icon.hex}`} /></svg>
      ) : (
        <span aria-hidden="true" className={cn('px-0.5 text-center leading-[1.05] font-extrabold tracking-tight text-[#131e36] uppercase', name.length > 8 ? 'text-[0.375rem]' : 'text-[0.5rem]')}>{name}</span>
      )}
      <span className="sr-only">{name}</span>
    </span>
  );
}

/** One logo per app, loosely scattered (only apps with a real brand mark), each knowing what it feeds. */
const APPS = INTEGRATIONS.flatMap(g => g.items.filter(n => ICON_KEY[n]).map(n => ({ name: n, feeds: g.feeds })));
/** Scatter positions (% of the logo field), placed by hand so they look loose, not sorted. */
const SPOTS = [[8, 6], [46, 2], [76, 14], [22, 27], [60, 31], [4, 50], [38, 52], [78, 48], [16, 76], [54, 74], [84, 80], [34, 93]];

/** The P.S. diagram: app logos wired into CalBudge and on to the parts of the workflow they enrich.
 *  Cycles on its own; hovering (or tapping) a logo lights it up. */
function IntegrationsMap() {
  const box = useRef<HTMLDivElement>(null);
  const hub = useRef<HTMLDivElement>(null);
  const ins = useRef<(HTMLButtonElement | null)[]>([]);
  const outs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState(false);
  const [paths, setPaths] = useState<{ ins: string[]; outs: string[]; w: number; h: number }>({ ins: [], outs: [], w: 0, h: 0 });

  useEffect(() => {
    if (hold) return;
    const id = setInterval(() => setActive(a => (a + 1) % APPS.length), 1800);
    return () => clearInterval(id);
  }, [hold]);

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => {
      const b = el.getBoundingClientRect();
      const h = hub.current?.getBoundingClientRect();
      if (!h || h.width === 0) return;
      const hx1 = h.left - b.left, hx2 = h.right - b.left, hy = h.top - b.top + h.height / 2;
      const curve = (x1: number, y1: number, x2: number, y2: number) => `M${x1},${y1} C${(x1 + x2) / 2},${y1} ${(x1 + x2) / 2},${y2} ${x2},${y2}`;
      setPaths({
        w: b.width, h: b.height,
        ins: ins.current.map(n => { const r = n!.getBoundingClientRect(); return curve(r.left - b.left + r.width / 2, r.top - b.top + r.height / 2, hx1, hy); }),
        outs: outs.current.map(n => { const r = n!.getBoundingClientRect(); return curve(hx2, hy, r.left - b.left, r.top - b.top + r.height / 2); }),
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const app = APPS[active];
  const pick = (i: number) => { setActive(i); setHold(true); };
  return (
    <div ref={box} className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto_0.75fr] lg:gap-14">
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block" width={paths.w} height={paths.h}>
        {paths.ins.map((d, i) => <path key={`i${i}`} d={d} className={cn('sales-wire', i === active && 'sales-wire-on')} />)}
        {paths.outs.map((d, i) => <path key={`o${i}`} d={d} className={cn('sales-wire', app.feeds.includes(OUTPUTS[i].id) && 'sales-wire-on')} />)}
      </svg>
      <div className="relative mx-auto h-[300px] w-full max-w-md sm:h-[420px] lg:max-w-none">
        {APPS.map((x, i) => (
          <button
            key={x.name}
            ref={n => { ins.current[i] = n; }}
            type="button"
            onMouseEnter={() => pick(i)}
            onMouseLeave={() => setHold(false)}
            onFocus={() => pick(i)}
            onBlur={() => setHold(false)}
            onClick={() => pick(i)}
            aria-label={x.name}
            className={cn('sales-float absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-2xl', i !== active && 'opacity-80 hover:opacity-100')}
            style={{ left: `${SPOTS[i % SPOTS.length][0] + 6}%`, top: `${SPOTS[i % SPOTS.length][1] + 3}%`, animationDelay: `${-(i * 0.7)}s` }}
          >
            <Logo name={x.name} size="lg" on={i === active} />
          </button>
        ))}
      </div>
      <div ref={hub} className="relative mx-auto grid h-28 w-28 place-items-center rounded-[2rem] bg-gradient-to-br from-[#2c3856] to-[#18213a] shadow-[inset_0_2px_0_rgb(255_255_255/0.15),0_0_0_2px_rgb(229_185_78/0.6),0_0_100px_-10px_rgb(229_185_78/0.6)] lg:h-40 lg:w-40 lg:rounded-[2.5rem]">
        <span aria-hidden="true" className="sales-ripple" />
        <svg viewBox="0 0 48 48" className="relative h-14 w-14 lg:h-20 lg:w-20" aria-hidden="true"><circle cx="24" cy="24" r="15" fill="none" stroke="#26314c" strokeWidth="7" /><circle cx="24" cy="24" r="15" fill="none" stroke="#e9e9e9" strokeWidth="7" strokeLinecap="round" strokeDasharray="66 95" transform="rotate(-90 24 24)" /></svg>
        <span className="absolute -bottom-8 text-sm font-bold text-[#f2f5fa]">CalBudge</span>
      </div>
      <div className="relative mt-6 grid grid-cols-2 gap-2 lg:mt-0 lg:grid-cols-1 lg:gap-3">
        {OUTPUTS.map((o, i) => (
          <div key={o.id} ref={n => { outs.current[i] = n; }} className={cn('rounded-2xl border px-4 py-3 text-center text-[0.9375rem] font-medium transition-all duration-300 lg:text-left', app.feeds.includes(o.id) ? 'border-emerald-400/60 bg-emerald-400/10 text-[#f2f5fa] shadow-[0_0_40px_-14px_rgb(111_207_142/0.8)]' : 'border-line bg-[#111725] text-hint-text')}>
            {o.label}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Warm and hot pages: a short reminder instead of the cold hero. Warm plays the VSL (no captions) large behind it. */
function Reminder({ v }: { v: SalesVariant }) {
  const c = VARIANTS[v];
  const warm = v === 'warm';
  const body = (
    <>
      <p className="text-[0.6875rem] font-bold tracking-[0.16em] text-accent uppercase sm:text-sm">{c.eyebrow}</p>
      <h1 className="mt-4 text-[2.5rem] leading-[1.03] font-bold tracking-[-0.035em] text-balance text-[#f2f5fa] sm:text-[4.25rem]">
        <Headline text={c.h1} mark={c.mark} />
      </h1>
      <p className="mx-auto mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-muted-text sm:text-lg"><Rich text={c.intro} /></p>
      {v === 'hot' && <div className="mt-7"><Countdown iso={SCARCITY.foundingEnds} label="Founding Coach price closes in" big center /></div>}
      <a href={c.ctaHref} onClick={() => track('sales_reminder_cta', { v })} className="sales-btn sales-btn-gold mt-8 w-full px-10 py-4 text-lg sm:w-auto">
        {c.cta} <ArrowRight aria-hidden="true" className="h-5 w-5" />
      </a>
      <p className="mt-4 text-sm text-hint-text">14 days free · 0% fee on client payments · 30-day money-back guarantee</p>
    </>
  );
  if (warm) {
    return (
      <section className="relative overflow-hidden">
        <video className="absolute inset-0 h-full w-full scale-125 object-cover sm:scale-110" src="/sales/vsl-wide.mp4" poster="/sales/vsl-wide.jpg" autoPlay muted loop playsInline preload="auto" aria-hidden="true" />
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(80%_80%_at_50%_50%,rgb(11_15_26/0.05),rgb(11_15_26/0.6))]" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-[#0b0f1a]" />
        <Container className="relative flex min-h-[78vh] max-w-6xl items-center justify-center py-14 sm:min-h-[86vh] sm:py-20">
          <div className="w-full max-w-3xl rounded-[2rem] border border-white/10 bg-[#0b0f1a]/45 p-7 text-center shadow-[0_40px_120px_-30px_rgb(0_0_0/0.9),0_0_0_1px_rgb(229_185_78/0.25)] backdrop-blur-[3px] sm:p-12">
            {body}
          </div>
        </Container>
      </section>
    );
  }
  return (
    <section className="relative overflow-x-clip">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-40 h-[620px] overflow-hidden">
        {[{ l: '62%', w: 180, d: '0s', o: 0.09, c: '150 175 235' }, { l: '78%', w: 240, d: '-9s', o: 0.12, c: '91 119 184' }].map(b => (
          <span key={b.l} className="sales-beam" style={{ left: b.l, width: b.w, animationDelay: b.d, background: `linear-gradient(to right, transparent, rgb(${b.c} / ${b.o}) 50%, transparent)` }} />
        ))}
      </div>
      <Container className="relative max-w-4xl pt-12 text-center sm:pt-16">{body}</Container>
    </section>
  );
}

/** Gold for the phrases that matter: **like this**. */
function Gold({ text }: { text: string }) {
  return <>{text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i} className="font-bold text-accent">{part}</strong> : part))}</>;
}

/** True once the element has scrolled into view (stays true). */
function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: '0px 0px -10% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

const OFFER_FOUNDING = ['Your price **locked for life**', 'The founding coaches group, with **same-working-day replies**', 'A **vote on what gets built next**'];
const OFFER_EVERYONE = ['**Free move-in tool** from your old app or a spreadsheet', '**0% CalBudge fee** on client payments', '**25% off a month** for each coach you refer'];

/** Cold page: the Founding Coach offer, below pricing. Items rise in one by one when it scrolls into view. */
function OfferSummary() {
  const [ref, seen] = useInView<HTMLDivElement>();
  const item = (f: string, i: number, base: number) => (
    <li key={f} className={cn('sales-offer-item flex gap-2.5 rounded-xl px-3 py-2.5 transition-colors hover:bg-white/[0.04]', seen && 'sales-offer-in')} style={{ animationDelay: `${base + i * 120}ms` }}>
      <Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-accent" /><span><Gold text={f} /></span>
    </li>
  );
  return (
    <section aria-labelledby="offer-summary" className="mt-20 sm:mt-24">
      <Container className="max-w-5xl">
        <div ref={ref} className="text-center">
          <h2 id="offer-summary" className="text-sm font-bold tracking-[0.14em] text-accent uppercase">The Founding Coach offer, in full</h2>
        </div>
        <div className="mt-6 grid gap-5 text-[1rem] text-muted-text sm:grid-cols-2">
          <div className="sales-glow rounded-3xl p-[2px] transition-transform duration-300 hover:-translate-y-1">
            <div className="h-full rounded-[calc(1.5rem-2px)] bg-[#0d1322] p-5 sm:p-6">
              <div className="flex items-center gap-2 font-bold text-[#f2f5fa]"><Sparkles aria-hidden="true" className="h-4 w-4 text-accent" /> Founding Coaches only</div>
              <ul className="mt-3 space-y-1">{OFFER_FOUNDING.map((f, i) => item(f, i, 0))}</ul>
            </div>
          </div>
          <div className="sales-panel rounded-3xl p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6">
            <div className="font-bold text-[#f2f5fa]">Every coach</div>
            <ul className="mt-3 space-y-1">{OFFER_EVERYONE.map((f, i) => item(f, i, 360))}</ul>
          </div>
        </div>
        <p className="mt-5 text-center text-sm text-hint-text"><Gold text="Backed by **14 days free** with no card and a **30-day money-back guarantee**. Start a paid plan **before the Founding Coach deadline** to lock your price." /></p>
      </Container>
    </section>
  );
}

/** Warm: the Founding Coach offer, laid out as a stack. */
function OfferStack() {
  return (
    <section aria-labelledby="offer" className="mt-24 sm:mt-28">
      <Container className="max-w-6xl">
        <SectionHeading id="offer" eyebrow="The offer">Everything you run your coaching business on, <span className="text-accent">plus the Founding Coach terms</span></SectionHeading>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {OFFER_STACK.core.map((c, i) => (
            <div key={c.title} data-reveal style={revealDelay(i)} className="sales-panel rounded-3xl p-6">
              <div className="flex items-center gap-2 text-sm font-bold tracking-[0.14em] text-accent uppercase"><span className="grid h-7 w-7 place-items-center rounded-full bg-accent text-[#131e36] tabular-nums">{i + 1}</span>{c.title}</div>
              <p className="mt-3 flex gap-2.5 text-[1.0625rem] leading-relaxed text-muted-text"><Check aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-accent" />{c.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <div className="rounded-3xl p-[1px] [background:linear-gradient(135deg,rgb(229_185_78/0.7),rgb(92_112_160/0.35))]">
            <div className="h-full rounded-[calc(1.5rem-1px)] bg-[#111725] p-6">
              <div className="flex items-center gap-2 text-sm font-bold tracking-[0.14em] text-accent uppercase"><Sparkles aria-hidden="true" className="h-4 w-4" /> Founding Coaches only</div>
              <ul className="mt-4 space-y-2.5">{OFFER_STACK.founding.map(f => <li key={f} className="flex gap-2.5 text-[1.0625rem] font-medium text-[#f2f5fa]"><Check aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-accent" />{f}</li>)}</ul>
              <div className="mt-5"><Countdown iso={SCARCITY.foundingEnds} label="Closes in" /></div>
            </div>
          </div>
          <div className="sales-panel rounded-3xl p-6">
            <div className="text-sm font-bold tracking-[0.14em] text-muted-text uppercase">Included for every coach</div>
            <ul className="mt-4 space-y-2.5">{OFFER_STACK.everyone.map(f => <li key={f} className="flex gap-2.5 text-[1.0625rem] text-muted-text"><Check aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-accent" />{f}</li>)}</ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Warm: CalBudge against the three apps coaches mention most, from their own pricing pages. */
function Comparison() {
  return (
    <section aria-labelledby="compare" className="mt-24 sm:mt-28">
      <Container className="max-w-6xl">
        <SectionHeading id="compare" eyebrow="How it compares">CalBudge next to <span className="text-accent">the apps you know</span></SectionHeading>
        <p className="mt-8 text-sm text-hint-text md:hidden">Swipe the table to compare →</p>
        <div className="sales-panel mt-3 overflow-x-auto rounded-3xl md:mt-10">
          <table className="w-full min-w-[720px] border-collapse text-left text-[0.9375rem]">
            <thead>
              <tr>
                <th scope="col" className="p-4 text-sm font-medium text-hint-text"><span className="sr-only">Feature</span></th>
                {COMPARE.cols.map((c, i) => (
                  <th key={c} scope="col" className={cn('p-4 text-base font-bold', i === 0 ? 'bg-accent/10 text-accent' : 'text-[#f2f5fa]')}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARE.rows.map(r => (
                <tr key={r.label} className="border-t border-line">
                  <th scope="row" className="p-4 align-top font-medium text-[#f2f5fa]">{r.label}</th>
                  {r.cells.map((c, i) => (
                    <td key={i} className={cn('p-4 align-top', i === 0 ? 'bg-accent/10 font-medium text-[#f2f5fa]' : 'text-muted-text', r.win === i && 'relative')}>
                      {r.win === i && <Check aria-label="best" className="mr-1.5 inline h-4 w-4 text-emerald-300" />}{c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-hint-text">From each company’s public pricing page on {COMPARE_CHECKED}, in the currency they list. Prices and terms change, so check their pages too.</p>
      </Container>
    </section>
  );
}

/** The gold-marked word on each ad page's headline: one short word, so it never overflows a phone. */
const AD_MARK = { contrarian: 'apps', pain: 'check-ins', question: 'admin' } as const;

/** /pro and /pro/demo: story first (VSL beside the headline, the coach quotes in a grid), then the demo, then one email field. */
function DemoAdvertorial({ source }: { source: SignupSource }) {
  const a = DEMO_ADVERTORIAL;
  return (
    <article className="pb-10">
      <Container className="grid max-w-6xl items-center gap-10 pt-10 sm:pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-accent uppercase">{a.label}</p>
          <h1 className="mt-3 text-[2.6rem] leading-[1.05] font-bold tracking-[-0.03em] text-balance text-[#f2f5fa] sm:text-[3.6rem]"><Headline text={a.h1} mark={a.mark} /></h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-text sm:text-xl"><Rich text={a.dek} /></p>
          <a href="#signup" onClick={() => track('advertorial_fold_cta')} className="sales-btn sales-btn-gold mt-7 w-full px-10 py-4 text-lg sm:w-auto">
            {a.cta} <ArrowRight aria-hidden="true" className="h-5 w-5" />
          </a>
          <p className="mt-4 text-sm text-hint-text">{a.byline} · {SALES.research}</p>
        </div>
        <div className="sales-panel mx-auto w-full max-w-[24rem] overflow-hidden rounded-[1.75rem] p-1.5 shadow-[0_0_80px_-20px_rgb(229_185_78/0.35)] sm:max-w-[28rem] lg:max-w-none">
          <video className="block aspect-[4/5] w-full rounded-[1.4rem] bg-[#0b0f1a]" src="/sales/vsl.mp4" poster="/sales/vsl-poster.jpg" autoPlay muted loop playsInline preload="auto" aria-label="CalBudge Pro in 14 seconds: five apps become one, then the Needs attention list, payments, the lead pipeline and the import tool" />
        </div>
      </Container>

      <Container className="mt-16 max-w-6xl sm:mt-20">
        <SectionHeading id="said" eyebrow="Sound familiar?">What coaches wrote online</SectionHeading>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {a.story.map(part => {
            const q = PAINS[part.quote];
            return (
              <section key={part.quote} className="sales-panel flex flex-col rounded-3xl p-6 sm:p-7">
                <blockquote className="text-xl leading-snug font-bold text-accent sm:text-[1.375rem]">{q.said}</blockquote>
                <p className="mt-1.5 text-xs text-hint-text">{q.where}</p>
                <p className="mt-4 text-[1.0625rem] leading-relaxed text-muted-text"><Rich text={part.body} /></p>
              </section>
            );
          })}
        </div>
        <div className="mx-auto mt-12 max-w-3xl text-center">
          <h2 className="text-[1.75rem] leading-tight font-bold tracking-tight text-[#f2f5fa] sm:text-[2.25rem]">{a.turn.heading}</h2>
          <p className="mt-4 text-[1.0625rem] leading-relaxed text-muted-text sm:text-lg"><Rich text={a.turn.body} /></p>
        </div>
      </Container>

      <section aria-labelledby="demo-try" className="mt-16 sm:mt-20">
        <Container className="max-w-6xl">
          <div className="text-center">
            <SectionHeading id="demo-try" eyebrow="The demo">Watch a lead become a paying client</SectionHeading>
            <p className="mx-auto mt-3 max-w-2xl text-lg text-muted-text">Press play. The agent writes, books and sends the payment link. You make the one click that matters.</p>
          </div>
          <div className="mt-10"><AgentDemo onDone={() => track('demo_advertorial_done')} /></div>
        </Container>
      </section>
      <Container className="mt-16 max-w-2xl">
        <div id="signup" className="sales-panel scroll-mt-24 rounded-[2rem] p-7 sm:p-10">
          <p className="text-[1.75rem] leading-tight font-bold tracking-tight text-[#f2f5fa] sm:text-[2.25rem]">Want it for your own clients?</p>
          <p className="mt-3 text-muted-text"><Rich text={a.honest} /></p>
          <EarlyAccessForm source={source} cta={a.cta} className="mt-6" />
        </div>
      </Container>
    </article>
  );
}

export default function SalesPage({ page }: { page: LandingPage }) {
  const [demoDone, setDemoDone] = useState(false);
  if (page.proDemo) return <DemoAdvertorial source={page.path === '/pro' ? 'early_access' : DEMO_SOURCE} />;
  if (page.salesVariant === 'warm') {
    return (
      <>
        <Reminder v="warm" />
        <OfferStack />
        <section aria-label="Guarantee" className="mt-24 sm:mt-28">
          <Container className="max-w-6xl"><div className="overflow-hidden rounded-3xl shadow-[0_0_0_1px_rgb(229_185_78/0.4)]"><GuaranteeBlock /></div></Container>
        </section>
        <Comparison />
        <Pricing source={VARIANTS.warm.source} guarantee={false} />
      </>
    );
  }
  if (page.salesVariant === 'hot') {
    return (
      <>
        <Reminder v="hot" />
        <Pricing source={VARIANTS.hot.source} urgent />
      </>
    );
  }
  // /pro/start, /pro and the Meta ad pages share this page. An ad page keeps its own headline and intro
  // so it still matches the ad that sent the click, and every page keeps its own sign-up source.
  const ad = page.proAd ? PRO_ADS[page.proAd] : null;
  const mark = ad ? AD_MARK[page.proAd!] : SALES.h1Accent;
  const intro = ad ? ad.intro : SALES.intro;
  const source: SignupSource = ad ? ad.source : page.path === '/pro' ? 'early_access' : SALES_SOURCE;
  return (
    <>
      {/* Section 1: headline and one button, with the VSL beside it so it's seen at once */}
      <section className="relative overflow-x-clip">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-40 h-[760px] overflow-hidden">
          {[{ l: '58%', w: 180, d: '0s', o: 0.09, c: '150 175 235' }, { l: '70%', w: 90, d: '-4s', o: 0.06, c: '255 255 255' }, { l: '80%', w: 240, d: '-9s', o: 0.12, c: '91 119 184' }].map(b => (
            <span key={b.l} className="sales-beam" style={{ left: b.l, width: b.w, animationDelay: b.d, background: `linear-gradient(to right, transparent, rgb(${b.c} / ${b.o}) 50%, transparent)` }} />
          ))}
        </div>
        <Container className="relative grid items-center gap-10 pt-10 pb-4 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:pt-20">
          <div className="contents text-center lg:block lg:text-left">
            <p className="order-1 text-center text-[0.6875rem] font-bold tracking-[0.16em] text-accent uppercase sm:text-sm lg:text-left">{SALES.eyebrow}</p>
            <h1 className="order-2 -mt-6 text-center text-[3rem] lg:mt-4 lg:text-left leading-[1.02] font-bold tracking-[-0.035em] text-balance text-[#f2f5fa] sm:text-[4.5rem]">
              <Headline text={page.h1} mark={mark} />
            </h1>
            <p className="order-5 mx-auto -mt-4 max-w-xl text-center text-[1.0625rem] leading-relaxed text-muted-text sm:text-lg lg:mx-0 lg:mt-5 lg:text-left"><Rich text={intro} /></p>
            <a href="#pricing" onClick={() => track('sales_fold_cta')} className="sales-btn sales-btn-gold order-4 -mt-4 w-full px-12 py-5 text-xl sm:mx-auto sm:w-auto lg:mt-8">
              {SALES.foldCta} <ArrowRight aria-hidden="true" className="h-6 w-6" />
            </a>
            <div className="order-6 -mt-6 text-center lg:mt-0 lg:text-left">
              <p className="mt-4 text-sm text-hint-text">14 days free · 0% fee on client payments · 30-day refund</p>
              <p className="mt-2 text-sm font-medium text-accent">{SALES.research}</p>
              {ad && <a href="/pro/demo" onClick={() => track('sales_demo_link', { ad: page.proAd! })} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#f2f5fa] underline underline-offset-4">Not sure yet? Read how it works and try the demo <ArrowRight aria-hidden="true" className="h-4 w-4" /></a>}
            </div>
          </div>
          <div id="vsl" className="order-3 mx-auto -mt-4 w-full max-w-[19rem] scroll-mt-20 sm:max-w-[24rem] lg:col-start-2 lg:row-start-1 lg:mt-0 lg:max-w-none">
            <div className="sales-panel overflow-hidden rounded-[1.75rem] p-1.5 shadow-[0_0_80px_-20px_rgb(229_185_78/0.35)]">
              <video className="block aspect-[4/5] w-full rounded-[1.4rem] bg-[#0b0f1a]" src="/sales/vsl.mp4" poster="/sales/vsl-poster.jpg" autoPlay muted loop playsInline preload="auto" aria-label="CalBudge Pro in 14 seconds: five apps become one, then the Needs attention list, payments, the lead pipeline and the import tool" />
            </div>
          </div>
        </Container>
      </section>

      {/* The offer's three pillars, each with its own loop */}
      <section aria-labelledby="pillars" className="mt-28 sm:mt-36">
        <Container className="max-w-6xl">
          <SectionHeading id="pillars" eyebrow="One app, three jobs">
            Your <span className="text-accent">client data</span>, your <span className="text-accent">CRM</span> and your <span className="text-accent">finances</span>, finally in one place
          </SectionHeading>
          <div className="mt-14 space-y-16 sm:space-y-20">
            {PILLARS.map((p, i) => (
              <article key={p.id} data-reveal className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
                <div className={cn(i % 2 && 'lg:order-last')}>
                  <div className="flex items-center gap-2 text-sm font-bold tracking-[0.14em] text-accent uppercase">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-accent text-[#131e36] tabular-nums">{i + 1}</span> {p.kicker}
                  </div>
                  <h3 className="mt-3 text-[2rem] leading-tight font-bold tracking-tight text-[#f2f5fa] sm:text-[2.5rem]">{p.title}</h3>
                  <p className="mt-5 flex gap-3 text-[1.125rem] leading-relaxed text-muted-text"><Check aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-accent" />{p.line}</p>
                </div>
                <div className="sales-panel overflow-hidden rounded-[1.75rem] p-1.5 shadow-[0_0_80px_-30px_rgb(229_185_78/0.35)]">
                  <video className="block aspect-[16/10] w-full rounded-[1.4rem] bg-[#0b0f1a]" src={p.video} poster={p.poster} autoPlay muted loop playsInline preload="metadata" aria-label={p.alt} />
                </div>
              </article>
            ))}
          </div>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-text">
            {FOUNDING.map(f => <span key={f} className="flex items-center gap-1.5"><Sparkles aria-hidden="true" className="h-3.5 w-3.5 text-accent" />{f}</span>)}
          </div>
        </Container>
      </section>

      {/* Problem, then CalBudge's answer to it, in four rows */}
      <section aria-labelledby="sound-familiar" className="mt-24 sm:mt-32">
        <Container className="max-w-6xl">
          <SectionHeading id="sound-familiar" eyebrow="Sound familiar?">What coaches say online, and how CalBudge fixes it</SectionHeading>
          <ol className="mt-12 space-y-8">
            {PAINS.map((p, i) => (
              <li key={p.said} data-reveal className="grid items-stretch gap-3 lg:grid-cols-[0.8fr_auto_1.2fr]">
                <div className="flex flex-col justify-center rounded-3xl border border-red-400/25 bg-red-500/[0.06] p-6 sm:p-7">
                  <div className="flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-red-300 uppercase">
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-red-400/15 tabular-nums">{i + 1}</span> The problem · {p.problem}
                  </div>
                  <blockquote className="mt-4 text-lg leading-snug font-medium text-[#f2f5fa] sm:text-xl">{p.said}</blockquote>
                  <p className="mt-2 text-sm text-hint-text">{p.where}</p>
                </div>
                <div aria-hidden="true" className="grid place-items-center">
                  <span className="grid h-11 w-11 rotate-90 place-items-center rounded-full bg-accent text-[#131e36] shadow-[0_0_30px_-6px_rgb(229_185_78/0.7)] lg:rotate-0">
                    <ArrowRight className="h-5 w-5" />
                  </span>
                </div>
                <div className="rounded-3xl p-[1px] [background:linear-gradient(135deg,rgb(229_185_78/0.6),rgb(92_112_160/0.35))]">
                  <div className="h-full rounded-[calc(1.5rem-1px)] bg-[#111725] p-6 sm:p-7">
                    <div className="text-xs font-bold tracking-[0.14em] text-accent uppercase">With CalBudge</div>
                    <h3 className="mt-2 text-[1.5rem] leading-tight font-bold tracking-tight text-[#f2f5fa] sm:text-[1.75rem]">{p.fix}</h3>
                    <figure className="mt-4 overflow-hidden rounded-2xl shadow-[0_0_0_1px_rgb(92_112_160/0.45),0_20px_40px_-20px_rgb(0_0_0/0.8)]">
                      <img src={p.img} alt={p.alt} loading="lazy" decoding="async" width={p.w} height={p.h} className="block h-auto w-full" />
                    </figure>
                    <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted-text">{p.point}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* The CRM pillar, live: the visitor runs it */}
      <section aria-labelledby="how-it-works" className="mt-28 sm:mt-36">
        <Container className="max-w-6xl">
          <div className="text-center">
            <SectionHeading id="how-it-works" eyebrow="Try it yourself">Watch a lead become a paying client</SectionHeading>
            <p className="mx-auto mt-3 max-w-2xl text-lg text-muted-text">Press play. The agent writes, books and sends the payment link. You make the one click that matters.</p>
          </div>
          <div id="demo" className="mt-10 scroll-mt-24">
            <AgentDemo onDone={() => setDemoDone(true)} />
          </div>
          <div className={cn('mt-10 rounded-[2rem] p-8 text-center transition-all duration-700 sm:p-12', demoDone ? 'sales-panel shadow-[0_0_100px_-30px_rgb(229_185_78/0.5)]' : 'bg-transparent')}>
            <p className="text-[1.75rem] leading-tight font-bold tracking-tight text-[#f2f5fa] sm:text-[2.5rem]">{demoDone ? 'That’s the whole job: read, decide, approve.' : 'Ready to see your own numbers?'}</p>
            <p className="mx-auto mt-3 max-w-xl text-muted-text">Pick a plan, lock the Founding Coach price and bring your clients over in one upload.</p>
            <a href="#pricing" onClick={() => track('sales_demo_cta')} className="sales-btn sales-btn-gold mt-8 w-full px-12 py-5 text-xl sm:w-auto">
              {SALES.foldCta} <ArrowRight aria-hidden="true" className="h-6 w-6" />
            </a>
          </div>
        </Container>
      </section>

      <Pricing source={source} />
      <OfferSummary />

      <Faq items={SALES_FAQ} />

      {/* P.S.: the integrations */}
      <section aria-labelledby="ps" className="mt-24 mb-8 sm:mt-32">
        <Container className="max-w-6xl">
          <div className="text-center">
            <h2 id="ps" className="mx-auto max-w-3xl text-[2rem] leading-[1.08] font-bold tracking-[-0.03em] text-balance text-[#f2f5fa] sm:text-[3rem]">
              Add your <span className="text-accent">integrations</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-text">Every integration feeds the same workflow, so data from one app shows up where you act on it.</p>
          </div>
          <div className="mt-14"><IntegrationsMap /></div>
          <div className="mt-12 text-center">
            <a href="#pricing" onClick={() => track('sales_ps_cta')} className="sales-btn sales-btn-gold w-full px-12 py-5 text-xl sm:w-auto">
              Get CalBudge and connect yours <ArrowRight aria-hidden="true" className="h-6 w-6" />
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}
