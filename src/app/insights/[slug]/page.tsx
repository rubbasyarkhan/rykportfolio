import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { insights, getInsightBySlug } from '@/data/insights';
import { TransitionLink } from '@/components/layout/PageTransition';

const siteUrl = 'https://rubbasyarkhan.netlify.app';

type PageProps = {
  params: Promise<{ slug: string }> | { slug: string };
};

export function generateStaticParams() {
  return insights.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolved = await Promise.resolve(params);
  const article = getInsightBySlug(resolved.slug);

  if (!article) {
    return { title: 'Article Not Found' };
  }

  const pageUrl = `${siteUrl}/insights/${article.slug}`;

  return {
    title: article.title,
    description: article.description,
    keywords: article.keywords,
    alternates: {
      canonical: `/insights/${article.slug}`,
    },
    openGraph: {
      type: 'article',
      url: pageUrl,
      title: `${article.title} | Rubbas Yar Khan`,
      description: article.description,
      publishedTime: article.publishedAt,
      authors: ['Rubbas Yar Khan'],
      siteName: 'Rubbas Yar Khan Portfolio',
      images: [
        {
          url: '/assets/images/og-card.png',
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.description,
      images: ['/assets/images/og-card.png'],
      creator: '@rubbasyarkhan',
    },
  };
}

export default async function InsightArticlePage({ params }: PageProps) {
  const resolved = await Promise.resolve(params);
  const article = getInsightBySlug(resolved.slug);

  if (!article) {
    notFound();
  }

  const pageUrl = `${siteUrl}/insights/${article.slug}`;
  const otherArticles = insights.filter((item) => item.slug !== article.slug).slice(0, 2);

  const jsonLdArticle = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    mainEntityOfPage: pageUrl,
    image: `${siteUrl}/assets/images/og-card.png`,
    keywords: article.keywords.join(', '),
    author: {
      '@type': 'Person',
      name: 'Rubbas Yar Khan',
      url: siteUrl,
    },
    publisher: {
      '@type': 'Person',
      name: 'Rubbas Yar Khan',
      url: siteUrl,
    },
  };

  const jsonLdBreadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Insights', item: `${siteUrl}/insights` },
      { '@type': 'ListItem', position: 3, name: article.title, item: pageUrl },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />

      <article className="w-full bg-[#F1EFEB] text-[#0B0D10] font-sans">
        <div
          data-color="white"
          className="max-w-4xl mx-auto px-5 sm:px-8 pt-32 sm:pt-40 pb-20 sm:pb-28"
        >
          <TransitionLink
            href="/insights"
            className="inline-flex items-center gap-2 mb-10 group text-[#0B0D10] hover:text-[#D99A1E] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span className="text-xs sm:text-sm font-mono uppercase tracking-widest font-semibold">
              All Insights
            </span>
          </TransitionLink>

          <header className="mb-12 pb-10 border-b border-black/10">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#5E636E] mb-5">
              <span>{article.category}</span>
              <span>&bull;</span>
              <time dateTime={article.publishedAt}>{article.publishedAt}</time>
              <span>&bull;</span>
              <span>{article.readTime}</span>
            </div>

            <h1 className="text-[clamp(2rem,5vw,3.6rem)] font-black tracking-tight leading-[1.08] text-[#0B0D10] mb-6">
              {article.title}
            </h1>

            <p className="text-lg sm:text-xl text-[#5E636E] leading-relaxed">{article.intro}</p>
          </header>

          <div className="space-y-12">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B0D10]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-base sm:text-lg text-[#2D3138] leading-relaxed">
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="list-disc pl-6 space-y-2.5 text-base sm:text-lg text-[#2D3138] leading-relaxed">
                    {section.bullets.map((b, idx) => (
                      <li key={idx}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="p-7 sm:p-9 rounded-2xl bg-[#0B0D10] text-white space-y-5">
              <h2 className="text-xl sm:text-2xl font-bold text-[#F5B942]">Key Takeaway</h2>
              <p className="text-base sm:text-lg text-zinc-200 leading-relaxed">
                {article.takeaway}
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <TransitionLink
                  href="/services"
                  className="inline-flex items-center gap-2 bg-[#F5B942] text-[#0B0D10] px-6 py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-white transition-colors"
                >
                  <span>Explore Services</span>
                  <ArrowUpRight className="w-4 h-4" />
                </TransitionLink>
                <TransitionLink
                  href="/contact"
                  className="inline-flex items-center gap-2 border border-white/25 text-white px-6 py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider hover:border-[#F5B942] hover:text-[#F5B942] transition-colors"
                >
                  <span>Start a Conversation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </TransitionLink>
              </div>
            </div>
          </div>

          {otherArticles.length > 0 && (
            <aside className="mt-20 pt-12 border-t border-black/10">
              <h2 className="text-2xl font-black uppercase tracking-tight text-[#0B0D10] mb-6">
                More Insights
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {otherArticles.map((item) => (
                  <TransitionLink
                    key={item.slug}
                    href={`/insights/${item.slug}`}
                    className="group bg-white/80 rounded-xl border border-black/10 p-6 hover:border-[#F5B942] transition-colors"
                  >
                    <span className="text-xs font-mono text-[#5E636E] block mb-2">
                      {item.category} &bull; {item.readTime}
                    </span>
                    <h3 className="text-lg font-bold text-[#0B0D10] group-hover:text-[#D99A1E] transition-colors">
                      {item.title}
                    </h3>
                  </TransitionLink>
                ))}
              </div>
            </aside>
          )}
        </div>
      </article>
    </>
  );
}
