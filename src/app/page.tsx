import { About } from '@/components/about'
import { Awards } from '@/components/awards'
import { Contact } from '@/components/contact'
import { Hero } from '@/components/hero'
import { Nav } from '@/components/nav'
import { Photos } from '@/components/photos'
import { Work } from '@/components/work'
import { profiles } from '@/data/site'

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-primary focus:px-3 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Nav />
      <main id="content">
        <Hero />
        <Work />
        <Awards />
        <About />
        <Photos />
        <Contact />
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © 2026 Mutasem Kharma
            <span lang="ar" dir="rtl" className="font-ar ms-2">
              معتصم خرما
            </span>
          </p>
          <p>
            Amman ·{' '}
            <a
              href={profiles.github}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#E0A44A] underline-offset-4"
            >
              GitHub
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}
