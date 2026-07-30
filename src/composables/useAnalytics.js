const GA_ID = import.meta.env.VITE_GA_ID

let initialized = false

/**
 * Injects the gtag.js script and initializes GA4.
 * No-ops silently if VITE_GA_ID is not set (e.g. local dev).
 */
export function initAnalytics() {
  if (initialized || !GA_ID || typeof window === 'undefined') return
  initialized = true

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(script)

  window.dataLayer = window.dataLayer || []
  function gtag() {
    window.dataLayer.push(arguments)
  }
  window.gtag = gtag
  gtag('js', new Date())
  gtag('config', GA_ID, { send_page_view: false })
}

/**
 * Sends a page_view event to GA4. Call this from the router's afterEach hook.
 */
export function trackPageView(path, title) {
  if (!GA_ID || typeof window === 'undefined' || !window.gtag) return
  window.gtag('event', 'page_view', {
    page_path: path,
    page_title: title,
    page_location: window.location.href
  })
}
