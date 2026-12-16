import type { Metadata } from 'next';
import Image from 'next/image';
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
  const coverUrl = `${siteUrl}${article.coverImage}`;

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
          url: coverUrl,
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
      images: [coverUrl],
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
  const coverUrl = `${siteUrl}${article.coverImage}`;
  const otherArticles = insights.filter((item) => item.slug !== article.slug).slice(0, 2);

  const jsonLdArticle = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    mainEntityOfPage: pageUrl,
    image: coverUrl,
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
          className="max-w-4xl mx-auto px-6 sm:px-10 pt-36 sm:pt-44 pb-24 sm:pb-32"
        >
          <TransitionLink
            href="/insights"
            className="inline-flex items-center gap-2.5 mb-10 group text-[#0B0D10] hover:text-[#9E6B08] transition-colors"
          >
            <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
            <span className="text-base font-bold uppercase tracking-wider">Back to Insights</span>
          </TransitionLink>

          <header className="mb-12">
            <div className="flex flex-wrap items-center gap-5 text-base font-medium text-[#454A54] mb-6">
              <span className="text-[#9E6B08] font-semibold">{article.category}</span>
              <time dateTime={article.publishedAt}>{article.displayDate}</time>
              <span>{article.readTime}</span>
            </div>

            <h1 className="text-[clamp(2.2rem,5.5vw,4rem)] font-black tracking-tight leading-[1.06] text-[#0B0D10] mb-6 font-machina">
              {article.title}
            </h1>

            <p className="text-xl sm:text-2xl text-[#454A54] leading-relaxed">{article.intro}</p>
          </header>

          <div className="aspect-[16/9] w-full rounded-3xl overflow-hidden bg-zinc-900 relative mb-14 shadow-lg">
            <Image
              src={article.coverImage}
              alt={article.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          <div className="space-y-12">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-5">
                <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#0B0D10] font-machina">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-lg sm:text-xl text-[#2D3138] leading-relaxed">
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="list-disc pl-6 space-y-3 text-lg sm:text-xl text-[#2D3138] leading-relaxed">
                    {section.bullets.map((b, idx) => (
                      <li key={idx}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="p-8 sm:p-12 rounded-[2rem] bg-[#0B0D10] text-white space-y-6 mt-16">
              <h2 className="text-2xl sm:text-3xl font-black text-[#F5B942] font-machina">
                Key Takeaway
              </h2>
              <p className="text-lg sm:text-xl text-zinc-200 leading-relaxed">
                {article.takeaway}
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <TransitionLink
                  href="/services"
                  className="inline-flex items-center gap-2.5 bg-[#F5B942] text-[#0B0D10] px-7 py-3.5 rounded-full text-sm sm:text-base font-bold uppercase tracking-wider hover:bg-white transition-colors"
                >
                  <span>Explore Services</span>
                  <ArrowUpRight className="w-4 h-4" />
                </TransitionLink>
                <TransitionLink
                  href="/contact"
                  className="inline-flex items-center gap-2.5 border border-white/25 text-white px-7 py-3.5 rounded-full text-sm sm:text-base font-bold uppercase tracking-wider hover:border-[#F5B942] hover:text-[#F5B942] transition-colors"
                >
                  <span>Start a Conversation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </TransitionLink>
              </div>
            </div>
          </div>

          {otherArticles.length > 0 && (
            <aside className="mt-20 pt-14 border-t border-black/15">
              <h2 className="text-3xl font-black uppercase tracking-tight text-[#0B0D10] mb-8 font-machina">
                More Stories
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {otherArticles.map((item) => (
                  <TransitionLink
                    key={item.slug}
                    href={`/insights/${item.slug}`}
                    className="group block"
                  >
                    <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-zinc-900 relative mb-4">
                      <Image
                        src={item.coverImage}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 440px"
                        className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                      />
                    </div>
                    <span className="text-sm font-semibold text-[#9E6B08] block mb-1.5">
                      {item.category}
                    </span>
                    <h3 className="text-xl font-bold text-[#0B0D10] group-hover:text-[#9E6B08] transition-colors leading-snug">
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
