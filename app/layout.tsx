import type { Metadata, Viewport } from 'next'
import { Archivo, Mukta } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

// Body: Mukta (Ek Type). Latin + Devanagari in one family, so Nepali text sits naturally beside English.
const body = Mukta({
  subsets: ['latin', 'devanagari'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-mukta',
})

// Display: Archivo with its width axis. Set condensed and heavy for banner-like headlines that echo the logo.
const display = Archivo({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-archivo',
  axes: ['wdth'],
})

// Public URL used to build absolute links for social previews. Set NEXT_PUBLIC_SITE_URL in production.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://team555.org'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Team555 Nepal - Youth Service Organization',
  description: 'Empowering youth to build a better Nepal through community service, education, and environmental action.',
  // No og:title/description here, so each page's own <title> and description are used in previews.
  // The preview image comes from app/opengraph-image.tsx.
  openGraph: {
    type: 'website',
    siteName: 'Team555 Nepal',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
