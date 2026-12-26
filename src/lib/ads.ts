// AdSense (auto ads). Its script is heavy (several hundred KB of JavaScript and
// many follow-up requests), so it isn't in the page head: it loads on the
// visitor's first scroll, tap or key press, or after 10 seconds, whichever
// comes first. The calculator is interactive straight away; auto ads only
// show to people who stay. The verification meta tag stays in index.html.

import { isInternal } from './internal'

const AD_SRC = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2529625061602267'
const EVENTS = ['scroll', 'pointerdown', 'keydown', 'touchstart'] as const
const FALLBACK_MS = 10_000

let started = false

function loadAds() {
  if (started) return
  started = true
  EVENTS.forEach(e => window.removeEventListener(e, loadAds))
  const s = document.createElement('script')
  s.src = AD_SRC
  s.async = true
  s.crossOrigin = 'anonymous'
  document.head.appendChild(s)
}

export function loadAdsWhenIdle() {
  // No ads in the owner's own browsers (lib/internal.ts): views and clicks there would be invalid traffic.
  if (typeof window === 'undefined' || started || isInternal()) return
  EVENTS.forEach(e => window.addEventListener(e, loadAds, { once: true, passive: true }))
  window.setTimeout(loadAds, FALLBACK_MS)
}
