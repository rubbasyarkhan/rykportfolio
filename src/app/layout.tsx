import type { Metadata } from 'next';
import Script from 'next/script';
import { Space_Grotesk, Playfair_Display, Allura, Poppins } from 'next/font/google';
import SmoothScroll from '@/components/interactive/SmoothScroll';
import CustomCursor from '@/components/interactive/CustomCursor';
import ChromaticCanvas from '@/components/interactive/ChromaticCanvas';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { PageTransitionProvider } from '@/components/layout/PageTransition';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const allura = Allura({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-allura',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

const siteUrl = 'https://rubbasyarkhan.netlify.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Rubbas Yar Khan | Creative Next.js Developer & UI/UX Designer',
    template: '%s | Rubbas Yar Khan',
  },
  description:
    'Hire Rubbas Yar Khan (RUBBAS .YK) for custom AI software, automated workflows, Next.js web applications, and product design. Based in Karachi, Pakistan and solving real business problems worldwide.',
  keywords: [
    'Rubbas Yar Khan',
    'RUBBAS .YK',
    'Custom AI Software Developer',
    'AI Workflow Automation',
    'Creative Developer',
    'Next.js Developer Karachi',
    'UI/UX Designer Pakistan',
    'Freelance Next.js Developer',
    'GSAP Animation Developer',
    'Frontend Engineer',
    'React Native UI/UX Designer',
    'Full-Stack Web Developer',
    'Bespoke Web Design',
    'Startup Product Designer',
  ],
  authors: [{ name: 'Rubbas Yar Khan', url: siteUrl }],
  creator: 'Rubbas Yar Khan',
  publisher: 'Rubbas Yar Khan',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: '/',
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
  icons: {
    icon: '/assets/favicon.svg',
    apple: '/assets/favicon.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Rubbas Yar Khan Portfolio',
    title: 'Rubbas Yar Khan | Creative Developer & UI/UX Designer',
    description:
      'Bespoke digital experiences, high-performance web animations, and UI/UX design by Rubbas Yar Khan.',
    images: [
      {
        url: '/assets/images/og-card.png',
        width: 1200,
        height: 630,
        alt: 'Rubbas Yar Khan — Creative Developer & UI/UX Designer Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rubbas Yar Khan | Creative Developer & UI/UX Designer',
    description:
      'Bespoke digital experiences, high-performance web animations, and UI/UX design by Rubbas Yar Khan.',
    images: ['/assets/images/og-card.png'],
    creator: '@rubbasyarkhan',
  },
  verification: {
    google:
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
      'ygtRo14X-q0hvFEGZPfsIjmGp0pVJk1Pvoug_QPArSU',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLdPerson = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Rubbas Yar Khan',
    alternateName: 'RUBBAS .YK',
    url: siteUrl,
    image: `${siteUrl}/assets/images/herobg1.png`,
    email: 'mailto:rubbasyarkhan007@gmail.com',
    telephone: '+92-371-029-0861',
    jobTitle: 'Creative Developer & UI/UX Designer',
    description:
      'Creative Developer and UI/UX Designer based in Karachi, Pakistan, serving clients worldwide with Next.js web applications, interactive GSAP animations, and scalable design systems.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Karachi',
      addressRegion: 'Sindh',
      addressCountry: 'PK',
    },
    sameAs: [
      'https://github.com/rubbasyarkhan',
      'https://www.linkedin.com/in/rubbas-yar-khan',
      'https://www.instagram.com/design_code_journey/',
      'https://dribbble.com/rubbas',
      'https://pinterest.com/rubbasyarkhan',
    ],
    knowsAbout: [
      'Custom AI Software',
      'AI Workflow Automation',
      'LLM Integration',
      'UI/UX Design',
      'Frontend Development',
      'Next.js',
      'React',
      'React Native',
      'TypeScript',
      'Tailwind CSS',
      'GSAP Motion',
      'Interactive Web Design',
      'Three.js',
      'WordPress Custom Themes',
      'Technical SEO',
    ],
  };

  const jsonLdService = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Rubbas Yar Khan — Creative Web Development & UI/UX Design',
    url: `${siteUrl}/services`,
    image: `${siteUrl}/assets/images/og-card.png`,
    telephone: '+92-371-029-0861',
    email: 'rubbasyarkhan007@gmail.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Karachi',
      addressRegion: 'Sindh',
      addressCountry: 'PK',
    },
    areaServed: [
      { '@type': 'City', name: 'Karachi' },
      { '@type': 'Country', name: 'Pakistan' },
      { '@type': 'Place', name: 'Worldwide' },
    ],
    founder: {
      '@type': 'Person',
      name: 'Rubbas Yar Khan',
    },
    review: [
      {
        '@type': 'Review',
        author: { '@type': 'Person', name: 'Adnan Taal' },
        reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
        reviewBody:
          'You did an amazing job bringing the whole concept and vision of K-Town Cypher to life. Genuinely satisfied with the final result and your effort and creativity throughout.',
      },
      {
        '@type': 'Review',
        author: { '@type': 'Person', name: 'Faiq Aziz' },
        reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
        reviewBody:
          'Fast, raw, and energetic without losing any photo quality. Rubbas understood the vision from day one and put genuine craft into every single detail.',
      },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5.0',
      reviewCount: '2',
    },
  };

  const jsonLdWebSite = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Rubbas Yar Khan Portfolio',
    url: siteUrl,
    description:
      'Official portfolio of Rubbas Yar Khan — Creative Next.js Developer & UI/UX Designer based in Karachi, Pakistan, working worldwide.',
    author: {
      '@type': 'Person',
      name: 'Rubbas Yar Khan',
    },
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${playfair.variable} ${allura.variable} ${poppins.variable}`}
    >
      <head>
        {/* Google Analytics (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-X4C6QXVWF3"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-X4C6QXVWF3');
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdPerson) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdService) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebSite) }}
        />
      </head>
      <body className="font-sans antialiased bg-[#0B0D10] text-[#E6E6E6] selection:bg-[#F5B942] selection:text-[#0B0D10]">
        <SmoothScroll>
          <PageTransitionProvider>
            <CustomCursor />
            <ChromaticCanvas />
            <Navbar />
            <main className="main w-full">{children}</main>
            <Footer />
          </PageTransitionProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
