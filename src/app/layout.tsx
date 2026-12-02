import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Rubik } from 'next/font/google'
import { profiles } from '@/data/site'
import './globals.css'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
})

const rubik = Rubik({
  subsets: ['arabic', 'latin'],
  variable: '--font-rubik',
  display: 'swap',
})

const title = 'Mutasem Kharma (معتصم خرما) · Student developer in Amman'
const description =
  'Computer engineering student in Amman. Software on GitHub, freelance work on Mostaql and Khamsat, and mutasem.tech — lessons on using AI to study.'

export const metadata: Metadata = {
  metadataBase: new URL('https://mutasem.tech'),
  title,
  description,
  keywords: [
    'Mutasem Kharma',
    'معتصم خرما',
    'Moatasem Khorma',
    'mutasem.tech',
    'Amman',
    'Jordan',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    title,
    description,
    url: 'https://mutasem.tech/',
    siteName: 'Mutasem Kharma',
    images: [
      {
        url: '/moatasem-khorma.jpg',
        width: 602,
        height: 536,
        alt: 'Portrait of Mutasem Kharma',
      },
    ],
    locale: 'en',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/moatasem-khorma.jpg'],
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#141311',
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': 'https://mutasem.tech/#person',
    name: 'Mutasem Kharma',
    alternateName: ['معتصم خرما', 'Moatasem Khorma', 'معتصم خرمة'],
    url: 'https://mutasem.tech/',
    image: 'https://mutasem.tech/moatasem-khorma.jpg',
    jobTitle: 'Computer engineering student',
    email: `mailto:${profiles.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Amman',
      addressCountry: 'Jordan',
    },
    sameAs: [
      profiles.github,
      profiles.linkedin,
      profiles.x,
      profiles.youtube,
      profiles.instagram,
      profiles.tiktok,
      profiles.mostaql,
      profiles.khamsat,
    ],
    description,
  }

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${rubik.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  )
}
