// Share links that need no account, script or API key: each network's own share
// URL opens in a new tab. Instagram and TikTok have no web share link, so phones
// get the system share sheet (navigator.share), which lists every installed app.

type Net = { id: string; label: string; href: (url: string, text: string) => string };

const e = encodeURIComponent;
export const NETWORKS: Net[] = [
  { id: 'whatsapp', label: 'WhatsApp', href: (u, t) => `https://wa.me/?text=${e(`${t} ${u}`)}` },
  { id: 'x', label: 'X', href: (u, t) => `https://x.com/intent/post?text=${e(t)}&url=${e(u)}` },
  { id: 'facebook', label: 'Facebook', href: u => `https://www.facebook.com/sharer/sharer.php?u=${e(u)}` },
  { id: 'linkedin', label: 'LinkedIn', href: u => `https://www.linkedin.com/sharing/share-offsite/?url=${e(u)}` },
  { id: 'threads', label: 'Threads', href: (u, t) => `https://www.threads.net/intent/post?text=${e(`${t} ${u}`)}` },
  { id: 'telegram', label: 'Telegram', href: (u, t) => `https://t.me/share/url?url=${e(u)}&text=${e(t)}` },
  { id: 'reddit', label: 'Reddit', href: (u, t) => `https://www.reddit.com/submit?url=${e(u)}&title=${e(t)}` },
  { id: 'email', label: 'Email', href: (u, t) => `mailto:?subject=${e(t)}&body=${e(`${t}\n\n${u}`)}` },
];

/** The page's clean address, tagged so shared visits show up as "share / <network>" in analytics. */
export function shareUrl(path: string, network: string): string {
  const u = new URL(path, 'https://calbudge.com');
  u.searchParams.set('utm_source', network);
  u.searchParams.set('utm_medium', 'share');
  return u.toString();
}
