import { CopyEmail } from '@/components/copy-email'
import { profiles } from '@/data/site'

const links = [
  { label: 'LinkedIn', href: profiles.linkedin },
  { label: 'GitHub', href: profiles.github },
  { label: 'X', href: profiles.x },
  { label: 'YouTube', href: profiles.youtube },
]

export function Contact() {
  return (
    <section
      id="contact"
      className="section md:min-h-[85svh]"
      aria-labelledby="contact-title"
    >
      <div className="container-page">
        <div className="max-w-xl">
          <p className="section-kicker" data-reveal>
            <span>04</span>
            <span aria-hidden="true" className="section-kicker-rule" />
            <span>Contact</span>
          </p>
          <h2 id="contact-title" className="contact-title" data-split>
            Let&rsquo;s build something.
          </h2>
          <p className="section-lead" data-reveal>
            I am looking for an internship. Email is the best way to reach me.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3" data-reveal>
            <a href={`mailto:${profiles.email}`} className="btn btn-primary">
              {profiles.email}
            </a>
            <CopyEmail email={profiles.email} />
          </div>

          <ul className="mt-12 flex flex-wrap gap-2" data-reveal>
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-link"
                >
                  {link.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
            <li>
              <a href={profiles.cv} download className="pill-link">
                Resume
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
