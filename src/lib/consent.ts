import { trackUmamiEvent } from './umami';
import { isInternal } from './internal';
// Cookie consent for Google Analytics and Google AdSense. GA (which sets
// cookies) only loads after the visitor accepts, through Google's consent
// message (below) or, if that doesn't load, our own banner. Vercel Analytics
// is cookieless and always on.

const GA_ID = 'G-7XMBD8WC8J';
export const CONSENT_STORAGE_KEY = 'calbudge-cookie-consent';

export type Consent = 'granted' | 'denied';

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function readConsent(): Consent | null {
  try {
    const v = localStorage.getItem(CONSENT_STORAGE_KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

export function saveConsent(consent: Consent) {
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, consent);
  } catch {
    // Storage blocked (private mode etc.) — the choice just won't persist.
  }
  if (consent === 'granted') loadGoogleAnalytics();
  else {
    window.gtag?.('consent', 'update', { analytics_storage: 'denied' });
    // Consent mode alone would keep sending cookieless pings for the rest of
    // this page view; this opt-out flag stops gtag.js sending anything.
    (window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = true;
    deleteGoogleAnalyticsCookies();
  }
}

// Withdrawing consent should remove the cookies GA already set, not just
// stop new ones. GA may set them on the host or a parent domain, so expire
// each _ga cookie on every candidate domain.
function deleteGoogleAnalyticsCookies() {
  const names = document.cookie
    .split(';')
    .map(c => c.split('=')[0].trim())
    .filter(n => n === '_ga' || n.startsWith('_ga_'));
  const parts = location.hostname.split('.');
  const domains = [''];
  for (let i = 0; i < parts.length - 1; i++) domains.push(`; domain=.${parts.slice(i).join('.')}`);
  for (const name of names) {
    for (const domain of domains) document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
  }
}

export function loadGoogleAnalytics() {
  if (isInternal()) return; // the owner's own visits aren't counted (lib/internal.ts)
  // Already loaded this session (e.g. re-accepted after declining).
  if (window.gtag) {
    (window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = false;
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
    return;
  }
  window.dataLayer = window.dataLayer || [];
  // gtag.js expects the raw `arguments` object, not a rest-params array.
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  window.gtag('js', new Date());
  // Drop the URL hash: shared plan links carry the user's inputs there
  // (lib/share.ts) and they must not end up in analytics.
  window.gtag('config', GA_ID, {
    page_location: window.location.origin + window.location.pathname + window.location.search,
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

/** Conversion events for GA (calculator_start, results_view, export, ...).
 *  A no-op unless the visitor accepted cookies: gtag only exists then, and
 *  the ga-disable flag stops it after a later decline. Never pass personal
 *  data (names, measurements): only labels and counts. */
export function track(event: string, params: Record<string, string | number> = {}) {
  window.gtag?.('event', event, params);
  trackUmamiEvent(event, params);
}

// ---------- Google's consent message (AdSense "Privacy & messaging") ----------
//
// Google AdSense (lib/ads.ts) shows ads. In the EEA, UK and Switzerland its
// own consent message, set up in AdSense > Privacy & messaging, asks before
// any ad or analytics cookies; it speaks the IAB TCF v2 API (__tcfapi).
// Google Analytics follows the same answer. If Google's message never loads
// (an ad blocker, or it isn't switched on yet), our own banner is used instead.

type TcData = {
  gdprApplies?: boolean;
  eventStatus?: string;
  purpose?: { consents?: Record<string, boolean> };
  vendor?: { consents?: Record<string, boolean> };
};

declare global {
  interface Window {
    __tcfapi?: (command: string, version: number, cb: (data: TcData, ok: boolean) => void) => void;
    googlefc?: { callbackQueue: unknown[]; showRevocationMessage: () => void };
  }
}

const GOOGLE_VENDOR_ID = 755;

/**
 * Waits up to `ms` for Google's consent tool. Once found, Google Analytics
 * loads or stays off with each answer. Resolves true if the tool is there.
 */
export function followGoogleConsent(ms = 6000): Promise<boolean> {
  return new Promise(resolve => {
    const started = Date.now();
    const poll = () => {
      if (window.__tcfapi) {
        window.__tcfapi('addEventListener', 2, (data, ok) => {
          if (!ok || (data.eventStatus !== 'tcloaded' && data.eventStatus !== 'useractioncomplete')) return;
          // Outside the EEA, UK and Switzerland Google shows no message; Analytics runs as before.
          const allowed = !data.gdprApplies || Boolean(data.purpose?.consents?.['1'] && data.vendor?.consents?.[String(GOOGLE_VENDOR_ID)]);
          if (allowed) loadGoogleAnalytics();
          else if (window.gtag) saveConsent('denied');
        });
        resolve(true);
      } else if (Date.now() - started > ms) resolve(false);
      else setTimeout(poll, 250);
    };
    poll();
  });
}

/** "Cookie settings": Google's message when it's there, our banner otherwise. */
export function openConsentSettings(fallback: () => void) {
  if (window.googlefc && window.__tcfapi) {
    window.googlefc.callbackQueue = window.googlefc.callbackQueue || [];
    window.googlefc.callbackQueue.push(window.googlefc.showRevocationMessage);
  } else fallback();
}
