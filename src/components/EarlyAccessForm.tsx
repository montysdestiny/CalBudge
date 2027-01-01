import { useId, useState } from 'react';
import { Button, ErrorText } from '@/components/Blocks';
import { track } from '@/lib/consent';
import { CONSENT_TEXT, FOUND_OPTIONS, type FoundVia, type SavedNumbers, type SignupSource, signUp, validEmail } from '@/lib/earlyAccess';
import { cn } from '@/lib/utils';
import { FORM, type Lang } from '@/lib/i18n';

// The CalBudge Pro early-access form. Also used on the results screen ("email me my
// numbers"), where it carries the person's targets so the first email can include them.

export default function EarlyAccessForm({
  source,
  numbers,
  cta = 'Get early access',
  onInk = false,
  className,
  label,
  interest,
  note,
  compact = false,
  minimal = false,
  resultLink,
  doneText,
  onDone,
  stacked = false,
  lang = 'en',
}: {
  source: SignupSource;
  numbers?: SavedNumbers;
  cta?: string;
  onInk?: boolean;
  className?: string;
  /** Accessible name, so two forms on one page are told apart. */
  label?: string;
  /** Plan and add-ons picked on a sales page; sent with the sign-up. */
  interest?: string;
  /** A line under the button (sales pages). */
  note?: string;
  /** Email and consent only (top of ad pages, where every field costs sign-ups). */
  compact?: boolean;
  /** Sales pages: no found-via question and no tick box; the consent is the line under the button. */
  minimal?: boolean;
  /** A free tool's result link, emailed to the person (lib/earlyAccess.ts). */
  resultLink?: string;
  /** Replaces "You're on the list." once sent. */
  doneText?: string;
  /** Runs after a successful sign-up (template downloads start here). */
  onDone?: () => void;
  /** Narrow columns: email above the button at every width. */
  stacked?: boolean;
  /** Translated coach pages: Spanish wording (the emails themselves stay English, and the consent says so). */
  lang?: Lang;
}) {
  const id = useId();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [agree, setAgree] = useState(false);
  const [trap, setTrap] = useState('');
  const [found, setFound] = useState<FoundVia | ''>('');
  const [state, setState] = useState<'idle' | 'busy' | 'done'>('idle');
  const [error, setError] = useState('');
  const f = FORM[lang];
  const es = lang === 'es';

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (trap) return setState('done'); // bots fill the hidden field
    if (!validEmail(email)) return setError(f.badEmail);
    if (!agree && !minimal) return setError(f.tick);
    setState('busy');
    const res = await signUp({ email, firstName: name || undefined, source, numbers, page: window.location.pathname, foundVia: found || undefined, interest, resultLink });
    if (res.ok) {
      setState('done');
      track('pro_signup', found ? { source, found_via: found } : { source });
      onDone?.();
    } else {
      setState('idle');
      setError(es ? 'No se ha podido enviar. Inténtalo de nuevo en un momento.' : res.error);
    }
  }

  const text = onInk ? 'text-onink-text' : 'text-muted-text';
  if (state === 'done') {
    return (
      <div className={cn('rounded-2xl p-5', onInk ? 'bg-ink-raised text-paper' : 'bg-card shadow-ring', className)} role="status">
        <p className="font-medium">{doneText ?? (numbers ? 'Sent. Check your inbox for your numbers.' : f.onList)}</p>
        <p className={cn('mt-1 text-sm', text)}>
          {es
            ? 'Te llegará un email de CalBudge (en inglés) en unos minutos; mira en Promociones o Spam si no aparece. Confirma tu dirección si te lo pide.'
            : "Look for an email from CalBudge in the next few minutes (check Promotions or Spam if it isn't there). Confirm your address if it asks you to."}
        </p>
      </div>
    );
  }

  const input = cn(
    'w-full rounded-full border px-4 py-3 text-[0.9375rem] outline-none focus-visible:border-accent',
    onInk ? 'border-line-onink bg-ink-deep text-paper placeholder:text-onink-text' : 'border-line bg-card text-ink placeholder:text-hint-text',
  );
  return (
    <form onSubmit={submit} noValidate aria-label={label ?? (numbers ? 'Email me my numbers' : 'CalBudge Pro early access')} className={cn('w-full', className)}>
      <div className={cn('flex flex-col gap-3', !stacked && 'sm:flex-row')}>
        {!compact && (
          <>
            <label htmlFor={`${id}-name`} className="sr-only">First name (optional)</label>
            <input id={`${id}-name`} name="first_name" className={cn(input, 'sm:max-w-[11rem]')} placeholder={f.name} autoComplete="given-name" value={name} onChange={e => setName(e.target.value)} />
          </>
        )}
        <label htmlFor={`${id}-email`} className="sr-only">Email address</label>
        <input id={`${id}-email`} name="email" aria-describedby={`${id}-consent`} aria-invalid={error ? true : undefined} className={input} type="email" required placeholder={f.email} autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} />
        <Button type="submit" variant="gold" disabled={state === 'busy'} className="shrink-0">
          {state === 'busy' ? f.sending : cta}
        </Button>
      </div>
      {note && <p className={cn('mt-3 text-sm', text)}>{note}</p>}
      {!compact && !minimal && !es && <label htmlFor={`${id}-found`} className={cn('mt-3 flex flex-wrap items-center gap-2 text-sm', text)}>
        How did you find us? <span className="sr-only">(optional)</span>
        <select
          id={`${id}-found`}
          name="found_via"
          value={found}
          onChange={e => setFound(e.target.value as FoundVia | '')}
          className={cn('rounded-full border px-3 py-1.5 text-sm outline-none focus-visible:border-accent', onInk ? 'border-line-onink bg-ink-deep text-paper' : 'border-line bg-card text-ink')}
        >
          <option value="">Optional</option>
          {FOUND_OPTIONS.map(o => <option key={o.id} value={o.id}>{o.label}</option>)}
        </select>
      </label>}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label>Leave this empty<input tabIndex={-1} autoComplete="off" value={trap} onChange={e => setTrap(e.target.value)} /></label>
      </div>
      {minimal ? (
        <p id={`${id}-consent`} className={cn('mt-3 text-sm', text)}>
          By signing up you agree to get CalBudge Pro emails (about one every 3 days until launch). Unsubscribe any time. <a href="/privacy#the-email-list" className="underline">How we use your email</a>.
        </p>
      ) : (
      <label className={cn('mt-3 flex cursor-pointer items-start gap-2.5 text-sm', text)}>
        <input type="checkbox" name="consent" aria-required="true" className="mt-0.5 size-4 shrink-0 accent-[var(--color-accent)]" checked={agree} onChange={e => setAgree(e.target.checked)} />
        <span id={`${id}-consent`}>
          {numbers ? 'Email me my numbers. ' : ''}
          {es ? f.consent : CONSENT_TEXT} <a href="/privacy#the-email-list" className="underline">{f.how}</a>.
        </span>
      </label>
      )}
      <ErrorText>{error}</ErrorText>
    </form>
  );
}
