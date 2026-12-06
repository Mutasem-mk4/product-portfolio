import type { ReactNode } from 'react'

/**
 * The same opening for every section: a numbered label on a hairline,
 * the title, and one line that says what the section holds.
 */
export function SectionHeader({
  id,
  index,
  label,
  title,
  lead,
}: {
  /** Id for the title, so the section can name itself after it. */
  id: string
  index: string
  label: string
  title: ReactNode
  lead?: ReactNode
}) {
  return (
    <header className="max-w-2xl">
      <p className="section-kicker" data-reveal>
        <span>{index}</span>
        <span aria-hidden="true" className="section-kicker-rule" />
        <span>{label}</span>
      </p>
      <h2 id={id} className="section-title" data-split>
        {title}
      </h2>
      {lead ? (
        <p className="section-lead" data-reveal>
          {lead}
        </p>
      ) : null}
    </header>
  )
}
