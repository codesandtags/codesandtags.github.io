import type { Metadata } from 'next'
import Footer from '@/components/ui/Footer'
import Hero from '@/components/ui/Hero'
import FeaturedWork from '@/components/ui/FeaturedWork'
import ContactSection from '@/components/ui/ContactSection'
import { BRAND, DEFAULT_TITLE } from '@/config/site'

export const metadata: Metadata = {
  title: { absolute: DEFAULT_TITLE },
  description: BRAND.description,
  alternates: { canonical: '/' },
  openGraph: {
    title: DEFAULT_TITLE,
    description: BRAND.description,
    url: '/',
    images: [
      {
        url: '/img/profile-v1.webp',
        width: 1200,
        height: 630,
        alt: 'Edwin Torres, Principal Engineer',
      },
    ],
  },
  twitter: {
    title: DEFAULT_TITLE,
    description: BRAND.description,
    images: ['/img/profile-v1.webp'],
  },
}

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedWork />
      <ContactSection />
      <Footer />
    </>
  )
}
