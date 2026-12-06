'use client'

import { useEffect } from 'react'

/**
 * Fades `[data-reveal]` elements in as they scroll into view.
 * Content is only hidden once this runs, so the page reads fine without JS.
 */
export function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal]'),
    )
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )

    root.classList.add('reveal-ready')
    for (const target of targets) observer.observe(target)

    return () => {
      observer.disconnect()
      root.classList.remove('reveal-ready')
    }
  }, [])

  return null
}
