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

/** The address Umami records: the path, and only the utm_ parameters. */
export function trackedUrl(pathname: string, search: string): string {
  return pathname + utmQuery(search)
}

export function trackVisit() {
  if (!UMAMI_WEBSITE_ID || typeof document === 'undefined') return
  const url = trackedUrl(window.location.pathname, window.location.search)
  const script = document.createElement('script')
  script.src = UMAMI_SCRIPT
  script.defer = true
  script.dataset.websiteId = UMAMI_WEBSITE_ID
  script.dataset.autoTrack = 'false'
  script.dataset.doNotTrack = 'true'
  script.onload = () => window.umami?.track(props => ({ ...props, url }))
  document.head.appendChild(script)
}
