import type Lenis from 'lenis'

let lenis: Lenis | null = null

export function setLenis(instance: Lenis | null) {
  lenis = instance
}

export function getLenis() {
  return lenis
}

/** Smooth-scroll to a CSS selector using Lenis when available. */
export function scrollToTarget(selector: string) {
  const el = document.querySelector(selector) as HTMLElement | null
  if (!el) return
  if (lenis) {
    lenis.scrollTo(el, { offset: -72, duration: 1.25 })
  } else {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
