import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { insights } from '@/data/insights';
import { TransitionLink } from '@/components/layout/PageTransition';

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

      <div className="w-full bg-[#F1EFEB] text-[#0B0D10] font-sans">
        <section
          data-color="white"
          className="max-w-7xl mx-auto px-5 sm:px-8 md:px-[5%] pt-32 sm:pt-40 pb-14 sm:pb-20"
        >
          <div className="max-w-4xl">
            <h1 className="text-[clamp(2.8rem,7.5vw,6rem)] font-black tracking-tighter leading-[0.9] uppercase text-[#0B0D10] mb-6">
              Insights &amp; Notes
            </h1>
            <p className="text-lg sm:text-xl text-[#5E636E] leading-relaxed max-w-2xl">
              Practical lessons from shipping Next.js web applications, 60fps GSAP animations, and
              high-converting UI/UX design systems.
            </p>
          </div>
        </section>

        <section
          data-color="white"
          className="max-w-7xl mx-auto px-5 sm:px-8 md:px-[5%] pb-24 sm:pb-32"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {insights.map((article) => (
              <TransitionLink
                key={article.slug}
                href={`/insights/${article.slug}`}
                className="group bg-white/80 rounded-2xl border border-black/10 p-7 sm:p-9 flex flex-col justify-between gap-8 hover:border-[#F5B942] transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-[#5E636E] mb-4">
                    <span>{article.category}</span>
                    <span>
                      {article.publishedAt} &bull; {article.readTime}
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0B0D10] group-hover:text-[#D99A1E] transition-colors mb-3 leading-snug">
                    {article.title}
                  </h2>

                  <p className="text-sm sm:text-base text-[#5E636E] leading-relaxed">
                    {article.description}
                  </p>
                </div>

                <div className="pt-5 border-t border-black/10 flex items-center justify-between text-sm font-bold uppercase tracking-wider text-[#0B0D10]">
                  <span>Read article</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[#D99A1E]" />
                </div>
              </TransitionLink>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
