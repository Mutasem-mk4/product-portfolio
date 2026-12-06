'use client'

import { useEffect, useState } from 'react'

const links = [
  { label: 'Work', id: 'work' },
  { label: 'Awards', id: 'awards' },
  { label: 'About', id: 'about' },
  { label: 'Contact', id: 'contact' },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    if (!open) return
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Mark the section the reader is in.
  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => el !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    for (const section of sections) observer.observe(section)
    const onTop = () => {
      if (window.scrollY < window.innerHeight * 0.4) setActive('')
    }
    window.addEventListener('scroll', onTop, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onTop)
    }
  }, [])

  return (
    <header className="site-nav sticky top-0 z-40">
      <div className="container-page flex h-14 items-center justify-between gap-4">
        <a href="#top" className="text-sm font-semibold tracking-tight">
          Mutasem Kharma
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="nav-link"
              aria-current={active === link.id ? 'true' : undefined}
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://github.com/Mutasem-mk4"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link"
          >
            GitHub
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </nav>

        <button
          type="button"
          className="min-h-11 px-2 text-sm text-foreground md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      <div className="scroll-progress" aria-hidden="true" />

      {open ? (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-border px-6 py-2 md:hidden"
        >
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="block py-3 text-base"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://github.com/Mutasem-mk4"
            target="_blank"
            rel="noopener noreferrer"
            className="block py-3 text-base"
            onClick={() => setOpen(false)}
          >
            GitHub
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </nav>
      ) : null}
    </header>
  )
}
