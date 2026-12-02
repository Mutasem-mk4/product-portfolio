import Image from 'next/image'
import { profiles } from '@/data/site'

export function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-6 pt-16 pb-20 md:pt-24 md:pb-28">
      <div className="grid items-start gap-12 md:grid-cols-[minmax(0,1fr)_280px] md:gap-16">
        <div className="max-w-xl">
          <h1 className="text-[clamp(2.6rem,7vw,4.25rem)] font-medium leading-[1.08] tracking-[-0.025em]">
            Mutasem Kharma
          </h1>
          <p className="mt-3">
            <span
              lang="ar"
              dir="rtl"
              className="font-ar inline-block text-2xl text-muted-foreground"
            >
              معتصم خرما
            </span>
          </p>
          <p className="mt-8 text-xl leading-relaxed">
            Computer engineering student in Amman. I build software, take
            freelance work, and teach students how to use AI for studying.
          </p>
          <p className="mt-5 text-[1.0625rem] leading-7 text-muted-foreground">
            Fourth year at Al-Balqa Applied University, graduating in 2027.
            The code is on GitHub. Client work is on Mostaql and Khamsat. The
            lessons are mutasem.tech.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href="#work"
              className="inline-flex min-h-11 items-center bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-[#E8901E]"
            >
              See the work
            </a>
            <a
              href={`mailto:${profiles.email}`}
              className="text-sm underline decoration-[#E0A44A] decoration-1 underline-offset-4 hover:decoration-2"
            >
              {profiles.email}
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
            sizes="(min-width: 768px) 280px, 70vw"
            className="h-auto w-[min(100%,280px)] rounded-md"
          />
        </figure>
      </div>
    </section>
  )
}
