import { useEffect, useState } from 'react';

import { NETWORKS, shareUrl } from '@/lib/shareLinks';

export function ShareBar({ path, text, heading = "Know someone who'd use this? Share it" }: { path: string; text: string; heading?: string }) {
  const [copied, setCopied] = useState(false);
  // Checked after hydration: the prerendered HTML has no navigator, so it renders without the button.
  const [canNative, setCanNative] = useState(false);
  useEffect(() => setCanNative(typeof navigator.share === 'function'), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(shareUrl(path, 'copy'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the links still work */
    }
  }

  const pill = 'inline-flex items-center rounded-full border border-line bg-card px-3.5 py-1.5 text-sm font-medium text-ink no-underline transition-colors duration-150 hover:border-ink cursor-pointer';
  return (
    <section aria-labelledby="share-heading" className="border-t border-line bg-paper" data-share-bar>
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-4 gap-y-3 px-6 py-6">
        <h2 id="share-heading" className="m-0 text-sm font-bold text-ink">{heading}</h2>
        <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
          {canNative && (
            <li>
              <button type="button" className={pill} onClick={() => navigator.share({ title: text, text, url: shareUrl(path, 'native') }).catch(() => {})} data-share="native">
                Share…
              </button>
            </li>
          )}
          {NETWORKS.map(n => (
            <li key={n.id}>
              <a className={pill} href={n.href(shareUrl(path, n.id), text)} target="_blank" rel="noopener noreferrer" data-share={n.id} aria-label={`Share on ${n.label}`}>
                {n.label}
              </a>
            </li>
          ))}
          <li>
            <button type="button" className={pill} onClick={copy} data-share="copy" aria-live="polite">
              {copied ? 'Link copied' : 'Copy link'}
            </button>
          </li>
        </ul>
      </div>
    </section>
  );
}
