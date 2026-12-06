import { profiles } from '@/data/site'

const proof = [
  '1st place · Microsoft Hackathon 2026',
  'Packaged in BlackArch',
  'Listed in Awesome Go',
]

export function Hero() {
  return (
    <section className="relative mx-auto flex min-h-[calc(100svh-3.5rem)] max-w-5xl flex-col justify-end px-5 pt-[33svh] pb-14 sm:px-6 md:justify-center md:pt-16 md:pb-24">
      {/* Shown until the 3D scene draws, and if WebGL is unavailable. */}
      <div className="hero-glow" aria-hidden="true" />

      <div className="relative max-w-xl">
        <p className="section-kicker" data-reveal>
          Amman · Graduating 2027
        </p>
        <h1 className="hero-title" data-reveal>
          Mutasem
          <br />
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
          className="mt-6 max-w-lg text-xl leading-snug text-foreground md:text-2xl"
          data-reveal
        >
          Computer Engineering student building AI agents, automation, and Linux
          tooling with eBPF.
        </p>

        <ul className="mt-6 flex flex-wrap gap-2" data-reveal>
          {proof.map((item) => (
            <li key={item} className="proof-chip">
              {item}
            </li>
          ))}
        </ul>

        <div
          className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          data-reveal
        >
          <a
            href="#work"
            className="btn-glow inline-flex min-h-12 items-center justify-center bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors duration-200 hover:bg-[#E8901E]"
          >
            View work
          </a>
          <a
            href={profiles.cv}
            download
            className="inline-flex min-h-12 items-center justify-center border border-border bg-background/40 px-6 text-sm font-medium backdrop-blur-sm transition-colors duration-200 hover:border-[#E0A44A]"
          >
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
