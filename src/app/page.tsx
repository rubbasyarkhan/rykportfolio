import type { Metadata } from 'next';
import HomeView from '@/components/views/HomeView';

export const metadata: Metadata = {
  title: {
    absolute: 'Rubbas Yar Khan | Creative Next.js Developer & UI/UX Designer',
  },
  description:
    'Rubbas Yar Khan (RUBBAS .YK) is a Creative Next.js Developer & UI/UX Designer in Karachi, Pakistan working with startups and brands worldwide. High-performance websites, GSAP animations, and complete digital product design.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Rubbas Yar Khan | Creative Developer & UI/UX Designer',
    description:
      'Bespoke digital experiences, high-performance web animations, and UI/UX design by Rubbas Yar Khan.',
    url: 'https://rubbasyarkhan.netlify.app',
    siteName: 'Rubbas Yar Khan Portfolio',
    images: [
      {
        url: '/assets/images/og-card.png',
        width: 1200,
        height: 630,
        alt: 'Rubbas Yar Khan — Creative Developer & UI/UX Designer Portfolio',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rubbas Yar Khan | Creative Developer & UI/UX Designer',
    description:
      'Bespoke digital experiences, high-performance web animations, and UI/UX design by Rubbas Yar Khan.',
    images: ['/assets/images/og-card.png'],
    creator: '@rubbasyarkhan',
  },
};

export default function HomePage() {
  return <HomeView />;
}
