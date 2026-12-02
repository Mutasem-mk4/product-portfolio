import { CopyEmail } from '@/components/copy-email'
import { TextLink } from '@/components/text-link'
import { profiles } from '@/data/site'

const workLinks = [
  { label: 'Mostaql', href: profiles.mostaql },
  { label: 'Khamsat', href: profiles.khamsat },
  { label: 'LinkedIn', href: profiles.linkedin },
  { label: 'GitHub', href: profiles.github },
]

const teachingLinks = [
  { label: 'Instagram', href: profiles.instagram },
  { label: 'YouTube', href: profiles.youtube },
  { label: 'TikTok', href: profiles.tiktok },
  { label: 'X', href: profiles.x },
]

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
        <h2 className="text-3xl font-medium tracking-tight">Contact</h2>
        <p className="mt-5 max-w-2xl text-[1.0625rem] leading-7 text-muted-foreground">
          Email is the best way to reach me for work. The teaching accounts
          are under mutasem.tech.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a
            href={`mailto:${profiles.email}`}
            className="inline-flex min-h-11 items-center bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-[#E8901E]"
          >
            {profiles.email}
          </a>
          <CopyEmail email={profiles.email} />
        </div>

        <div className="mt-14 grid gap-12 md:grid-cols-2">
          <div>
            <h3 className="text-base font-medium">Work</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {workLinks.map((link) => (
                <li key={link.href}>
                  <TextLink href={link.href} external>
                    {link.label}
                  </TextLink>
                </li>
              ))}
              <li>
                <TextLink href={profiles.cv} download>
                  CV
                </TextLink>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-base font-medium">mutasem.tech</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {teachingLinks.map((link) => (
                <li key={link.href}>
                  <TextLink href={link.href} external>
                    {link.label}
                  </TextLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
