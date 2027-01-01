// Renders copy from pages.ts, turning [label](/path) into a link. Internal
// links between the calculator pages help visitors and help Google find and
// weigh those pages. Site-relative paths and https links are linked; https
// links open normally with rel="noopener" (and "me" for our own profiles).

const LINK = /\[([^\]]+)\]\(((?:\/|https:\/\/)[^)\s]*)\)/g;
const BOLD = /\*\*([^*]+)\*\*/g;

/** **bold** inside plain text (coach pages use it for the standout words). */
function bold(text: string, key: number, onInk: boolean, mark: boolean) {
  const out = [];
  let last = 0;
  for (const m of text.matchAll(BOLD)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(<strong key={`${key}-${m.index}`} className={`${onInk ? 'font-semibold text-paper' : 'font-semibold text-ink'}${mark ? ' coach-mark' : ''}`}>{m[1]}</strong>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** `mark`: coach pages draw the gold marker (as on the sales pages) under **bold** phrases as they scroll in. */
export default function RichText({ text, onInk = false, mark = false }: { text: string; onInk?: boolean; mark?: boolean }) {
  const linkClass = onInk
    ? 'font-medium text-paper underline decoration-line-onink underline-offset-4 hover:decoration-paper'
    : 'font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink';
  const parts = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    if (m.index > last) parts.push(...bold(text.slice(last, m.index), last, onInk, mark));
    parts.push(
      <a key={m.index} href={m[2]} className={linkClass} rel={m[2].startsWith('https://') ? 'me noopener' : undefined}>
        {m[1]}
      </a>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(...bold(text.slice(last), last, onInk, mark));
  return <>{parts}</>;
}
