// Umami (cookieless) counts visits that arrive from a tagged link, so email
// and campaign clicks are counted even when the cookie banner is declined.
// It loads only when the address carries utm_ parameters, sends one page
// view with just the page path and those parameters, and nothing else.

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

export function trackUtmVisit() {
  if (!UMAMI_WEBSITE_ID || typeof document === 'undefined') return
  const query = utmQuery(window.location.search)
  if (!query) return
  const url = window.location.pathname + query
  const script = document.createElement('script')
  script.src = UMAMI_SCRIPT
  script.defer = true
  script.dataset.websiteId = UMAMI_WEBSITE_ID
  script.dataset.autoTrack = 'false'
  script.dataset.doNotTrack = 'true'
  script.onload = () => window.umami?.track(props => ({ ...props, url }))
  document.head.appendChild(script)
}
