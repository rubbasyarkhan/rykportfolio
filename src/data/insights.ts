export interface InsightSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface InsightArticle {
  slug: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  readTime: string;
  keywords: string[];
  intro: string;
  sections: InsightSection[];
  takeaway: string;
}

export const insights: InsightArticle[] = [
  {
    slug: 'nextjs-gsap-scrolltrigger-60fps-core-web-vitals',
    title: 'How to Build 60fps GSAP ScrollTrigger Animations in Next.js Without Hurting Core Web Vitals',
    description:
      'A practical engineering guide to pairing Next.js App Router with GSAP ScrollTrigger while keeping LCP fast, CLS at zero, and animations locked to 60fps on mobile.',
    category: 'Frontend Engineering',
    publishedAt: '2026-12-10',
    readTime: '6 min read',
    keywords: [
      'Next.js GSAP ScrollTrigger',
      'Core Web Vitals animation',
      '60fps web animations',
      'Next.js performance optimization',
      'GSAP React cleanup',
    ],
    intro:
      'High-craft motion is one of the fastest ways to separate a memorable digital product from a generic template. Yet many animated Next.js portfolios fail Google Core Web Vitals because scroll libraries block first paint, animate layout properties, or leave orphaned triggers during client-side navigation. Here is the exact architecture I use in production to keep motion fluid and Lighthouse scores high.',
    sections: [
      {
        heading: '1. Keep Your Above-the-Fold Hero Immediately Paintable',
        paragraphs: [
          'Largest Contentful Paint (LCP) measures when the main hero visual or headline becomes visible. If you wrap your entire hero in a JavaScript preloader or initialize it at opacity: 0 waiting for hydration, Googlebot and real users on mobile networks pay a steep penalty.',
          'Always render the primary hero image with next/image and the priority prop, and keep the primary H1 visible in the initial server-rendered HTML. Run GSAP entrance choreography as a progressive enhancement rather than a visibility gate.',
        ],
      },
      {
        heading: '2. Animate GPU-Composited Properties Only',
        paragraphs: [
          'Animating top, left, width, height, or margin forces the browser to recalculate layout on every frame. On mid-range Android devices, that immediately drops frame rates below 30fps and spikes Interaction to Next Paint (INP).',
        ],
        bullets: [
          'Use transform (x, y, scale, rotate) and opacity for all scroll-linked movement.',
          'Use CSS clip-path for curtain wipes and iris reveals instead of resizing wrapper containers.',
          'Apply will-change sparingly and clear inline styles with clearProps once one-shot reveals complete.',
        ],
      },
      {
        heading: '3. Scope Every Timeline Inside gsap.context()',
        paragraphs: [
          'In React 18+ and Next.js App Router, components mount and unmount frequently across route transitions and Strict Mode double-invocations. Calling gsap.context() inside useEffect and returning ctx.revert() guarantees every ScrollTrigger instance and inline transform is cleanly torn down.',
          'When pairing GSAP with Lenis smooth scroll, sync Lenis raf updates with gsap.ticker and disable lagSmoothing(0) so scroll positions never drift between frames.',
        ],
      },
      {
        heading: '4. Respect prefers-reduced-motion and Mobile Budgets',
        paragraphs: [
          'Desktop hover physics and heavy canvas shaders rarely add value on small touchscreens. Use window.matchMedia("(hover: hover) and (pointer: fine)") before attaching magnetic cursor listeners, and shorten scrub distances on mobile viewports so users never feel trapped in slow scroll-jacking.',
        ],
      },
    ],
    takeaway:
      'Great web motion should feel invisible to performance metrics and unforgettable to users. Render semantic HTML first, animate GPU transforms inside gsap.context(), and test every route on throttled mobile hardware.',
  },
  {
    slug: 'why-contact-forms-kill-client-conversions',
    title: 'Why Traditional Contact Forms Kill Client Conversions (And What Works Better)',
    description:
      'Most agency and portfolio contact forms create unnecessary friction and lose high-intent leads. Learn how zero-friction direct communication channels double inbound conversations.',
    category: 'Conversion UX',
    publishedAt: '2026-12-04',
    readTime: '5 min read',
    keywords: [
      'portfolio conversion rate optimization',
      'contact page UX design',
      'WhatsApp lead generation website',
      'freelance developer website UX',
    ],
    intro:
      'When a founder or hiring manager lands on your portfolio ready to solve an urgent product problem, the worst thing you can hand them is a 7-field form followed by an automated message promising a reply in 2 to 3 business days. That single friction point quietly leaks your highest-intent inquiries.',
    sections: [
      {
        heading: 'The Hidden Friction of Multi-Field Forms',
        paragraphs: [
          'Every required input field acts like a micro-rejection. Asking a busy decision-maker to pick a budget bracket, write a project brief from scratch, and pass a CAPTCHA before they even know if you are available creates cognitive overhead they did not ask for.',
          'Even worse, email form submissions routinely land in spam folders or sit unread for days while the prospect messages two other studios on WhatsApp or LinkedIn.',
        ],
      },
      {
        heading: 'Replace Forms With Direct, Intent-Matched Channels',
        paragraphs: [
          'On my own portfolio, I removed the traditional contact form completely and replaced it with three clear, zero-friction pathways tailored to how clients actually prefer to communicate:',
        ],
        bullets: [
          'WhatsApp direct chat with a pre-filled starter message for fast scoping and immediate replies.',
          'One-click email with an instant copy-address action for teams sending RFPs or attachments.',
          'Direct LinkedIn profile access for recruiters, founders, and long-term networking.',
        ],
      },
      {
        heading: 'Design Trust Signals Right Next to the Action',
        paragraphs: [
          'Clarity drives action. State your timezone, availability, and response expectation directly above your contact cards. When prospects see real client outcomes and an immediate way to start talking, conversion friction drops to near zero.',
        ],
      },
    ],
    takeaway:
      'Stop forcing ready-to-buy clients into a 2–3 business day waiting room. Give them direct channels where real conversations start in minutes, not days.',
  },
  {
    slug: 'hire-nextjs-creative-developer-pakistan-global-startups',
    title: 'What to Look For When Hiring a Next.js & UI/UX Developer for Your Startup',
    description:
      'How founders and agencies in the US, UK, UAE, and Pakistan can evaluate a creative Next.js developer and UI/UX designer who ships complete digital products.',
    category: 'Product Strategy',
    publishedAt: '2026-11-26',
    readTime: '6 min read',
    keywords: [
      'hire Next.js developer',
      'creative developer Pakistan',
      'UI/UX designer Karachi',
      'freelance full-stack Next.js engineer',
      'startup web developer',
    ],
    intro:
      'Early-stage startups and growing brands often make an expensive mistake: hiring a visual designer who does not understand browser constraints, and then handing static mockups to a developer who does not care about typography, spacing, or motion. The result is slow handoffs and a live product that looks nothing like the Figma file.',
    sections: [
      {
        heading: 'Look for Design-to-Code Ownership',
        paragraphs: [
          'A hybrid Creative Developer and UI/UX Designer bridges both worlds. Because the person designing the layout also writes the React, TypeScript, and Tailwind CSS, every micro-interaction, responsive breakpoint, and loading state is accounted for from day one.',
          'This eliminates weeks of back-and-forth QA tickets and ensures the shipped site matches the exact visual standard you approved.',
        ],
      },
      {
        heading: 'Audit Live Production Sites, Not Just Dribbble Shots',
        paragraphs: [
          'Static shots can hide poor performance, broken mobile menus, and unindexed pages. Before hiring, open 2 or 3 live URLs from the developer’s portfolio on your phone and check:',
        ],
        bullets: [
          'Does the page load cleanly in under 2 seconds on mobile data?',
          'Are headings, metadata, and OpenGraph previews properly structured for Google and social sharing?',
          'Do animations feel responsive rather than sluggish or distracting?',
          'Can you immediately tell what the business offers and how to take action?',
        ],
      },
      {
        heading: 'Remote Collaboration Across Timezones',
        paragraphs: [
          'Working with a senior independent engineer based in Karachi, Pakistan (PKT / UTC+5) gives US, European, and Middle Eastern teams a natural async advantage: design and code progress moves forward while your core team is offline, with live overlap windows for daily syncs and demos.',
        ],
      },
    ],
    takeaway:
      'Do not hire someone who only ships lines of code. Partner with a builder who understands your business goal, designs the user journey, and engineers a fast, search-ready product end to end.',
  },
  {
    slug: 'design-systems-in-figma-to-tailwind-css',
    title: 'Bridging Figma Design Systems and Tailwind CSS Without Design Drift',
    description:
      'A practical workflow for translating Figma typography, spacing, and color tokens directly into Tailwind CSS so engineering teams ship consistent UI at speed.',
    category: 'Design Systems',
    publishedAt: '2026-11-18',
    readTime: '5 min read',
    keywords: [
      'Figma to Tailwind CSS design system',
      'UI/UX design tokens',
      'Tailwind CSS architecture',
      'frontend design system workflow',
    ],
    intro:
      'Most products start with a clean Figma file and slowly accumulate twelve shades of gray, inconsistent button heights, and mismatched font weights within three months of launch. Design drift happens when Figma variables and Tailwind CSS configuration live in two separate worlds.',
    sections: [
      {
        heading: '1. Define Semantic Tokens Before Building Components',
        paragraphs: [
          'Instead of scattering raw hex codes across dozens of JSX files, anchor your palette to a tight set of semantic roles: primary canvas, elevated surface, primary ink, muted body copy, and a single high-contrast accent color.',
          'Mapping these directly to CSS custom properties and tailwind.config.ts means both designers and developers speak the exact same vocabulary.',
        ],
      },
      {
        heading: '2. Use Fluid Type Scales With clamp()',
        paragraphs: [
          'Jumping abruptly between fixed desktop and mobile font sizes creates awkward intermediate layouts on tablets and small laptops. Pairing a geometric display typeface with CSS clamp() gives headlines smooth, editorial proportions across every screen width with zero media-query bloat.',
        ],
      },
      {
        heading: '3. Document States, Not Just Default Views',
        paragraphs: [
          'A design system is only production-ready when hover, focus-visible, active, disabled, loading, and empty states are specified once and reused everywhere. That single habit cuts frontend QA time in half while keeping accessibility rock solid.',
        ],
      },
    ],
    takeaway:
      'A tight token bridge between Figma and Tailwind CSS lets small teams ship with the visual discipline of a world-class design studio.',
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return insights.find((article) => article.slug === slug);
}
