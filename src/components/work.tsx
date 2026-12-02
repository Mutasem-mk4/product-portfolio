import { TextLink } from '@/components/text-link'
import { projects } from '@/data/site'

export function Work() {
  return (
    <section id="work" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
        <h2 className="text-3xl font-medium tracking-tight">Selected work</h2>
        <p className="mt-5 max-w-2xl text-[1.0625rem] leading-7 text-muted-foreground">
          Eight public repositories. The note on each one says what it does
          and what it is written in.
        </p>

        <div className="mt-12 border-t border-border">
          {projects.map((project) => (
            <article
              key={project.id}
              id={project.id}
              className="border-b border-border py-10"
            >
              <h3 className="text-2xl font-medium tracking-tight">
                {project.title}
              </h3>
              <p className="mt-4 max-w-2xl text-[1.0625rem] leading-7 text-muted-foreground">
                {project.description}
              </p>
              <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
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
    </section>
  )
}
