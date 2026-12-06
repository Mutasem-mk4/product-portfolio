'use client'

import { useRef, type CSSProperties, type ReactNode } from 'react'

/**
 * A card that tilts toward the pointer in 3D, with a light that follows it.
 * Only on devices with a fine pointer; CSS turns it off for reduced motion.
 */
export function TiltCard({
  id,
  className = '',
  style,
  children,
}: {
  id?: string
  className?: string
  style?: CSSProperties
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
    el.style.setProperty('--mx', `${x * 100}%`)
    el.style.setProperty('--my', `${y * 100}%`)
    el.dataset.hover = 'true'
  }

  function onLeave() {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
    delete el.dataset.hover
  }

  return (
    <article
      ref={ref}
      id={id}
      className={`tilt-card ${className}`}
      style={style}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      data-reveal
    >
      {children}
    </article>
  )
}
