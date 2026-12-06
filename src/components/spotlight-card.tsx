'use client'

import { useRef, type CSSProperties, type ReactNode } from 'react'

/**
 * A card that tilts toward the mouse in 3D, with a soft light that
 * follows it. CSS turns the tilt off for reduced motion.
 */
export function SpotlightCard({
  id,
  className = '',
  style,
  parallax,
  children,
}: {
  id?: string
  className?: string
  style?: CSSProperties
  /** Pixels the card drifts against the scroll, on wide screens. */
  parallax?: number
  children: ReactNode
}) {
  const ref = useRef<HTMLElement>(null)

  function onMove(event: React.PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse') return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    el.style.setProperty('--rx', `${(0.5 - y) * 7}deg`)
    el.style.setProperty('--ry', `${(x - 0.5) * 9}deg`)
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    el.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  function onLeave() {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }

  return (
    <article
      ref={ref}
      id={id}
      className={`surface spotlight ${className}`}
      style={style}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      data-reveal
      data-parallax={parallax}
    >
      {children}
    </article>
  )
}
