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

    let pending = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal]'),
    )
    const show = (el: Element) => {
      el.classList.add('is-visible')
      observer.unobserve(el)
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) show(entry.target)
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )

    // A fast scroll or an anchor jump can carry an element past the screen
    // without it ever crossing into view: show anything already above.
    let frame = 0
    const sweep = () => {
      frame = 0
      pending = pending.filter((el) => {
        if (el.getBoundingClientRect().top > window.innerHeight) return true
        show(el)
        return false
      })
      if (pending.length === 0) window.removeEventListener('scroll', onScroll)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(sweep)
    }

    root.classList.add('reveal-ready')
    for (const target of pending) observer.observe(target)
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
      root.classList.remove('reveal-ready')
    }
  }, [])

  return null
}
