'use client'

import { useRef, type CSSProperties, type ReactNode } from 'react'

/**
 * A card with a soft light that follows the mouse. No tilt: the card
 * itself stays still, so the text is easy to read.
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
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    el.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <article
      ref={ref}
      id={id}
      className={`surface spotlight ${className}`}
      style={style}
      onPointerMove={onMove}
      data-reveal
      data-parallax={parallax}
    >
      {children}
    </article>
  )
}
