import type { ReactNode } from 'react'

// The vertical padding makes the tap area taller without moving the text.
const className =
  'py-1.5 underline decoration-[#E0A44A] decoration-1 underline-offset-4 hover:decoration-2'

const NEW_TAB = <span className="sr-only"> (opens in a new tab)</span>

export function TextLink({
  href,
  children,
  external = false,
  download = false,
}: {
  href: string
  children: ReactNode
  external?: boolean
  download?: boolean
}) {
  return (
    <a
      href={href}
      className={className}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...(download ? { download: true } : {})}
    >
      {children}
      {external ? NEW_TAB : null}
    </a>
  )
}
