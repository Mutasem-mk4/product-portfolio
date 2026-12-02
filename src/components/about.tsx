import { TextLink } from '@/components/text-link'
import { elsewhere, profiles, study } from '@/data/site'

export function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
        <h2 className="text-3xl font-medium tracking-tight">About</h2>
        <div className="mt-8 max-w-2xl space-y-5 text-[1.0625rem] leading-7 text-muted-foreground">
          <p>
            I study computer engineering in Amman and spend the rest of the
            time building. Some of it is a site for a specific group of
            people. Some of it is a small Linux tool that answers one question
            about a running program.
          </p>
          <p>
            I am interested in security and in AI. A few of the repositories
            below are how I have been learning both.
          </p>
          <p>
            mutasem.tech is the teaching half. I show students how to use AI
            while studying, in a way that helps them understand the material.
            The lessons are on <TextLink href={profiles.instagram} external>Instagram</TextLink>,{' '}
            <TextLink href={profiles.youtube} external>YouTube</TextLink>,{' '}
            <TextLink href={profiles.tiktok} external>TikTok</TextLink>, and{' '}
            <TextLink href={profiles.x} external>X</TextLink>.
            Freelance work is on <TextLink href={profiles.mostaql} external>Mostaql</TextLink>{' '}
            and <TextLink href={profiles.khamsat} external>Khamsat</TextLink>.
          </p>
        </div>

        <h3 className="mt-16 text-xl font-medium">Study</h3>
        <div className="mt-6 max-w-2xl divide-y divide-border border-y border-border">
          {study.map((item) => (
            <div
              key={item.title}
              className="grid gap-2 py-6 md:grid-cols-[9rem_minmax(0,1fr)] md:gap-8"
            >
              <p className="text-sm text-muted-foreground">{item.when}</p>
              <div>
                <p className="font-medium text-foreground">{item.title}</p>
                <p className="mt-2 text-[1.0625rem] leading-7 text-muted-foreground">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        <h3 className="mt-16 text-xl font-medium">Elsewhere</h3>
        <ul className="mt-6 max-w-2xl space-y-5">
          {elsewhere.map((item) => (
            <li key={item.title}>
              <p className="font-medium">{item.title}</p>
              <p className="mt-1 text-[1.0625rem] leading-7 text-muted-foreground">
                {item.detail}
              </p>
            </li>
          ))}
        </ul>

        <p className="mt-12 max-w-2xl text-[1.0625rem] leading-7 text-muted-foreground">
          Public code is mostly Go, Python, C, JavaScript, and TypeScript.
        </p>
      </div>
    </section>
  )
}
