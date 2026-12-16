import type { Metadata } from 'next';
import { insights } from '@/data/insights';
import InsightsView from '@/components/views/InsightsView';

const siteUrl = 'https://rubbasyarkhan.netlify.app';

export const metadata: Metadata = {
  title: 'Insights — Next.js, GSAP Motion & UI/UX Engineering',
  description:
    'Technical guides and product design articles by Rubbas Yar Khan on Next.js performance, 60fps GSAP ScrollTrigger animations, conversion UX, and Figma-to-Tailwind design systems.',
  alternates: {
    canonical: '/insights',
  },
  openGraph: {
    title: 'Insights & Engineering Notes | Rubbas Yar Khan',
    description:
      'Practical articles on Next.js engineering, GSAP motion performance, UI/UX design systems, and startup product strategy.',
    url: `${siteUrl}/insights`,
    images: [
      {
        url: '/assets/images/og-card.png',
        width: 1200,
        height: 630,
        alt: 'Insights & Articles by Rubbas Yar Khan',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Insights & Engineering Notes | Rubbas Yar Khan',
    description:
      'Practical articles on Next.js engineering, GSAP motion performance, and UI/UX design systems.',
    images: ['/assets/images/og-card.png'],
  },
};

export default function InsightsPage() {
  const jsonLdBreadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Insights', item: `${siteUrl}/insights` },
    ],
  };

  const jsonLdCollection = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Rubbas Yar Khan — Engineering & Design Insights',
    url: `${siteUrl}/insights`,
    author: {
      '@type': 'Person',
      name: 'Rubbas Yar Khan',
      url: siteUrl,
    },
    blogPost: insights.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.description,
      datePublished: post.publishedAt,
      url: `${siteUrl}/insights/${post.slug}`,
      author: {
        '@type': 'Person',
        name: 'Rubbas Yar Khan',
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdCollection) }}
      />
      <InsightsView articles={insights} />
    </>
  );
}
