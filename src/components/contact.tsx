import { CopyEmail } from '@/components/copy-email'
import { TextLink } from '@/components/text-link'
import { profiles } from '@/data/site'

const links = [
  { label: 'LinkedIn', href: profiles.linkedin },
  { label: 'GitHub', href: profiles.github },
  { label: 'X', href: profiles.x },
  { label: 'YouTube', href: profiles.youtube },
]

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto max-w-5xl px-5 py-24 sm:px-6 md:py-40">
        <p className="section-kicker" data-reveal>
          04 · Contact
        </p>
        <h2 className="hero-title max-w-3xl" data-reveal>
          Let&rsquo;s build something.
        </h2>
        <p
          className="mt-6 max-w-2xl text-[1.0625rem] leading-7 text-muted-foreground"
          data-reveal
        >
          Email is the best way to reach me.
        </p>

        <div
          className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4"
          data-reveal
        >
          <a
            href={`mailto:${profiles.email}`}
            className="btn-glow inline-flex min-h-12 items-center bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-[#E8901E]"
          >
            {profiles.email}
          </a>
          <CopyEmail email={profiles.email} />
        </div>

        <ul
          className="mt-14 flex flex-wrap gap-x-8 gap-y-3 text-sm"
          data-reveal
        >
          {links.map((link) => (
            <li key={link.href}>
              <TextLink href={link.href} external>
                {link.label}
              </TextLink>
            </li>
          ))}
          <li>
            <TextLink href={profiles.cv} download>
              Resume
            </TextLink>
          </li>
        </ul>
      </div>
    </section>
  )
}
