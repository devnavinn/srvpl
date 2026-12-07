import { useSyncExternalStore } from 'react'
import { scrollToTarget } from './smooth-scroll'

const normalize = (pathname: string) => pathname.replace(/\/+$/, '') || '/'

/**
 * Loads the code a path needs before the router switches to it, so the current page stays on
 * screen instead of flashing an empty Suspense fallback while the next chunk downloads.
 */
let preloader: (path: string) => Promise<unknown> | void = () => {}

export function setPreloader(fn: (path: string) => Promise<unknown> | void) {
  preloader = fn
}

export function preload(href: string) {
  try {
    return Promise.resolve(preloader(normalize(new URL(href, window.location.href).pathname))).catch(() => {})
  } catch {
    return Promise.resolve()
  }
}

// Warm the next page's chunk as soon as the pointer reaches an internal link.
if (typeof document !== 'undefined') {
  const warm = (e: Event) => {
    const a = (e.target as Element | null)?.closest?.('a[href^="/"]')
    if (a) preload(a.getAttribute('href')!)
  }
  document.addEventListener('pointerover', warm, { passive: true })
  document.addEventListener('focusin', warm)
  document.addEventListener('touchstart', warm, { passive: true })
}

const listeners = new Set<() => void>()
const notify = () => listeners.forEach((cb) => cb())

// Back/forward: load the destination first, then re-render.
if (typeof window !== 'undefined') {
  window.addEventListener('popstate', () => {
    preload(window.location.href).then(notify)
  })
}

const subscribe = (cb: () => void) => {
  listeners.add(cb)
  return () => listeners.delete(cb)
}

export function usePath() {
  return useSyncExternalStore(subscribe, () => normalize(window.location.pathname))
}

let pending = 0

/** Client-side navigation for same-origin paths; leaves hash-only links to the browser. */
export async function navigate(href: string) {
  const url = new URL(href, window.location.href)
  const samePage = url.pathname === window.location.pathname
  const id = ++pending
  if (!samePage) await preload(url.href)
  if (id !== pending) return // a newer click won
  window.history.pushState({}, '', url)
  notify()
  if (url.hash) {
    requestAnimationFrame(() => {
      const el = document.querySelector(url.hash)
      if (el) scrollToTarget(el)
    })
  } else if (!samePage) {
    scrollToTarget(0, { immediate: true })
  }
}

export function onLinkClick(e: React.MouseEvent<HTMLAnchorElement>) {
  const href = e.currentTarget.getAttribute('href')
  if (!href || !href.startsWith('/') || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
  e.preventDefault()
  navigate(href)
}
