import 'css/tailwind.css'

import type { Metadata, Viewport } from 'next'
import { JetBrains_Mono, Schibsted_Grotesk } from 'next/font/google'
import CommandPalette, { type WorkEntry } from '@/components/CommandPalette'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import caseStudies from '@/data/caseStudies'
import projectsData from '@/data/projectsData'
import siteMetadata from '@/data/siteMetadata'

const sans = Schibsted_Grotesk({ subsets: ['latin'], display: 'swap', variable: '--font-sans' })
/* Only posts set italics, so only they fetch it. */
const italic = Schibsted_Grotesk({
  subsets: ['latin'],
  style: 'italic',
  display: 'swap',
  preload: false,
  variable: '--font-italic',
})
const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-mono',
})

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#faf9f6' }

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.siteUrl),
  title: {
    default: siteMetadata.title,
    template: `%s | ${siteMetadata.title}`,
  },
  description: siteMetadata.description,
  icons: {
    icon: [
      { url: '/static/favicons/icon.svg', type: 'image/svg+xml' },
      { url: '/static/favicons/icon-48.png', type: 'image/png', sizes: '48x48' },
    ],
    apple: '/static/favicons/apple-touch-icon.png',
  },
  manifest: '/static/favicons/site.webmanifest',
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: './',
    siteName: siteMetadata.title,
    images: [siteMetadata.socialBanner],
    locale: 'en_US',
    type: 'website',
  },
  alternates: {
    canonical: './',
    types: {
      'application/rss+xml': `${siteMetadata.siteUrl}/feed.xml`,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  twitter: {
    title: siteMetadata.title,
    card: 'summary_large_image',
    images: [siteMetadata.socialBanner],
  },
}

const work: WorkEntry[] = [
  ...caseStudies.map(({ slug, name, label, summary, kind, stack }) => ({
    id: slug,
    name,
    label,
    keywords: [summary, kind, ...stack].join(' '),
    href: `/projects/${slug}`,
  })),
  ...projectsData.map(({ id, title, label, blurb, kind, stack, href }) => ({
    id,
    name: title,
    label,
    keywords: [blurb, kind, ...stack].join(' '),
    href,
  })),
]

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang={siteMetadata.language}
      className={`${sans.variable} ${italic.variable} ${mono.variable}`}
    >
      <body>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:border focus:border-ink focus:bg-surface focus:px-4 focus:py-2.5 focus:text-small focus:font-semibold focus:text-ink focus:shadow-sm"
        >
          Skip to content
        </a>
        <CommandPalette work={work}>
          <Header />
          <main
            id="content"
            tabIndex={-1}
            className="mx-auto w-full max-w-site px-5 pt-10 focus:outline-none md:px-8 md:pt-14"
          >
            {children}
          </main>
          <Footer />
        </CommandPalette>
      </body>
    </html>
  )
}
