// Internal traffic filter: keeps the site owner's own visits out of analytics
// and away from ads. Open any page once with ?internal=on in your own browsers
// (phone and laptop) and nothing is counted there again; ?internal=off undoes it.
// Stored in localStorage on that browser only, so it needs no server or account.

export const INTERNAL_KEY = 'cb_internal'

export function isInternal(): boolean {
  if (typeof window === 'undefined') return false
  try {
    const flag = new URLSearchParams(window.location.search).get('internal')
    if (flag === 'on') localStorage.setItem(INTERNAL_KEY, '1')
    if (flag === 'off') localStorage.removeItem(INTERNAL_KEY)
    return localStorage.getItem(INTERNAL_KEY) === '1'
  } catch {
    return false // storage blocked: treat as a normal visit
  }
}
