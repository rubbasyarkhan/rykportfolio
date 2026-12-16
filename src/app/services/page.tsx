import type { Metadata } from 'next';
import { ArrowUpRight, Check } from 'lucide-react';
import { TransitionLink } from '@/components/layout/PageTransition';

const siteUrl = 'https://rubbasyarkhan.netlify.app';

export const metadata: Metadata = {
  title: 'Web Development, Next.js & UI/UX Design Services',
  description:
    'Hire Rubbas Yar Khan for custom Next.js web development, interactive GSAP animations, UI/UX product design, and React Native apps. Based in Karachi, Pakistan — partnering with startups and brands worldwide.',
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'Web Development, Next.js & UI/UX Design Services | Rubbas Yar Khan',
    description:
      'Complete digital product solutions: Next.js web engineering, UI/UX design systems, 60fps GSAP animations, and mobile interfaces for global and Pakistan clients.',
    url: `${siteUrl}/services`,
    images: [
      {
        url: '/assets/images/og-card.png',
        width: 1200,
        height: 630,
        alt: 'Web Development & UI/UX Design Services by Rubbas Yar Khan',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Web Development, Next.js & UI/UX Design Services | Rubbas Yar Khan',
    description:
      'Custom Next.js engineering, UI/UX design systems, and high-converting interactive websites.',
    images: ['/assets/images/og-card.png'],
  },
};

const SERVICES = [
  {
    title: 'Next.js & React Web Engineering',
    summary:
      'Production-grade web applications and marketing platforms built with Next.js App Router, TypeScript, and Tailwind CSS — engineered for Core Web Vitals, instant page transitions, and technical SEO.',
    deliverables: [
      'Server-rendered Next.js & TypeScript architecture',
      'Core Web Vitals optimization (LCP, INP, CLS)',
      'Technical SEO, structured data & sitemap automation',
      'CMS, Stripe, and REST / GraphQL API integrations',
    ],
  },
  {
    title: 'UI/UX Product Design & Design Systems',
    summary:
      'Conversion-focused interface design from wireframes to interactive Figma prototypes. Built to remove user friction and give your engineering team a clean, reusable component library.',
    deliverables: [
      'User flow mapping & high-fidelity Figma prototypes',
      'Tokenized design systems (color, type, spacing, states)',
      'Responsive web & React Native mobile app interfaces',
      'Usability audits and checkout / onboarding optimization',
    ],
  },
  {
    title: 'Interactive Motion & GSAP Animations',
    summary:
      'Tactile 60fps web motion powered by GSAP ScrollTrigger, Lenis smooth scroll, and custom shaders that make your brand feel unmistakable without sacrificing mobile performance.',
    deliverables: [
      'Scroll-choreographed storytelling & clip-path reveals',
      'Magnetic micro-interactions & custom cursor physics',
      'Lightweight WebGL / Three.js hero showcases',
      'Reduced-motion accessibility & 60fps GPU profiling',
    ],
  },
  {
    title: 'Custom WordPress & Brand Platforms',
    summary:
      'Fast, bespoke WordPress platforms and creative agency portfolios tailored for media studios, community hubs, and growing businesses that need effortless content publishing.',
    deliverables: [
      'Custom-coded themes without bloated page builders',
      'High-resolution media & photography gallery pipelines',
      'On-page SEO architecture & schema markup',
      'Security hardening, caching & deployment setup',
    ],
  },
];

const FAQS = [
  {
    question: 'Do you work with clients outside Pakistan?',
    answer:
      'Yes. I am based in Karachi, Pakistan and collaborate remotely with startups, founders, and creative agencies across the US, UK, Europe, the UAE, and worldwide with async updates and overlapping call hours.',
  },
  {
    question: 'What is your typical timeline for a custom website or web app?',
    answer:
      'A bespoke marketing site or portfolio platform typically takes 2 to 4 weeks from design to deployment. Full-stack Next.js web applications or multi-screen mobile UI/UX systems usually range from 4 to 8 weeks depending on scope.',
  },
  {
    question: 'Can you handle both UI/UX design and full-stack development?',
    answer:
      'Yes — that is the core advantage of working together. Instead of handoff friction between a separate designer and developer, I design the complete solution in Figma and engineer the production code myself.',
  },
  {
    question: 'How do you make sure my website ranks on Google?',
    answer:
      'Every build includes semantic HTML hierarchy, server-side rendering, clean URL structure, OpenGraph metadata, JSON-LD structured data, XML sitemaps, optimized Next.js images, and fast mobile Core Web Vitals.',
  },
  {
    question: 'How can we start a project right now?',
    answer:
      'Skip contact forms and 2–3 business day waits. Reach out directly on WhatsApp at (+92) 371-029-0861 or email rubbasyarkhan007@gmail.com with a short note about what you are building.',
  },
];

export default function ServicesPage() {
  const jsonLdBreadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteUrl}/services` },
    ],
  };

  const jsonLdOfferCatalog = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Creative Web Development & UI/UX Design Services',
    provider: {
      '@type': 'Person',
      name: 'Rubbas Yar Khan',
      url: siteUrl,
    },
    areaServed: ['Karachi', 'Pakistan', 'Worldwide'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Digital Product Services',
      itemListElement: SERVICES.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.title,
          description: service.summary,
        },
      })),
    },
  };

  const jsonLdFaq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOfferCatalog) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />

      <div className="w-full bg-[#F1EFEB] text-[#0B0D10] font-sans">
        {/* Hero */}
        <section
          data-color="white"
          className="max-w-7xl mx-auto px-5 sm:px-8 md:px-[5%] pt-32 sm:pt-40 pb-16 sm:pb-24"
        >
          <div className="max-w-4xl">
            <h1 className="text-[clamp(2.8rem,7.5vw,6rem)] font-black tracking-tighter leading-[0.9] uppercase text-[#0B0D10] mb-6">
              Complete Digital Product Solutions
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-[#5E636E] leading-relaxed max-w-3xl">
              I don&apos;t only make software — I design and engineer the complete solution to your
              problem. Based in Karachi, Pakistan and partnering with founders, studios, and teams
              worldwide.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="https://wa.me/923710290861?text=Hi%20Rubbas%2C%20I%27d%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#0B0D10] text-white px-7 py-4 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-[#F5B942] hover:text-[#0B0D10] transition-colors duration-300"
              >
                <span>Start on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <TransitionLink
                href="/work"
                className="inline-flex items-center gap-2.5 border border-[#0B0D10]/25 text-[#0B0D10] px-7 py-4 rounded-full text-sm font-bold uppercase tracking-wider hover:border-[#0B0D10] transition-colors duration-300"
              >
                <span>View Case Studies</span>
                <ArrowUpRight className="w-4 h-4" />
              </TransitionLink>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section
          data-color="white"
          className="max-w-7xl mx-auto px-5 sm:px-8 md:px-[5%] pb-20 sm:pb-28 border-t border-black/10 pt-16 sm:pt-20"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {SERVICES.map((service) => (
              <article
                key={service.title}
                className="bg-white/80 rounded-2xl border border-black/10 p-7 sm:p-10 flex flex-col justify-between gap-8 hover:border-[#F5B942] transition-colors duration-300"
              >
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#0B0D10] mb-4">
                    {service.title}
                  </h2>
                  <p className="text-base text-[#5E636E] leading-relaxed mb-6">
                    {service.summary}
                  </p>
                  <ul className="space-y-3">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm sm:text-base text-[#0B0D10]/85"
                      >
                        <Check className="w-4 h-4 text-[#D99A1E] mt-1 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-black/10">
                  <TransitionLink
                    href="/contact"
                    className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#0B0D10] hover:text-[#D99A1E] transition-colors"
                  >
                    <span>Discuss this service</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </TransitionLink>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* FAQ Section */}
        <section
          data-color="white"
          className="w-full bg-white/50 border-t border-black/10 py-20 sm:py-28 px-5 sm:px-8 md:px-[5%]"
        >
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase text-[#0B0D10] mb-12">
              Frequently Asked Questions
            </h2>

            <div className="divide-y divide-black/10 border-t border-b border-black/10">
              {FAQS.map((faq) => (
                <div key={faq.question} className="py-7 sm:py-8">
                  <h3 className="text-lg sm:text-xl font-bold text-[#0B0D10] mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-base text-[#5E636E] leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
