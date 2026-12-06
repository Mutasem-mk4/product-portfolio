import type { CSSProperties } from 'react'
import { SectionHeader } from '@/components/section-header'
import { TextLink } from '@/components/text-link'

const awesomeGo = 'https://github.com/avelino/awesome-go#security'
const blackarch = 'https://github.com/BlackArch/blackarch/blob/master/packages'

const items: {
  badge: string
  when: string
  title: string
  detail: string
  links?: { label: string; href: string }[]
}[] = [
  {
    badge: '1st place',
    when: 'August 2026',
    title: 'Microsoft Hackathon',
    detail: 'Built and pitched an end-to-end technical system.',
  },
  {
    badge: '3rd place',
    when: 'May 2026',
    title: 'GDG On Campus Challenge',
    detail: 'Built an autonomous multi-agent platform.',
  },
  {
    badge: 'Packaged',
    when: 'BlackArch Linux',
    title: 'BlackArch',
    detail: 'procscope and gspy are packaged in BlackArch.',
    links: [
      { label: 'procscope', href: `${blackarch}/procscope/PKGBUILD` },
      { label: 'gspy', href: `${blackarch}/gspy/PKGBUILD` },
    ],
  },
  {
    badge: 'Listed',
    when: 'Security section',
    title: 'Awesome Go',
    detail: 'procscope and gspy are listed in Awesome Go.',
    links: [{ label: 'See the list', href: awesomeGo }],
  },
]

export function Awards() {
  return (
    <section id="awards" className="section" aria-labelledby="awards-title">
      <div className="container-page">
        <SectionHeader
          id="awards-title"
          index="02"
          label="Recognition"
          title="Awards and recognition"
          lead="Hackathon placements, and where my open-source tools are listed."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => (
            <article
              key={item.title}
              className="surface flex flex-col p-6"
              style={{ '--reveal-delay': `${index * 70}ms` } as CSSProperties}
              data-reveal
            >
              <p className="badge self-start">{item.badge}</p>
              <h3 className="mt-5 text-lg font-semibold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-muted-foreground">
                {item.when}
              </p>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {item.detail}
              </p>
              {item.links ? (
                <p className="mt-auto flex flex-wrap gap-x-4 gap-y-2 pt-5 text-sm">
                  {item.links.map((link) => (
                    <TextLink key={link.href} href={link.href} external>
                      {link.label}
                    </TextLink>
                  ))}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
