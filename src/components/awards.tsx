import { TextLink } from '@/components/text-link'

const items = [
  {
    label: 'August 2026',
    title: 'Microsoft Hackathon',
    detail: 'First place. Built and pitched an end-to-end technical system.',
  },
  {
    label: 'May 2026',
    title: 'GDG On Campus Challenge',
    detail: 'Third place. Built an autonomous multi-agent platform.',
  },
]

export function Awards() {
  return (
    <section id="awards" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-6 md:py-24">
        <p className="section-kicker" data-reveal>
          02 · Recognition
        </p>
        <h2 className="section-title" data-reveal>
          Awards and recognition
        </h2>
        <div className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2">
          {items.map((item) => (
            <article
              key={item.title}
              className="award-cell bg-background/90 p-6"
              data-reveal
            >
              <p className="text-sm text-muted-foreground">{item.label}</p>
              <h3 className="mt-2 text-lg font-medium">{item.title}</h3>
              <p className="mt-2 text-base leading-7 text-muted-foreground">
                {item.detail}
              </p>
            </article>
          ))}
          <article className="award-cell bg-background/90 p-6" data-reveal>
            <p className="text-sm text-muted-foreground">Packaged</p>
            <h3 className="mt-2 text-lg font-medium">BlackArch</h3>
            <p className="mt-2 text-base leading-7 text-muted-foreground">
              procscope and gspy are packaged in BlackArch.
            </p>
            <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <TextLink
                href="https://github.com/BlackArch/blackarch/blob/master/packages/procscope/PKGBUILD"
                external
              >
                procscope
              </TextLink>
              <TextLink
                href="https://github.com/BlackArch/blackarch/blob/master/packages/gspy/PKGBUILD"
                external
              >
                gspy
              </TextLink>
            </p>
          </article>
          <article className="award-cell bg-background/90 p-6" data-reveal>
            <p className="text-sm text-muted-foreground">Listed</p>
            <h3 className="mt-2 text-lg font-medium">Awesome Go</h3>
            <p className="mt-2 text-base leading-7 text-muted-foreground">
              procscope and gspy are listed in Awesome Go.
            </p>
            <p className="mt-3 text-sm">
              <TextLink
                href="https://github.com/avelino/awesome-go#security"
                external
              >
                Security section
              </TextLink>
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
