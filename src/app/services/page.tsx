import type { Metadata } from 'next';
import ServicesView, { type ServiceItem, type FaqItem } from '@/components/views/ServicesView';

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

const SERVICES: ServiceItem[] = [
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
    metric: 'Typical timeline: 2–6 weeks',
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
    metric: 'Typical timeline: 1–4 weeks',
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
    metric: 'Locked to 60fps GPU transforms',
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
    metric: '95+ PageSpeed architecture',
  },
];

const FAQS: FaqItem[] = [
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
      <ServicesView services={SERVICES} faqs={FAQS} />
    </>
  );
}
