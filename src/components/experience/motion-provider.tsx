'use client'

import 'lenis/dist/lenis.css'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'
import dynamic from 'next/dynamic'
import { useEffect } from 'react'
import { measureAnchors, scrollState, updateFromScroll } from './scroll-state'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

// three.js and friends are the heaviest code on the page: they load in
// their own chunk, only in the browser, after the text is on screen.
const Experience = dynamic(() => import('./experience'), { ssr: false })

/**
 * Smooth scroll (Lenis) driving GSAP's ScrollTrigger and the 3D scene,
 * plus the character reveal on `[data-split]` headings.
 * With reduced motion: native scroll, no split animation, a still scene.
 */
export function MotionProvider() {
  useEffect(() => {
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    scrollState.reducedMotion = reduced

    measureAnchors()
    updateFromScroll(window.scrollY)

    const remeasure = () => {
      measureAnchors()
      ScrollTrigger.refresh()
      updateFromScroll(window.scrollY)
    }
    const resizeObserver = new ResizeObserver(remeasure)
    resizeObserver.observe(document.body)
    document.fonts?.ready.then(remeasure)

    if (reduced) {
      const onScroll = () => updateFromScroll(window.scrollY)
      window.addEventListener('scroll', onScroll, { passive: true })
      return () => {
        window.removeEventListener('scroll', onScroll)
        resizeObserver.disconnect()
      }
    }

    const lenis = new Lenis({
      // Lenis's default glide: smooth, but it never feels like it lags.
      lerp: 0.1,
      anchors: { offset: -56 },
      autoRaf: false,
    })
    lenis.on('scroll', (l: Lenis) => {
      ScrollTrigger.update()
      updateFromScroll(l.scroll)
    })
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      resizeObserver.disconnect()
    }
  }, [])

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const headings = gsap.utils.toArray<HTMLElement>('[data-split]')
    for (const el of headings) {
      SplitText.create(el, {
        type: 'words',
        mask: 'words',
        autoSplit: true,
        onSplit(self) {
          return gsap.from(self.words, {
            yPercent: 100,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
            stagger: 0.06,
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          })
        },
      })
    }
  })

  return <Experience />
}
