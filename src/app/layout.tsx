import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/react'
import localFont from 'next/font/local'

import { ThemeProvider } from '@/components/ui/ThemeProvider'
import { Inter } from 'next/font/google'

import Script from 'next/script'

import Navbar from '@/components/ui/Navbar'
import { BRAND, DEFAULT_TITLE, SITE_URL, absoluteUrl } from '@/config/site'
import './globals.css'

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || 'G-37QWK3HRDK'

const poppins = Inter({
  weight: ['400', '700'],
  subsets: ['latin'],
})

const geistMono = localFont({
  src: './fonts/GeistMonoVF.woff',
  variable: '--font-geist-mono',
  weight: '100 900',
})

export const metadata: Metadata = {
  title: {
    default: DEFAULT_TITLE,
    template: '%s | Edwin Torres · codesandtags',
  },
  description: BRAND.description,
  keywords: [...BRAND.keywords],
  authors: [{ name: 'Edwin Torres', url: SITE_URL }],
  creator: 'Edwin Torres',
  publisher: 'codesandtags',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    title: DEFAULT_TITLE,
    description: BRAND.description,
    siteName: 'codesandtags',
    images: [
      {
        url: '/img/profile-v4.webp',
        width: 1200,
        height: 630,
        alt: 'Edwin Torres, Principal Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: BRAND.description,
    images: ['/img/profile-v4.webp'],
    creator: '@codesandtags',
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
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      {/* Load the gtag.js library from Google Tag Manager */}
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GTM_ID}`}
        strategy="afterInteractive"
      />

      {/* Initialize gtag with your GA measurement ID */}
      <Script id="google-analytics" strategy="afterInteractive">
        {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GTM_ID}', {
              page_path: window.location.pathname,
            });
            `}
      </Script>

      {/* Structured Data (JSON-LD) */}
      <Script
        id="structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: 'Edwin Torres',
            alternateName: 'codesandtags',
            url: SITE_URL,
            image: absoluteUrl('/img/profile-v4.webp'),
            description: BRAND.description,
            jobTitle: 'Principal Full-Stack Engineer',
            worksFor: {
              '@type': 'Organization',
              name: 'Questrade',
            },
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Toronto',
              addressCountry: 'Canada',
            },
            sameAs: [
              'https://github.com/codesandtags',
              'https://www.linkedin.com/in/etcode/',
              'https://www.youtube.com/@codesandtags',
              'https://calendly.com/codesandtags',
            ],
            knowsAbout: [
              'Software Architecture',
              'System Design',
              'Applied AI',
              'AI Agents',
              'Micro Frontend Architecture',
              'Real-time Data',
              'TypeScript',
              'React',
              'Next.js',
            ],
            alumniOf: ['Scotiabank', 'HelloFresh'],
            hasOccupation: {
              '@type': 'Occupation',
              name: 'Software Engineer',
              occupationLocation: {
                '@type': 'City',
                name: 'Toronto, Canada',
              },
            },
          }),
        }}
      />

      <body
        className={`${poppins.className} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          <div className="min-h-screen bg-background text-foreground flex flex-col">
            <Navbar />
            <main className="flex-1 pt-12">{children}</main>
          </div>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
