import { About } from '@/components/about'
import { MotionProvider } from '@/components/experience/motion-provider'
import { Awards } from '@/components/awards'
import { Contact } from '@/components/contact'
import { Hero } from '@/components/hero'
import { Nav } from '@/components/nav'
import { RevealObserver } from '@/components/reveal-observer'
import { Work } from '@/components/work'
import { profiles } from '@/data/site'

export default function Home() {
  return (
    <div
      id="top"
      className="min-h-screen overflow-x-clip bg-background text-foreground"
    >
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-primary focus:px-3 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <MotionProvider />
      <RevealObserver />
      <Nav />
      <main id="content" tabIndex={-1} className="relative z-10 outline-none">
        <Hero />
        <Work />
        <Awards />
        <About />
        <Contact />
      </main>
      <footer className="relative z-10 border-t border-border/70">
        <div className="container-page flex flex-col gap-3 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 Mutasem Kharma
            <span lang="ar" dir="rtl" className="font-ar ml-2">
              معتصم خرما
            </span>
          </p>
          <p>
            Amman ·{' '}
            <a
              href={profiles.github}
              target="_blank"
              rel="noopener noreferrer"
              className="py-1.5 underline decoration-[#E0A44A] underline-offset-4"
            >
              GitHub
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}
