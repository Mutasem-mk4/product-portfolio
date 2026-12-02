import type { ReactNode } from 'react'

const className =
  'underline decoration-[#E0A44A] decoration-1 underline-offset-4 hover:decoration-2'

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
      {...(external
        ? { target: '_blank', rel: 'noopener noreferrer' }
        : {})}
      {...(download ? { download: true } : {})}
    >
      {children}
    </a>
  )
}
