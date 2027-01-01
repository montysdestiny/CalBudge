import { isInternal } from './internal'
// Umami (cookieless) counts every page view, whatever the visitor chose on
// the cookie banner: it sets no cookies and doesn't identify anyone. Each
// view sends just the page path, plus the utm_ parameters when the visitor
// came from a tagged link (so Umami can show which links bring visits).
// Nothing else from the address is sent: shared plan links carry the user's
// inputs after the # and in other parameters. Do Not Track is respected.

// The Website ID from Umami Cloud (Settings → Websites → Edit). Not a secret:
// it sits in every page's script tag. Empty = Umami never loads.
const UMAMI_WEBSITE_ID = '9b3bd8ea-d80b-454f-93d9-405e224dc6fb'
const UMAMI_SCRIPT = 'https://cloud.umami.is/script.js'

type UmamiPayload = { url?: string; [key: string]: unknown }

declare global {
  interface Window {
    umami?: { track: (props?: (p: UmamiPayload) => UmamiPayload) => void }
  }
}

export function utmQuery(search: string): string {
  const params = new URLSearchParams(search)
  const kept = new URLSearchParams()
  params.forEach((value, key) => {
    if (key.toLowerCase().startsWith('utm_')) kept.append(key, value)
  })
  const query = kept.toString()
  return query ? `?${query}` : ''
}

/** Product events (tool_use, template_download, pro_signup...) also go to Umami, which needs no cookie
 *  consent, so the weekly SEO audit (marketing/seo-audit) counts every visitor, not only those who
 *  accepted Google Analytics. `page` is added so events can be counted per page. */
export function trackUmamiEvent(name: string, data: Record<string, string | number> = {}) {
  if (typeof window === 'undefined' || !window.umami) return
  const url = trackedUrl(window.location.pathname, window.location.search)
  window.umami.track(props => ({ ...props, url, name, data: { ...data, page: window.location.pathname } }))
}

/** The address Umami records: the path, and only the utm_ parameters. */
export function trackedUrl(pathname: string, search: string): string {
  return pathname + utmQuery(search)
}

export function trackVisit() {
  if (!UMAMI_WEBSITE_ID || typeof document === 'undefined' || isInternal()) return
  const url = trackedUrl(window.location.pathname, window.location.search)
  const script = document.createElement('script')
  script.src = UMAMI_SCRIPT
  script.defer = true
  script.dataset.websiteId = UMAMI_WEBSITE_ID
  script.dataset.autoTrack = 'false'
  script.dataset.doNotTrack = 'true'
  script.onload = () => {
    window.umami?.track(props => ({ ...props, url }))
    trackEngagement(url)
  }
  document.head.appendChild(script)
}

/**
 * Real visitors: an "engaged" event once per page view, when someone spends
 * 10 seconds on the page while it's in view, scrolls a third of the way down,
 * or uses the page (types, clicks a control). Email link scanners and most
 * bots open a page and leave, so they never send it. In Umami, compare the
 * "engaged" event's visitors with all visitors.
 */
export function trackEngagement(url: string) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return
  let sent = false
  let visibleMs = 0
  let since = document.visibilityState === 'visible' ? Date.now() : 0
  const send = (how: string) => {
    if (sent || !window.umami) return
    sent = true
    window.umami.track(props => ({ ...props, url, name: 'engaged', data: { how } }))
    cleanup()
  }
  const tick = window.setInterval(() => {
    if (since) { visibleMs += Date.now() - since; since = Date.now() }
    if (visibleMs >= 10_000) send('time')
  }, 1000)
  const onVisibility = () => {
    if (document.visibilityState === 'visible') since = Date.now()
    else if (since) { visibleMs += Date.now() - since; since = 0 }
  }
  const onScroll = () => {
    const doc = document.documentElement
    const room = doc.scrollHeight - window.innerHeight
    if (room > 200 && window.scrollY / room >= 0.33) send('scroll')
  }
  const onUse = (e: Event) => {
    const el = e.target as HTMLElement | null
    if (e.type === 'input' || el?.closest?.('button, a, select, input, textarea, [role="button"]')) send('use')
  }
  function cleanup() {
    window.clearInterval(tick)
    document.removeEventListener('visibilitychange', onVisibility)
    window.removeEventListener('scroll', onScroll)
    document.removeEventListener('click', onUse, true)
    document.removeEventListener('input', onUse, true)
  }
  document.addEventListener('visibilitychange', onVisibility)
  window.addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('click', onUse, true)
  document.addEventListener('input', onUse, true)
}
