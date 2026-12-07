import { profiles } from '@/data/site'

const proof = [
  '1st place · Microsoft Hackathon 2026',
  'Packaged in BlackArch',
  'Listed in Awesome Go',
]

export function Hero() {
  return (
    <section className="container-page relative flex min-h-[calc(100svh-3.5rem)] flex-col justify-end pt-[17svh] pb-10 md:justify-center md:pt-16 md:pb-24">
      <div className="relative max-w-xl" data-hero-content>
        <p className="status-pill" data-reveal>
          <span aria-hidden="true" className="status-dot" />
          Open to internships
        </p>
        <p className="hero-kicker" data-reveal>
          Amman · Graduating 2027
        </p>
        <h1 className="hero-title" data-split>
          {/* The space keeps "Mutasem Kharma" two words for screen readers. */}
          Mutasem <br />
          Kharma
        </h1>
        <p className="mt-3" data-reveal>
          <span
            lang="ar"
            dir="rtl"
            className="font-ar inline-block text-xl text-muted-foreground"
          >
            معتصم خرما
          </span>
        </p>
        <p
          className="mt-6 max-w-lg text-xl leading-relaxed text-foreground/90 md:text-[1.375rem]"
          data-reveal
        >
          Computer Engineering student building AI agents, automation pipelines,
          and Linux systems tooling, with a focus on security.
        </p>

        <ul className="mt-7 flex flex-wrap gap-2" data-reveal>
          {proof.map((item) => (
            <li key={item} className="chip chip-warm">
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-9 flex flex-wrap items-center gap-3" data-reveal>
          <a href="#work" className="btn btn-primary">
            View work
          </a>
          <a href={profiles.cv} download className="btn btn-ghost">
            Download CV
          </a>
        </div>
      </div>

      <a href="#work" className="scroll-cue" aria-label="Scroll to work">
        <span />
      </a>
    </section>
  )
}
