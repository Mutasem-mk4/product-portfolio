import type { CSSProperties } from 'react'
import { TextLink } from '@/components/text-link'
import { TiltCard } from '@/components/tilt-card'
import { featuredCards, projects } from '@/data/site'

const featuredIds = new Set<string>(featuredCards.map((card) => card.id))

export function Work() {
  const featured = featuredCards.map((card) => {
    const project = projects.find((item) => item.id === card.id)
    if (!project) {
      throw new Error(`Missing project ${card.id}`)
    }
    return { ...card, title: project.title, links: project.links }
  })

  const others = projects.filter((project) => !featuredIds.has(project.id))

  return (
    <section id="work" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-6 md:py-24">
        <p className="section-kicker" data-reveal>
          01 · Work
        </p>
        <h2 className="section-title" data-reveal>
          Selected work
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {featured.map((project, index) => (
            <TiltCard
              key={project.id}
              id={project.id}
              className="flex flex-col border border-border bg-card/85 backdrop-blur-sm"
              style={{ '--reveal-delay': `${index * 90}ms` } as CSSProperties}
            >
              <div className="border-b border-border px-5 py-6">
                <p className="font-mono text-xs tracking-wide text-muted-foreground">
                  {project.title}
                </p>
                {project.layout === 'grid' ? (
                  <ul className="mt-4 grid grid-cols-2 gap-2 font-mono text-sm">
                    {project.figure.map((step) => (
                      <li key={step} className="border border-border px-3 py-2">
                        {step}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ol className="mt-4 font-mono text-sm leading-6">
                    {project.figure.map((step, index) => (
                      <li key={step}>
                        {index > 0 ? (
                          <div
                            className="text-muted-foreground"
                            aria-hidden="true"
                          >
                            ↓
                          </div>
                        ) : null}
                        <div>{step}</div>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                {project.date ? (
                  <p className="text-sm text-muted-foreground">
                    {project.date}
                  </p>
                ) : null}
                <h3 className="mt-1 text-xl font-medium tracking-tight">
                  {project.title}
                </h3>
                <p className="mt-3 text-base leading-7 text-muted-foreground">
                  {project.summary}
                </p>
                {project.note ? (
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {project.note}
                  </p>
                ) : null}
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <li
                      key={item}
                      className="border border-border px-2 py-1 text-xs text-muted-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  {project.links.map((link) => (
                    <TextLink key={link.href} href={link.href} external>
                      {link.label}
                    </TextLink>
                  ))}
                </p>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>

      <div className="border-t border-border bg-background/60 backdrop-blur-[2px]">
        <div className="mx-auto max-w-5xl px-5 py-16 sm:px-6 md:py-24">
          <h2 className="text-3xl font-medium tracking-tight" data-reveal>
            Other work
          </h2>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {others.map((project) => (
              <article
                key={project.id}
                id={project.id}
                className="py-8"
                data-reveal
              >
                <h3 className="text-xl font-medium tracking-tight">
                  {project.title}
                </h3>
                <p className="mt-3 max-w-2xl text-base leading-7 text-muted-foreground">
                  {project.description}
                </p>
                <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  {project.links.map((link) => (
                    <TextLink key={link.href} href={link.href} external>
                      {link.label}
                    </TextLink>
                  ))}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
