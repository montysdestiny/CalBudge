import { createContext, useContext, useEffect, useRef, useState } from 'react';
import EarlyAccessForm from '@/components/EarlyAccessForm';
import { track } from '@/lib/consent';
import { resultEmailsOn } from '@/lib/earlyAccess';
import type { Lang } from '@/lib/i18n';

// The free coach tools from the SEO board: each runs in the browser, is shareable (the inputs go in the
// link after #t=, never to a server), can save the result by email (once MailerLite is set up for it,
// lib/earlyAccess.ts resultEmailsOn), and reports use/share/save events so the weak ones can be cut.
// Every tool works in English and Spanish (the /es/herramientas pages); the wording is in W below.

type Kind = 'revenue' | 'icp' | 'email' | 'retention' | 'pricing' | 'invoice';

const LangCtx = createContext<Lang>('en');
const useLang = () => useContext(LangCtx);
const pick = <T,>(lang: Lang, en: T, es: T) => (lang === 'es' ? es : en);

const enc = (v: unknown) => btoa(unescape(encodeURIComponent(JSON.stringify(v)))).replace(/=+$/, '');
function dec<T>(s: string): T | null {
  try { return JSON.parse(decodeURIComponent(escape(atob(s)))) as T; } catch { return null; }
}

/** State that starts from the share link (if any) and keeps the link up to date. */
function useShared<T extends object>(initial: T, slug: string): [T, (p: Partial<T>) => void] {
  const [v, setV] = useState(initial);
  const used = useRef(false);
  useEffect(() => {
    const m = window.location.hash.match(/#t=([\w+/-]+)/);
    const got = m ? dec<Partial<T>>(m[1]) : null;
    if (got) setV(s => ({ ...s, ...got }));
  }, []);
  return [v, p => {
    setV(s => {
      const n = { ...s, ...p };
      window.history.replaceState(null, '', `#t=${enc(n)}`);
      return n;
    });
    if (!used.current) { used.current = true; track('tool_use', { tool: slug }); }
  }];
}

const field = 'w-full rounded-xl border border-line bg-paper px-3 py-2.5 text-[0.9375rem] text-ink outline-none focus-visible:border-accent';
const lab = 'block text-sm font-medium text-ink';

function Num({ label, value, onChange, step = 1, min = 0, suffix }: { label: string; value: number; onChange: (n: number) => void; step?: number; min?: number; suffix?: string }) {
  return (
    <label className={lab}>
      {label}{suffix && <span className="font-normal text-hint-text"> ({suffix})</span>}
      <input type="number" inputMode="decimal" min={min} step={step} value={Number.isFinite(value) ? value : ''} onChange={e => onChange(Math.max(min, Number(e.target.value) || 0))} className={`${field} mt-1.5`} />
    </label>
  );
}

function Pick<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: readonly T[]; onChange: (v: T) => void }) {
  return (
    <label className={lab}>
      {label}
      <select value={value} onChange={e => onChange(e.target.value as T)} className={`${field} mt-1.5`}>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );
}

/** A select whose value is an index into `options` (so a share link works in either language). */
function PickIx({ label, value, options, onChange }: { label: string; value: number; options: readonly string[]; onChange: (i: number) => void }) {
  return (
    <label className={lab}>
      {label}
      <select value={value} onChange={e => onChange(Number(e.target.value))} className={`${field} mt-1.5`}>
        {options.map((o, i) => <option key={o} value={i}>{o}</option>)}
      </select>
    </label>
  );
}

/** Copy the share link, and (when set up) email the result. */
function SaveResult({ slug, summary }: { slug: string; summary: string }) {
  const lang = useLang();
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(false);
  async function copy() {
    try { await navigator.clipboard.writeText(window.location.href); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* the link is in the address bar */ }
    track('tool_share', { tool: slug });
  }
  const emailMe = pick(lang, 'Email me this result', 'Enviarme este resultado por email');
  return (
    <div className="mt-5 border-t border-line pt-5">
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={copy} className="cursor-pointer rounded-full border border-line bg-paper px-5 py-2.5 text-sm font-medium text-ink hover:border-ink">
          {copied ? pick(lang, 'Link copied', 'Enlace copiado') : pick(lang, 'Copy a link to this result', 'Copiar un enlace a este resultado')}
        </button>
        {resultEmailsOn && !open && (
          <button type="button" onClick={() => { setOpen(true); track('tool_save_open', { tool: slug }); }} className="cursor-pointer rounded-full border-none bg-ink px-5 py-2.5 text-sm font-medium text-paper hover:bg-ink-hover">
            {emailMe}
          </button>
        )}
      </div>
      <p className="mt-2 text-xs text-hint-text">{pick(lang, 'The link holds your inputs. Nothing you type is sent anywhere unless you ask for the email.', 'El enlace guarda tus datos. Nada de lo que escribes se envía a ningún sitio salvo que pidas el email.')}</p>
      {resultEmailsOn && open && (
        <div className="mt-4">
          <EarlyAccessForm
            source="tool_result"
            cta={emailMe}
            label="Email me this result"
            interest={`${slug}: ${summary}`.slice(0, 200)}
            resultLink={typeof window === 'undefined' ? '' : window.location.href}
            doneText={pick(lang, 'Sent. The link to your result is on its way.', 'Enviado. El enlace a tu resultado va de camino.')}
            lang={lang}
          />
        </div>
      )}
    </div>
  );
}

function Box({ children, title }: { children: React.ReactNode; title: string }) {
  return (
    <section aria-label={title} className="mt-8 rounded-2xl bg-card p-5 shadow-ring sm:p-6">
      <h2 className="text-lg font-medium text-ink">{title}</h2>
      {children}
    </section>
  );
}

function Results({ rows, big }: { rows: [string, string][]; big: number[] }) {
  return (
    <dl className="mt-6 divide-y divide-line rounded-xl border border-line">
      {rows.map(([k, val], i) => (
        <div key={k} className={`flex items-baseline justify-between gap-4 px-4 py-3 ${big.includes(i) ? 'bg-paper' : ''}`}>
          <dt className="text-sm text-muted-text">{k}</dt>
          <dd className={`tabular-nums text-ink ${big.includes(i) ? 'text-xl font-medium' : 'text-base'}`}>{val}</dd>
        </div>
      ))}
    </dl>
  );
}

function CopyText({ text, slug, label }: { text: string; slug: string; label: string }) {
  const lang = useLang();
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => { try { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 2000); } catch { /* select and copy by hand */ } track('tool_copy', { tool: slug }); }}
      className="mt-4 cursor-pointer rounded-full border-none bg-accent px-6 py-3 text-sm font-medium text-ink hover:bg-accent-hover"
    >
      {done ? pick(lang, 'Copied', 'Copiado') : label}
    </button>
  );
}

const CUR = ['€', '$', '£'] as const;
const useMoney = (cur: string, decimals = 0) => {
  const lang = useLang();
  return (n: number) => `${cur}${n.toLocaleString(lang === 'es' ? 'es-ES' : 'en', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}`;
};

// ---------------------------------------------------------------- income calculator

function Revenue({ slug }: { slug: string }) {
  const lang = useLang();
  const P = <T,>(en: T, es: T) => pick(lang, en, es);
  const [v, set] = useShared({ clients: 20, price: 150, cur: '€' as (typeof CUR)[number], churn: 5, add: 2, fee: 2.9, platform: 0, software: 50 }, slug);
  const money = useMoney(v.cur);
  const monthly = v.clients * v.price;
  let c = v.clients, year = 0, yearNoChurn = 0, c0 = v.clients;
  for (let m = 0; m < 12; m++) {
    year += c * v.price; yearNoChurn += c0 * v.price;
    c = c * (1 - v.churn / 100) + v.add; c0 = c0 + v.add;
  }
  const fees = year * (v.fee + v.platform) / 100;
  const net = year - fees - v.software * 12;
  const rows: [string, string][] = [
    [P('This month', 'Este mes'), money(monthly)],
    [P('Next 12 months', 'Próximos 12 meses'), money(year)],
    [P('Payment and platform fees (12 months)', 'Comisiones de pago y plataforma (12 meses)'), money(fees)],
    [P('Software (12 months)', 'Software (12 meses)'), money(v.software * 12)],
    [P('Left after fees and software', 'Te queda tras comisiones y software'), money(net)],
    [P('Clients in 12 months', 'Clientes dentro de 12 meses'), String(Math.round(c))],
    [P('What churn costs you this year', 'Lo que te cuestan las bajas este año'), money(yearNoChurn - year)],
  ];
  return (
    <Box title={P('Your numbers', 'Tus números')}>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Num label={P('Active clients', 'Clientes activos')} value={v.clients} onChange={n => set({ clients: n })} />
        <div className="grid grid-cols-[1fr_5rem] gap-2">
          <Num label={P('Average price a month', 'Precio medio al mes')} value={v.price} onChange={n => set({ price: n })} />
          <Pick label={P('Currency', 'Moneda')} value={v.cur} options={CUR} onChange={x => set({ cur: x })} />
        </div>
        <Num label={P('Clients lost a month', 'Clientes que se dan de baja al mes')} suffix="%" value={v.churn} step={0.5} onChange={n => set({ churn: Math.min(100, n) })} />
        <Num label={P('New clients a month', 'Clientes nuevos al mes')} value={v.add} onChange={n => set({ add: n })} />
        <Num label={P('Payment provider fee', 'Comisión del proveedor de pagos')} suffix={P('% of payments', '% de los pagos')} value={v.fee} step={0.1} onChange={n => set({ fee: Math.min(50, n) })} />
        <Num label={P('Platform’s cut of payments', 'Comisión de la plataforma')} suffix="%" value={v.platform} step={0.5} onChange={n => set({ platform: Math.min(50, n) })} />
        <Num label={P('Software a month', 'Software al mes')} suffix={v.cur} value={v.software} onChange={n => set({ software: n })} />
      </div>
      <Results rows={rows} big={[1, 4]} />
      {v.platform > 0 && (
        <p className="mt-3 text-sm text-muted-text">
          {P(`Your platform’s ${v.platform}% cut is `, `El ${v.platform}% de tu plataforma son `)}<strong className="text-ink">{money(year * v.platform / 100)}</strong>
          {P(' this year. CalBudge Pro will take 0% of client payments (card fees still apply).', ' este año. CalBudge Pro se quedará con el 0% de los pagos de tus clientes (las comisiones de tarjeta siguen aplicando).')}
        </p>
      )}
      <p className="mt-3 text-xs text-hint-text">{P('An estimate from your inputs: it assumes the same price and the same monthly churn all year, before tax.', 'Una estimación con tus datos: supone el mismo precio y las mismas bajas cada mes durante todo el año, antes de impuestos.')}</p>
      <SaveResult slug={slug} summary={`${v.clients} clients at ${money(v.price)}: ${money(year)} in 12 months`} />
    </Box>
  );
}

// ---------------------------------------------------------------- ICP generator

const ICP = {
  en: {
    who: ['Busy parents', 'Office workers, 30 to 50', 'Women over 40', 'Men, 35 to 55', 'Students and young adults', 'New mums', 'Adults over 60', 'Amateur athletes'],
    goal: ['lose fat', 'build muscle', 'get stronger', 'feel healthier and have more energy', 'perform better in their sport', 'build habits that last'],
    obst: ['No time', 'Tried everything before', 'Nervous in the gym', 'Emotional or stress eating', 'Aches, pains or old injuries', 'Starts strong, then stops'],
    format: ['online', 'in-person', 'hybrid'],
    price: ['under €100 a month', '€100 to €250 a month', 'over €250 a month'],
    where: [
      'school-run parent groups, local Facebook groups, Instagram Reels at night, parenting podcasts',
      'LinkedIn, lunchtime and after-work searches, workplace wellness schemes, commuter podcasts',
      'Facebook groups on menopause and midlife health, Instagram, YouTube, local community groups',
      'YouTube, Reddit (r/fitness30plus and similar), podcasts, local sports clubs',
      'TikTok, Instagram, university sports societies, Discord communities',
      'postnatal groups, mum-and-baby classes, Instagram, parenting forums',
      'Facebook, local community centres, GP and physio referrals, word of mouth',
      'running and cycling clubs, Strava clubs, race events, sport-specific subreddits',
    ],
    words: [
      ['“I don’t have an hour to train”, “I’m always running late”, “fit it around work”', 'short sessions, plans that fit a real week'],
      ['“nothing sticks”, “I’ve done every diet”, “I always end up back here”', 'a different approach, accountability, small proof early'],
      ['“I don’t know what I’m doing”, “everyone’s watching”, “where do I start”', 'step-by-step, private, no judgement'],
      ['“I’m good all day then ruin it at night”, “stress eating”, “snacking”', 'no guilt, routines for hard days'],
      ['“my knee won’t let me”, “my back’s been bad”, “scared to make it worse”', 'safe progressions, working around pain'],
      ['“I’m great for two weeks”, “I lose motivation”, “life gets in the way”', 'weekly check-ins, someone noticing when you slip'],
    ],
  },
  es: {
    who: ['Madres y padres ocupados', 'Oficinistas de 30 a 50 años', 'Mujeres de más de 40', 'Hombres de 35 a 55', 'Estudiantes y jóvenes', 'Madres recientes', 'Mayores de 60', 'Deportistas aficionados'],
    goal: ['perder grasa', 'ganar músculo', 'ganar fuerza', 'sentirse más sanos y con más energía', 'rendir mejor en su deporte', 'crear hábitos que duren'],
    obst: ['No tienen tiempo', 'Ya lo han probado todo', 'Les intimida el gimnasio', 'Comen por ansiedad o estrés', 'Molestias, dolores o lesiones antiguas', 'Empiezan fuerte y lo dejan'],
    format: ['online', 'presencial', 'híbrido'],
    price: ['menos de 100 € al mes', 'de 100 a 250 € al mes', 'más de 250 € al mes'],
    where: [
      'grupos de madres y padres del colegio, grupos locales de Facebook, Reels de Instagram por la noche, pódcasts de crianza',
      'LinkedIn, búsquedas a mediodía y después del trabajo, programas de bienestar de empresa, pódcasts para el trayecto',
      'grupos de Facebook sobre menopausia y salud a partir de los 40, Instagram, YouTube, asociaciones del barrio',
      'YouTube, Reddit, pódcasts, clubes deportivos locales',
      'TikTok, Instagram, clubes deportivos de la universidad, comunidades de Discord',
      'grupos de posparto, clases de mamá y bebé, Instagram, foros de crianza',
      'Facebook, centros cívicos, recomendaciones de médicos y fisios, el boca a boca',
      'clubes de running y ciclismo, clubes de Strava, carreras populares, foros de su deporte',
    ],
    words: [
      ['«no tengo una hora para entrenar», «siempre voy tarde», «que encaje con el trabajo»', 'sesiones cortas, planes que encajan en una semana real'],
      ['«nada me funciona», «he hecho todas las dietas», «siempre acabo igual»', 'un enfoque distinto, alguien a quien rendir cuentas, resultados pequeños pronto'],
      ['«no sé lo que hago», «todo el mundo me mira», «no sé por dónde empezar»', 'paso a paso, en privado, sin juicios'],
      ['«lo hago bien todo el día y lo estropeo por la noche», «como por estrés», «picoteo»', 'sin culpa, rutinas para los días difíciles'],
      ['«la rodilla no me deja», «tengo mal la espalda», «me da miedo empeorar»', 'progresiones seguras, trabajar alrededor del dolor'],
      ['«las dos primeras semanas voy genial», «pierdo la motivación», «la vida se complica»', 'revisiones semanales, alguien que se da cuenta cuando flojeas'],
    ],
  },
} as const;

function Icp({ slug }: { slug: string }) {
  const lang = useLang();
  const P = <T,>(en: T, es: T) => pick(lang, en, es);
  const L = ICP[lang];
  const [v, set] = useShared({ who: 0, goal: 0, obst: 0, format: 0, price: 1, you: '' }, slug);
  const ix = (n: unknown, len: number) => (typeof n === 'number' && n >= 0 && n < len ? n : 0);
  const who = ix(v.who, L.who.length), goal = ix(v.goal, L.goal.length), obst = ix(v.obst, L.obst.length), format = ix(v.format, L.format.length), price = ix(v.price, L.price.length);
  const [words, angle] = L.words[obst];
  const you = v.you.trim();
  const W = L.who[who], G = L.goal[goal], O = L.obst[obst].toLowerCase();
  const profile = P(
    `${W} who want to ${G}, but their biggest obstacle is “${O}”. They want ${L.format[format]} coaching at ${L.price[price]}${you ? `, from a coach who ${you}` : ''}. They’ve usually tried to do it alone and want someone who notices when they slip.`,
    `${W} que quieren ${G}, pero su mayor obstáculo es «${O}». Buscan un entrenamiento ${L.format[format]} por ${L.price[price]}${you ? `, con un entrenador que ${you}` : ''}. Normalmente ya lo han intentado solos y quieren a alguien que se dé cuenta cuando flojean.`,
  );
  const hooks = P(
    [`${W}: you don’t need more motivation to ${G}. You need a plan built around “${O}”.`, `The plan to ${G} for ${W.toLowerCase()} who’ve struggled with “${O}”.`, `What I’d tell ${W.toLowerCase()} who want to ${G} this year.`],
    [`${W}: no te hace falta más motivación para ${G}. Te hace falta un plan pensado para «${O}».`, `El plan para ${G} pensado para ${W.toLowerCase()} que chocan con «${O}».`, `Lo que le diría a ${W.toLowerCase()} que quieren ${G} este año.`],
  );
  const text = P(
    `Ideal client: ${profile}\nWhere to find them: ${L.where[who]}.\nWords they use: ${words}.\nWhat to offer: ${angle}.\nHooks:\n- ${hooks.join('\n- ')}`,
    `Cliente ideal: ${profile}\nDónde encontrarlos: ${L.where[who]}.\nLas palabras que usan: ${words}.\nQué ofrecer: ${angle}.\nGanchos:\n- ${hooks.join('\n- ')}`,
  );
  return (
    <Box title={P('Build your ideal client', 'Crea tu cliente ideal')}>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <PickIx label={P('Who do you coach best?', '¿A quién entrenas mejor?')} value={who} options={L.who} onChange={x => set({ who: x })} />
        <PickIx label={P('What do they want most?', '¿Qué es lo que más quieren?')} value={goal} options={L.goal} onChange={x => set({ goal: x })} />
        <PickIx label={P('What’s in their way?', '¿Qué se lo impide?')} value={obst} options={L.obst} onChange={x => set({ obst: x })} />
        <PickIx label={P('How do you coach?', '¿Cómo entrenas?')} value={format} options={L.format} onChange={x => set({ format: x })} />
        <PickIx label={P('Your price', 'Tu precio')} value={price} options={L.price} onChange={x => set({ price: x })} />
        <label className={lab}>
          {P('Your edge', 'Lo que te diferencia')} <span className="font-normal text-hint-text">({P('optional', 'opcional')})</span>
          <input value={v.you} maxLength={80} onChange={e => set({ you: e.target.value })} placeholder={P('e.g. lost 20 kg as a busy dad', 'p. ej. perdió 20 kg siendo un padre ocupado')} className={`${field} mt-1.5`} />
        </label>
      </div>
      <div className="mt-6 space-y-4 rounded-xl border border-line bg-paper p-5 text-[0.9375rem] leading-relaxed text-muted-text">
        <p><strong className="text-ink">{P('Your ideal client.', 'Tu cliente ideal.')}</strong> {profile}</p>
        <p><strong className="text-ink">{P('Where to find them.', 'Dónde encontrarlos.')}</strong> {L.where[who]}.</p>
        <p><strong className="text-ink">{P('Words they use.', 'Las palabras que usan.')}</strong> {words}.</p>
        <p><strong className="text-ink">{P('What to offer.', 'Qué ofrecer.')}</strong> {angle}.</p>
        <div><strong className="text-ink">{P('Hooks for posts and ads.', 'Ganchos para publicaciones y anuncios.')}</strong>
          <ul className="mt-1 list-disc pl-5">{hooks.map(h => <li key={h}>{h}</li>)}</ul>
        </div>
      </div>
      <CopyText text={text} slug={slug} label={P('Copy the profile', 'Copiar el perfil')} />
      <SaveResult slug={slug} summary={`${ICP.en.who[who]} / ${ICP.en.goal[goal]} / ${ICP.en.obst[obst]}`} />
    </Box>
  );
}

// ---------------------------------------------------------------- email generator

const EMAIL = {
  en: { types: ['Weekly check-in', 'Late payment: day 1', 'Late payment: day 3', 'Late payment: day 7', 'Client went quiet', 'Welcome a new client', 'Renewal'], tones: ['Friendly', 'Direct'] },
  es: { types: ['Revisión semanal', 'Pago atrasado: día 1', 'Pago atrasado: día 3', 'Pago atrasado: día 7', 'Cliente que se ha alejado', 'Bienvenida a un cliente nuevo', 'Renovación'], tones: ['Cercano', 'Directo'] },
} as const;

function draft(lang: Lang, type: number, friendly: boolean, d: { client: string; coach: string; amount: string; month: string; link: string }) {
  const es = lang === 'es';
  const hi = es ? `Hola, ${d.client || '[nombre]'}:` : `Hi ${d.client || '[name]'},`;
  const sign = `\n\n${d.coach || (es ? '[tu nombre]' : '[your name]')}`;
  const link = d.link || (es ? '[enlace de pago]' : '[payment link]');
  const amt = d.amount || (es ? '[importe]' : '[amount]');
  const mon = d.month || (es ? '[mes]' : '[month]');
  const en: [string, string][] = [
    [`${hi}\n\nCheck-in time! How did this week go? Send me your average weight, how many days you stuck to the plan, and the best and hardest moment of the week. Takes 3 minutes.`, `${hi}\n\nYour weekly check-in is due today: average weight, days on plan, sessions done, and one thing that got in the way.`],
    [`${hi}\n\nQuick one: your ${mon} payment of ${amt} didn’t come through. Here’s the link in case it slipped: ${link}\n\nThanks!`, `${hi}\n\nYour ${mon} payment of ${amt} is due and hasn’t come through yet. You can pay here: ${link}`],
    [`${hi}\n\nJust a reminder that ${amt} for ${mon} is still open. You can pay here: ${link}\n\nLet me know if anything’s changed.`, `${hi}\n\n${amt} for ${mon} is now 3 days late. Please pay here today: ${link}`],
    [`${hi}\n\n${mon}’s ${amt} is now a week late, so I’ll need to pause our sessions from Monday until it’s settled: ${link}\n\nHappy to talk if something’s up.`, `${hi}\n\n${mon}’s ${amt} is a week overdue. Sessions are paused from Monday until it’s paid: ${link}`],
    [`${hi}\n\nHaven’t heard from you in a bit and wanted to check you’re OK. No pressure at all. If the last couple of weeks got busy, tell me what got in the way and we’ll make the plan fit again.`, `${hi}\n\nI’ve not had a check-in from you for two weeks. What’s got in the way? Reply with one line and I’ll adjust your plan this week.`],
    [`${hi}\n\nWelcome aboard, I’m really glad you’re here! First step: fill in your intake form so I can build your plan around you. Your first check-in is next week.`, `${hi}\n\nWelcome. Please complete your intake form by Friday so I can build your plan. Check-ins are weekly.`],
    [`${hi}\n\nYour current block ends in two weeks, and you’ve come a long way. Want to carry on? I’d love to plan the next 12 weeks with you. Reply and we’ll book a quick call.`, `${hi}\n\nYour block ends in two weeks. Reply by Friday if you’d like to continue and I’ll send the next plan and payment link.`],
  ];
  const esT: [string, string][] = [
    [`${hi}\n\n¡Toca revisión! ¿Qué tal ha ido la semana? Mándame tu peso medio, cuántos días has seguido el plan y el mejor y el peor momento de la semana. Son 3 minutos.`, `${hi}\n\nHoy toca tu revisión semanal: peso medio, días siguiendo el plan, sesiones hechas y una cosa que te lo haya puesto difícil.`],
    [`${hi}\n\nUna cosa rápida: no me ha llegado el pago de ${mon} (${amt}). Te dejo el enlace por si se te pasó: ${link}\n\n¡Gracias!`, `${hi}\n\nEl pago de ${mon} (${amt}) ya venció y todavía no ha llegado. Puedes pagar aquí: ${link}`],
    [`${hi}\n\nTe recuerdo que el pago de ${mon} (${amt}) sigue pendiente. Puedes pagar aquí: ${link}\n\nSi ha cambiado algo, dímelo.`, `${hi}\n\nEl pago de ${mon} (${amt}) lleva 3 días de retraso. Por favor, págalo hoy aquí: ${link}`],
    [`${hi}\n\nEl pago de ${mon} (${amt}) lleva ya una semana de retraso, así que tendré que pausar nuestras sesiones a partir del lunes hasta que esté al día: ${link}\n\nSi pasa algo, lo hablamos.`, `${hi}\n\nEl pago de ${mon} (${amt}) lleva una semana de retraso. Las sesiones quedan en pausa desde el lunes hasta que esté pagado: ${link}`],
    [`${hi}\n\nHace un tiempo que no sé de ti y quería saber si estás bien. Sin ninguna presión. Si estas semanas se han complicado, cuéntame qué ha pasado y adaptamos el plan.`, `${hi}\n\nLlevo dos semanas sin recibir tu revisión. ¿Qué te lo está poniendo difícil? Respóndeme con una línea y ajusto tu plan esta semana.`],
    [`${hi}\n\n¡Bienvenido/a, me alegra mucho tenerte aquí! Primer paso: rellena el formulario inicial para que pueda preparar tu plan a tu medida. Tu primera revisión será la semana que viene.`, `${hi}\n\nBienvenido/a. Rellena el formulario inicial antes del viernes para que pueda preparar tu plan. Las revisiones son semanales.`],
    [`${hi}\n\nTu bloque actual termina dentro de dos semanas y has avanzado muchísimo. ¿Seguimos? Me encantaría planificar contigo las próximas 12 semanas. Respóndeme y hacemos una llamada corta.`, `${hi}\n\nTu bloque termina dentro de dos semanas. Si quieres continuar, respóndeme antes del viernes y te mando el siguiente plan y el enlace de pago.`],
  ];
  const t = (es ? esT : en)[type] ?? en[0];
  return (friendly ? t[0] : t[1]) + sign;
}

function EmailGen({ slug }: { slug: string }) {
  const lang = useLang();
  const P = <T,>(en: T, es: T) => pick(lang, en, es);
  const L = EMAIL[lang];
  const [v, set] = useShared({ type: 1, tone: 0, client: '', coach: '', amount: '', month: '', link: '' }, slug);
  const type = typeof v.type === 'number' && v.type >= 0 && v.type < L.types.length ? v.type : 1;
  const tone = v.tone === 1 ? 1 : 0;
  const auto = draft(lang, type, tone === 0, v);
  const [text, setText] = useState(auto);
  useEffect(() => setText(auto), [auto]);
  const money = type >= 1 && type <= 3;
  return (
    <Box title={P('Write the message', 'Escribe el mensaje')}>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <PickIx label={P('Situation', 'Situación')} value={type} options={L.types} onChange={x => set({ type: x })} />
        <PickIx label={P('Tone', 'Tono')} value={tone} options={L.tones} onChange={x => set({ tone: x })} />
        <label className={lab}>{P('Client’s first name', 'Nombre del cliente')}<input value={v.client} maxLength={40} onChange={e => set({ client: e.target.value })} className={`${field} mt-1.5`} /></label>
        <label className={lab}>{P('Your name', 'Tu nombre')}<input value={v.coach} maxLength={40} onChange={e => set({ coach: e.target.value })} className={`${field} mt-1.5`} /></label>
        {money && (
          <>
            <label className={lab}>{P('Amount', 'Importe')}<input value={v.amount} maxLength={20} placeholder={P('€120', '120 €')} onChange={e => set({ amount: e.target.value })} className={`${field} mt-1.5`} /></label>
            <label className={lab}>{P('Month', 'Mes')}<input value={v.month} maxLength={20} placeholder={P('January', 'enero')} onChange={e => set({ month: e.target.value })} className={`${field} mt-1.5`} /></label>
            <label className={`${lab} sm:col-span-2`}>{P('Payment link', 'Enlace de pago')}<input value={v.link} maxLength={200} placeholder="https://…" onChange={e => set({ link: e.target.value })} className={`${field} mt-1.5`} /></label>
          </>
        )}
      </div>
      <label className={`${lab} mt-6`}>
        {P('Your message', 'Tu mensaje')} <span className="font-normal text-hint-text">({P('edit anything', 'puedes editarlo')})</span>
        <textarea value={text} onChange={e => setText(e.target.value)} rows={8} className={`${field} mt-1.5 font-normal leading-relaxed`} />
      </label>
      <CopyText text={text} slug={slug} label={P('Copy the message', 'Copiar el mensaje')} />
      <SaveResult slug={slug} summary={EMAIL.en.types[type]} />
    </Box>
  );
}

// ---------------------------------------------------------------- retention rate calculator

function Retention({ slug }: { slug: string }) {
  const lang = useLang();
  const P = <T,>(en: T, es: T) => pick(lang, en, es);
  const [v, set] = useShared({ start: 20, added: 3, end: 21, price: 150, cur: '€' as (typeof CUR)[number] }, slug);
  const money = useMoney(v.cur);
  const fmt = (n: number) => n.toLocaleString(lang === 'es' ? 'es-ES' : 'en', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const kept = Math.max(0, v.end - v.added);
  const rate = v.start > 0 ? Math.min(100, (kept / v.start) * 100) : 0;
  const churn = 100 - rate;
  const life = churn > 0 ? 100 / churn : Infinity;
  const ltv = life * v.price;
  const better = churn > 1 ? 100 / (churn - 1) : Infinity;
  const yr = (ch: number) => { let c = v.start, t = 0; for (let m = 0; m < 12; m++) { t += c * v.price; c = c * (1 - ch / 100); } return t; };
  const gain = churn > 1 ? yr(churn - 1) - yr(churn) : 0;
  const months = P('months', 'meses');
  const rows: [string, string][] = [
    [P('Monthly retention rate', 'Tasa de retención mensual'), `${fmt(rate)}%`],
    [P('Monthly churn rate', 'Tasa de bajas mensual'), `${fmt(churn)}%`],
    [P('Average client lifetime', 'Duración media de un cliente'), Number.isFinite(life) ? `${fmt(life)} ${months}` : P('No clients lost', 'Sin bajas')],
    [P('Lifetime value per client', 'Valor de vida de cada cliente'), Number.isFinite(ltv) ? money(ltv) : '–'],
    [P('If churn were 1 point lower: lifetime', 'Con 1 punto menos de bajas: duración'), Number.isFinite(better) ? `${fmt(better)} ${months}` : '–'],
    [P('…and extra revenue from today’s clients over 12 months', '…e ingresos extra de tus clientes actuales en 12 meses'), gain > 0 ? money(gain) : '–'],
  ];
  return (
    <Box title={P('Your month', 'Tu mes')}>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Num label={P('Clients at the start of the month', 'Clientes al empezar el mes')} value={v.start} onChange={n => set({ start: n })} />
        <Num label={P('New clients during the month', 'Clientes nuevos durante el mes')} value={v.added} onChange={n => set({ added: n })} />
        <Num label={P('Clients at the end of the month', 'Clientes al acabar el mes')} value={v.end} onChange={n => set({ end: n })} />
        <div className="grid grid-cols-[1fr_5rem] gap-2">
          <Num label={P('Average price a month', 'Precio medio al mes')} value={v.price} onChange={n => set({ price: n })} />
          <Pick label={P('Currency', 'Moneda')} value={v.cur} options={CUR} onChange={x => set({ cur: x })} />
        </div>
      </div>
      <Results rows={rows} big={[0, 3]} />
      {v.end - v.added > v.start && <p className="mt-3 text-sm text-muted-text">{P('Clients at the end minus new ones is more than you started with: check the numbers (paused clients coming back count as new).', 'Los clientes del final menos los nuevos superan a los del principio: revisa los números (los clientes que vuelven de una pausa cuentan como nuevos).')}</p>}
      <p className="mt-3 text-xs text-hint-text">{P('Lifetime assumes the same churn every month. An estimate, not a forecast.', 'La duración supone las mismas bajas cada mes. Es una estimación, no una previsión.')}</p>
      <SaveResult slug={slug} summary={`Retention ${rate.toFixed(1)}%, lifetime value ${Number.isFinite(ltv) ? money(ltv) : 'n/a'}`} />
    </Box>
  );
}

// ---------------------------------------------------------------- pricing calculator

function Pricing({ slug }: { slug: string }) {
  const lang = useLang();
  const P = <T,>(en: T, es: T) => pick(lang, en, es);
  const [v, set] = useShared({ target: 40000, costs: 250, hours: 30, perClient: 1, fill: 80, fee: 2.9, sessions: 4, cur: '€' as (typeof CUR)[number] }, slug);
  const money = useMoney(v.cur);
  const capacity = v.perClient > 0 ? Math.floor(v.hours / v.perClient) : 0;
  const planned = Math.max(1, Math.floor(capacity * v.fill / 100));
  const need = (v.target + v.costs * 12) / Math.max(0.5, 1 - v.fee / 100);
  const price = need / 12 / planned;
  const full = capacity > 0 ? need / 12 / capacity : 0;
  const rows: [string, string][] = [
    [P('Clients you can coach well', 'Clientes que puedes atender bien'), String(capacity)],
    [P(`Clients to plan for (${v.fill}% full)`, `Clientes para los que planificar (${v.fill}% de ocupación)`), String(planned)],
    [P('Revenue you need a year', 'Ingresos que necesitas al año'), money(need)],
    [P('Minimum monthly price per client', 'Precio mínimo mensual por cliente'), money(price)],
    [P('Price if you were 100% full', 'Precio con el 100% de ocupación'), money(full)],
    [P(`Per session (${v.sessions} sessions a month)`, `Por sesión (${v.sessions} sesiones al mes)`), v.sessions > 0 ? money(price / v.sessions) : '–'],
  ];
  return (
    <Box title={P('Your numbers', 'Tus números')}>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="grid grid-cols-[1fr_5rem] gap-2">
          <Num label={P('Income you want a year', 'Ingresos que quieres al año')} suffix={P('before tax', 'antes de impuestos')} value={v.target} step={1000} onChange={n => set({ target: n })} />
          <Pick label={P('Currency', 'Moneda')} value={v.cur} options={CUR} onChange={x => set({ cur: x })} />
        </div>
        <Num label={P('Business costs a month', 'Gastos del negocio al mes')} suffix={P('software, rent, insurance', 'software, alquiler, seguro')} value={v.costs} onChange={n => set({ costs: n })} />
        <Num label={P('Coaching hours a week', 'Horas de entrenamiento a la semana')} value={v.hours} onChange={n => set({ hours: Math.min(80, n) })} />
        <Num label={P('Hours each client takes a week', 'Horas que te lleva cada cliente a la semana')} suffix={P('calls, check-ins, programming', 'llamadas, revisiones, programación')} value={v.perClient} step={0.25} onChange={n => set({ perClient: n })} />
        <Num label={P('Plan to be this full', 'Ocupación prevista')} suffix="%" value={v.fill} step={5} onChange={n => set({ fill: Math.min(100, Math.max(10, n)) })} />
        <Num label={P('Payment provider fee', 'Comisión del proveedor de pagos')} suffix="%" value={v.fee} step={0.1} onChange={n => set({ fee: Math.min(20, n) })} />
        <Num label={P('Sessions a month per client', 'Sesiones al mes por cliente')} suffix={P('for the per-session price', 'para el precio por sesión')} value={v.sessions} onChange={n => set({ sessions: n })} />
      </div>
      <Results rows={rows} big={[3]} />
      <p className="mt-3 text-xs text-hint-text">{P('The minimum that hits your target at the fill rate you plan for, before tax. Your market may support more.', 'El mínimo para llegar a tu objetivo con la ocupación prevista, antes de impuestos. Tu mercado puede admitir más.')}</p>
      <SaveResult slug={slug} summary={`Minimum price ${money(price)} a month for ${planned} clients`} />
    </Box>
  );
}

// ---------------------------------------------------------------- invoice generator

type Line = { d: string; q: number; p: number };

function Invoice({ slug }: { slug: string }) {
  const lang = useLang();
  const P = <T,>(en: T, es: T) => pick(lang, en, es);
  const [v, set] = useShared({
    from: '', contact: '', to: '', no: '2027-001', date: '', due: '', tax: 0, pay: '',
    terms: P('Payment is due by the due date. After 7 days, sessions pause until it’s settled.', 'El pago vence en la fecha indicada. Pasados 7 días, las sesiones quedan en pausa hasta que esté al día.'),
    cur: '€' as (typeof CUR)[number], lines: [{ d: P('Online coaching (1 month)', 'Entrenamiento online (1 mes)'), q: 1, p: 150 }] as Line[],
  }, slug);
  const money = useMoney(v.cur, 2);
  const sub = v.lines.reduce((t, l) => t + l.q * l.p, 0);
  const tax = sub * v.tax / 100;
  const line = (i: number, p: Partial<Line>) => set({ lines: v.lines.map((l, j) => (j === i ? { ...l, ...p } : l)) });
  return (
    <Box title={P('Your invoice', 'Tu factura')}>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 print:hidden">
        <label className={lab}>{P('Your name or business', 'Tu nombre o empresa')}<input value={v.from} maxLength={80} onChange={e => set({ from: e.target.value })} className={`${field} mt-1.5`} /></label>
        <label className={lab}>{P('Your email or phone', 'Tu email o teléfono')}<input value={v.contact} maxLength={80} onChange={e => set({ contact: e.target.value })} className={`${field} mt-1.5`} /></label>
        <label className={lab}>{P('Client’s name', 'Nombre del cliente')}<input value={v.to} maxLength={80} onChange={e => set({ to: e.target.value })} className={`${field} mt-1.5`} /></label>
        <label className={lab}>{P('Invoice number', 'Número de factura')}<input value={v.no} maxLength={30} onChange={e => set({ no: e.target.value })} className={`${field} mt-1.5`} /></label>
        <label className={lab}>{P('Date', 'Fecha')}<input type="date" value={v.date} onChange={e => set({ date: e.target.value })} className={`${field} mt-1.5`} /></label>
        <label className={lab}>{P('Due date', 'Fecha de vencimiento')}<input type="date" value={v.due} onChange={e => set({ due: e.target.value })} className={`${field} mt-1.5`} /></label>
        <div className="grid grid-cols-[1fr_5rem] gap-2">
          <Num label={P('Tax rate', 'Impuesto')} suffix={P('% (0 if none)', '% (0 si no aplica)')} value={v.tax} step={0.5} onChange={n => set({ tax: Math.min(50, n) })} />
          <Pick label={P('Currency', 'Moneda')} value={v.cur} options={CUR} onChange={x => set({ cur: x })} />
        </div>
        <label className={lab}>{P('How to pay', 'Cómo pagar')} <span className="font-normal text-hint-text">({P('link or details', 'enlace o datos')})</span><input value={v.pay} maxLength={160} onChange={e => set({ pay: e.target.value })} className={`${field} mt-1.5`} /></label>
        <div className="sm:col-span-2">
          <span className={lab}>{P('Lines', 'Conceptos')}</span>
          {v.lines.map((l, i) => (
            <div key={i} className="mt-1.5 grid grid-cols-[1fr_4.5rem_6rem_2rem] gap-2">
              <input aria-label={`${P('Line', 'Concepto')} ${i + 1}`} value={l.d} maxLength={80} onChange={e => line(i, { d: e.target.value })} className={field} />
              <input aria-label={`${P('Quantity', 'Cantidad')} ${i + 1}`} type="number" min={0} value={l.q} onChange={e => line(i, { q: Math.max(0, Number(e.target.value) || 0) })} className={field} />
              <input aria-label={`${P('Price', 'Precio')} ${i + 1}`} type="number" min={0} step={0.01} value={l.p} onChange={e => line(i, { p: Math.max(0, Number(e.target.value) || 0) })} className={field} />
              <button type="button" aria-label={`${P('Remove line', 'Quitar concepto')} ${i + 1}`} onClick={() => set({ lines: v.lines.filter((_, j) => j !== i) })} className="cursor-pointer border-none bg-transparent text-hint-text hover:text-ink">×</button>
            </div>
          ))}
          {v.lines.length < 8 && (
            <button type="button" onClick={() => set({ lines: [...v.lines, { d: '', q: 1, p: 0 }] })} className="mt-2 cursor-pointer border-none bg-transparent p-0 text-sm font-medium text-ink underline underline-offset-4">{P('+ Add a line', '+ Añadir un concepto')}</button>
          )}
        </div>
        <label className={`${lab} sm:col-span-2`}>{P('Terms', 'Condiciones')}<input value={v.terms} maxLength={200} onChange={e => set({ terms: e.target.value })} className={`${field} mt-1.5`} /></label>
      </div>
      <div id="invoice-print" className="mt-6 rounded-xl border border-line bg-white p-6 text-[0.875rem] text-[#131e36]">
        <div className="flex flex-wrap justify-between gap-4">
          <div><p className="text-lg font-semibold">{v.from || P('Your name', 'Tu nombre')}</p><p>{v.contact}</p></div>
          <div className="text-right"><p className="text-lg font-semibold">{P('Invoice', 'Factura')} {v.no}</p>{v.date && <p>{P('Date', 'Fecha')}: {v.date}</p>}{v.due && <p>{P('Due', 'Vence')}: {v.due}</p>}</div>
        </div>
        <p className="mt-4"><span className="font-semibold">{P('Bill to:', 'Cliente:')}</span> {v.to || P('Client name', 'Nombre del cliente')}</p>
        <table className="mt-4 w-full border-collapse text-left">
          <thead><tr className="border-b border-[#c8cfdc]"><th className="py-2 font-semibold">{P('Description', 'Concepto')}</th><th className="py-2 text-right font-semibold">{P('Qty', 'Cant.')}</th><th className="py-2 text-right font-semibold">{P('Price', 'Precio')}</th><th className="py-2 text-right font-semibold">Total</th></tr></thead>
          <tbody>{v.lines.map((l, i) => <tr key={i} className="border-b border-[#e3e7ee]"><td className="py-2">{l.d}</td><td className="py-2 text-right tabular-nums">{l.q}</td><td className="py-2 text-right tabular-nums">{money(l.p)}</td><td className="py-2 text-right tabular-nums">{money(l.q * l.p)}</td></tr>)}</tbody>
        </table>
        <div className="mt-3 ml-auto w-60 space-y-1 tabular-nums">
          <p className="flex justify-between"><span>Subtotal</span><span>{money(sub)}</span></p>
          {v.tax > 0 && <p className="flex justify-between"><span>{P('Tax', 'Impuesto')} ({v.tax}%)</span><span>{money(tax)}</span></p>}
          <p className="flex justify-between border-t border-[#c8cfdc] pt-1 text-base font-semibold"><span>{P('Total due', 'Total a pagar')}</span><span>{money(sub + tax)}</span></p>
        </div>
        {v.pay && <p className="mt-4"><span className="font-semibold">{P('How to pay:', 'Cómo pagar:')}</span> {v.pay}</p>}
        {v.terms && <p className="mt-1 text-[#4a5670]">{v.terms}</p>}
      </div>
      <button type="button" onClick={() => { track('tool_copy', { tool: slug }); window.print(); }} className="mt-4 cursor-pointer rounded-full border-none bg-accent px-6 py-3 text-sm font-medium text-ink hover:bg-accent-hover print:hidden">
        {P('Print or save as PDF', 'Imprimir o guardar en PDF')}
      </button>
      <p className="mt-2 text-xs text-hint-text print:hidden">{P('Everything stays in your browser; nothing is uploaded. Tax rules differ by country: check yours.', 'Todo se queda en tu navegador; no se sube nada. Las normas fiscales cambian según el país: consulta las tuyas.')}</p>
    </Box>
  );
}

export default function CoachTool({ kind, slug, lang = 'en' }: { kind: Kind; slug: string; lang?: Lang }) {
  const tool = (() => {
    switch (kind) {
      case 'revenue': return <Revenue slug={slug} />;
      case 'icp': return <Icp slug={slug} />;
      case 'retention': return <Retention slug={slug} />;
      case 'pricing': return <Pricing slug={slug} />;
      case 'invoice': return <Invoice slug={slug} />;
      default: return <EmailGen slug={slug} />;
    }
  })();
  return <LangCtx.Provider value={lang}>{tool}</LangCtx.Provider>;
}
