import Image from 'next/image'
import { profiles } from '@/data/site'

export function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-5 pt-12 pb-16 sm:px-6 md:pt-20 md:pb-24">
      <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_240px] md:gap-16">
        <div>
          <h1 className="text-[clamp(2.5rem,8vw,4rem)] font-medium leading-[1.05] tracking-[-0.03em]">
            Mutasem Kharma
          </h1>
          <p className="mt-2">
            <span
              lang="ar"
              dir="rtl"
              className="font-ar inline-block text-xl text-muted-foreground"
            >
              معتصم خرما
            </span>
          </p>
          <p className="mt-6 max-w-xl text-xl leading-snug text-foreground md:text-2xl">
            Computer Engineering student building AI agents & automation
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            Amman · Graduating 2027
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#work"
              className="inline-flex min-h-12 items-center justify-center bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors duration-200 hover:bg-[#E8901E]"
            >
              View work
            </a>
            <a
              href={profiles.cv}
              download
              className="inline-flex min-h-12 items-center justify-center border border-border px-5 text-sm font-medium transition-colors duration-200 hover:border-[#E0A44A]"
            >
              Download CV
            </a>
          </div>
        </div>

        <figure className="md:justify-self-end">
          <Image
            src="/moatasem-khorma.jpg"
            alt="Mutasem Kharma smiling, in a black jacket and white shirt, in front of a light stone wall."
            width={602}
            height={536}
            preload
            sizes="(min-width: 768px) 240px, 200px"
            className="h-auto w-[200px] rounded-md md:w-[240px]"
          />
        </figure>
      </div>
    </section>
  )
}
