import type { CSSProperties } from 'react'
import { SectionHeader } from '@/components/section-header'
import { SpotlightCard } from '@/components/spotlight-card'
import { TextLink } from '@/components/text-link'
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
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="container-page">
        <SectionHeader
          id="work-title"
          index="01"
          label="Work"
          title="Selected work"
          lead="Four projects in detail, then the rest of what I have built."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {featured.map((project, index) => (
            <SpotlightCard
              key={project.id}
              id={project.id}
              className="flex flex-col p-6 md:p-7"
              style={{ '--reveal-delay': `${index * 80}ms` } as CSSProperties}
              // The right column drifts a little slower than the left.
              parallax={index % 2 === 1 ? 56 : undefined}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-xl font-semibold tracking-tight">
                  {project.title}
                </h3>
                {project.date ? (
                  <p className="shrink-0 font-mono text-xs text-muted-foreground">
                    {project.date}
                  </p>
                ) : null}
              </div>

              <p className="mt-3 text-[0.96875rem] leading-7 text-muted-foreground">
                {project.summary}
              </p>

              <ul
                className="mt-5 flex flex-wrap items-center gap-1.5 font-mono text-xs"
                aria-label={
                  project.layout === 'grid' ? 'What it records' : 'How it flows'
                }
              >
                {project.figure.map((step, i) => (
                  <li key={step} className="flex items-center gap-1.5">
                    <span className="flow-step">{step}</span>
                    {/* The arrow trails its step, so a wrapped line never
                        starts with one. */}
                    {i < project.figure.length - 1 &&
                    project.layout !== 'grid' ? (
                      <span aria-hidden="true" className="text-primary/70">
                        →
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>

              {project.note ? (
                <p className="mt-4 text-sm leading-6 text-muted-foreground/80">
                  {project.note}
                </p>
              ) : null}

              <div className="mt-auto pt-6">
                <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-border/70 pt-5">
                  <ul className="flex flex-wrap gap-1.5" aria-label="Stack">
                    {project.stack.map((item) => (
                      <li key={item} className="chip">
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                    {project.links.map((link) => (
                      <TextLink key={link.href} href={link.href} external>
                        {link.label}
                      </TextLink>
                    ))}
                  </p>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>

        <div className="mt-24">
          <h3 className="subsection-title" data-reveal>
            More projects
          </h3>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((project, index) => (
              <article
                key={project.id}
                id={project.id}
                className="surface flex flex-col p-6"
                style={
                  { '--reveal-delay': `${(index % 3) * 70}ms` } as CSSProperties
                }
                data-reveal
              >
                <h4 className="text-lg font-semibold tracking-tight">
                  {project.title}
                </h4>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {project.description}
                </p>
                <p className="mt-auto flex flex-wrap gap-x-4 gap-y-2 pt-5 text-sm">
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
