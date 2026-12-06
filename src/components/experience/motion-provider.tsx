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
      // A slightly heavy glide: the page coasts after each wheel turn.
      lerp: 0.085,
      wheelMultiplier: 0.9,
      anchors: { offset: -56 },
      autoRaf: false,
    })
    lenis.on('scroll', (l: Lenis) => {
      ScrollTrigger.update()
      updateFromScroll(l.scroll, l.velocity)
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

    // Everything below is tied to the scroll position, so it moves only as
    // fast as the reader scrolls and runs backwards on the way up.
    const scrub = (trigger: Element, start: string, end: string) => ({
      trigger,
      start,
      end,
      scrub: true,
    })

    // The hero text lifts and dims as the globe bursts.
    const hero = document.querySelector('[data-hero-content]')
    if (hero) {
      gsap.to(hero, {
        y: -70,
        opacity: 0.15,
        ease: 'none',
        // Starts at the very top, so the first screen is never dimmed.
        scrollTrigger: scrub(
          hero.closest('section') ?? hero,
          'top top',
          'bottom top',
        ),
      })
    }

    // Each section's hairline draws itself as its header comes up.
    for (const rule of gsap.utils.toArray<HTMLElement>(
      '.section-kicker-rule',
    )) {
      gsap.fromTo(
        rule,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: scrub(rule, 'top 95%', 'top 55%'),
        },
      )
    }

    // Photos drift inside their frames.
    for (const img of gsap.utils.toArray<HTMLElement>('[data-parallax-img]')) {
      gsap.fromTo(
        img,
        { yPercent: -5, scale: 1.12 },
        {
          yPercent: 5,
          scale: 1.12,
          ease: 'none',
          scrollTrigger: scrub(img, 'top bottom', 'bottom top'),
        },
      )
    }

    // On wide screens, the right column of work cards moves a little
    // slower than the left. It uses the `translate` property, so it never
    // fights the reveal's `transform`.
    gsap.matchMedia().add('(min-width: 768px)', () => {
      for (const card of gsap.utils.toArray<HTMLElement>('[data-parallax]')) {
        const px = Number(card.dataset.parallax) || 0
        gsap.fromTo(
          card,
          { '--py': `${px}px` },
          {
            '--py': `${-px}px`,
            ease: 'none',
            scrollTrigger: scrub(card, 'top bottom', 'bottom top'),
          },
        )
      }
    })

    const headings = gsap.utils.toArray<HTMLElement>('[data-split]')
    for (const el of headings) {
      SplitText.create(el, {
        type: 'words,chars',
        mask: 'words',
        autoSplit: true,
        onSplit(self) {
          return gsap.from(self.chars, {
            yPercent: 115,
            rotate: 6,
            opacity: 0,
            duration: 1.1,
            ease: 'expo.out',
            stagger: 0.022,
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          })
        },
      })
    }
  })

  return <Experience />
}
