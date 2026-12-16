import type { Metadata } from 'next';
import ServicesView, { type ServiceItem, type FaqItem } from '@/components/views/ServicesView';

const siteUrl = 'https://rubbasyarkhan.netlify.app';

export const metadata: Metadata = {
  title: 'Custom AI Software, Web Development and Product Design Services',
  description:
    'I do not just build websites or generic software. Hire Rubbas Yar Khan to architect custom AI software, workflow automation, Next.js platforms, and complete digital product solutions. Based in Karachi, Pakistan and working worldwide.',
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'Custom AI Software, Web Development and Product Design | Rubbas Yar Khan',
    description:
      'Problem-first custom AI software, automated business workflows, Next.js web engineering, and product design for startups and businesses worldwide.',
    url: `${siteUrl}/services`,
    images: [
      {
        url: '/assets/images/og-card.png',
        width: 1200,
        height: 630,
        alt: 'Custom AI Software and Product Engineering Services by Rubbas Yar Khan',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Custom AI Software, Web Development and Product Design | Rubbas Yar Khan',
    description:
      'Custom AI software, business automation, Next.js engineering, and complete digital product solutions.',
    images: ['/assets/images/og-card.png'],
  },
};

const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Custom AI Software and Automation',
    summary:
      'Purpose-built AI applications, internal tools, and intelligent workflows engineered to solve concrete operational bottlenecks. Built around your real data and business rules instead of generic wrappers.',
    deliverables: [
      'Custom AI agents, copilots, and document intelligence pipelines',
      'End-to-end workflow automation connecting CRMs, databases, and APIs',
      'Private knowledge bases and RAG search over company documents',
      'Production-ready web dashboards with auth, analytics, and guardrails',
    ],
    metric: 'Built for measurable time and cost savings',
  },
  {
    number: '02',
    title: 'Next.js and React Web Engineering',
    summary:
      'Production-grade web applications and marketing platforms built with Next.js App Router, TypeScript, and Tailwind CSS. Engineered for Core Web Vitals, instant transitions, and strong search visibility.',
    deliverables: [
      'Server-rendered Next.js and TypeScript architecture',
      'Core Web Vitals optimization for mobile and desktop',
      'Technical SEO, structured data, and sitemap automation',
      'CMS, Stripe, and custom backend API integrations',
    ],
    metric: 'Typical timeline: 2 to 6 weeks',
  },
  {
    number: '03',
    title: 'Product Design and Design Systems',
    summary:
      'Conversion-focused interface design from wireframes to interactive Figma prototypes. Built to remove user friction and give your team a clean, reusable component library.',
    deliverables: [
      'User flow mapping and interactive Figma prototypes',
      'Tokenized design systems for color, type, and spacing',
      'Responsive web and React Native mobile app interfaces',
      'Usability audits and checkout flow optimization',
    ],
    metric: 'Typical timeline: 1 to 4 weeks',
  },
  {
    number: '04',
    title: 'Interactive Motion and GSAP Animations',
    summary:
      'Tactile 60fps web motion powered by GSAP ScrollTrigger, Lenis smooth scroll, and custom shaders that make your brand feel unmistakable without sacrificing mobile speed.',
    deliverables: [
      'Scroll-choreographed storytelling and reveal transitions',
      'Magnetic interactions and custom cursor physics',
      'Lightweight WebGL and Three.js hero showcases',
      'Reduced-motion accessibility and 60fps GPU profiling',
    ],
    metric: 'Locked to 60fps GPU transforms',
  },
  {
    number: '05',
    title: 'Custom WordPress and Brand Platforms',
    summary:
      'Fast, bespoke WordPress platforms and creative agency portfolios tailored for media studios, community hubs, and growing businesses that need effortless publishing.',
    deliverables: [
      'Custom-coded themes without bloated page builders',
      'High-resolution media and photography gallery pipelines',
      'On-page SEO architecture and rich schema markup',
      'Security hardening, caching, and deployment setup',
    ],
    metric: '95+ PageSpeed architecture',
  },
];

const FAQS: FaqItem[] = [
  {
    question: 'What kind of custom AI software do you build?',
    answer:
      'I build practical AI systems that remove manual work and unlock faster decisions. That includes custom internal copilots, automated lead and document processing, private knowledge search over your files, and full-stack AI SaaS products tailored to your exact workflow.',
  },
  {
    question: 'Do you work with clients outside Pakistan?',
    answer:
      'Yes. I am based in Karachi, Pakistan and collaborate remotely with startups, founders, and creative agencies across the US, UK, Europe, the UAE, and worldwide with clear async updates and overlapping call hours.',
  },
  {
    question: 'What is your typical timeline for a custom AI tool or web platform?',
    answer:
      'A bespoke marketing site or focused AI workflow MVP typically takes 2 to 4 weeks from architecture to deployment. Full-stack Next.js platforms, custom AI SaaS products, or multi-screen mobile systems usually range from 4 to 8 weeks depending on scope.',
  },
  {
    question: 'Can you handle strategy, product design, and full-stack engineering?',
    answer:
      'Yes. I solve the complete problem instead of handing you isolated mockups or raw code. I map the business bottleneck, design the interface in Figma, and engineer the production AI, frontend, and backend system myself.',
  },
  {
    question: 'How can we start solving my problem right now?',
    answer:
      'Skip contact forms and multi-day waits. Reach out directly on WhatsApp at (+92) 371-029-0861 or email rubbasyarkhan007@gmail.com with a short note about the problem you want to solve.',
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
    name: 'Custom AI Software, Web Development and Product Design Services',
    provider: {
      '@type': 'Person',
      name: 'Rubbas Yar Khan',
      url: siteUrl,
    },
    areaServed: ['Karachi', 'Pakistan', 'Worldwide'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Custom AI Software and Digital Product Services',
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
