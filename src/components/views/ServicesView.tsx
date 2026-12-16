'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, Plus } from 'lucide-react';
import { TransitionLink } from '@/components/layout/PageTransition';

gsap.registerPlugin(ScrollTrigger);

export interface ServiceItem {
  title: string;
  summary: string;
  deliverables: string[];
  metric: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

interface ServicesViewProps {
  services: ServiceItem[];
  faqs: FaqItem[];
}

export default function ServicesView({ services, faqs }: ServicesViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shrinkCardRef = useRef<HTMLDivElement>(null);
  const shrinkTriggerRef = useRef<HTMLElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [spotlight, setSpotlight] = useState<{ idx: number | null; x: number; y: number }>({
    idx: null,
    x: 0,
    y: 0,
  });

  useEffect(() => {
    document.body.setAttribute('theme', 'black');

    const ctx = gsap.context(() => {
      // 1. Shrinking Section (full-bleed -> scaled rounded architectural frame on scroll)
      if (shrinkTriggerRef.current && shrinkCardRef.current) {
        gsap.fromTo(
          shrinkCardRef.current,
          {
            scale: 1,
            borderRadius: '0px',
          },
          {
            scale: 0.88,
            borderRadius: '40px',
            ease: 'none',
            scrollTrigger: {
              trigger: shrinkTriggerRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      }

      // 2. Dynamic body theme switching per section
      const sections = document.querySelectorAll<HTMLElement>('section[data-color]');
      sections.forEach((sec) => {
        ScrollTrigger.create({
          trigger: sec,
          start: 'top 45%',
          end: 'bottom 45%',
          onEnter: () => {
            const theme = sec.getAttribute('data-color');
            if (theme) document.body.setAttribute('theme', theme);
          },
          onEnterBack: () => {
            const theme = sec.getAttribute('data-color');
            if (theme) document.body.setAttribute('theme', theme);
          },
        });
      });

      // 3. Staggered card entrance (keeps opacity readable if scrolled quickly)
      gsap.fromTo(
        '.service-card',
        { y: 36, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.services-grid',
            start: 'top 85%',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleCardMouseMove = (idx: number, e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlight({
      idx,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div ref={containerRef} className="w-full bg-[#F1EFEB] text-[#0B0D10] font-sans">
      {/* ---------------------------------------------------- */}
      {/* 1. SHRINKING HERO SECTION (Obsidian -> Scales Down on Scroll) */}
      {/* ---------------------------------------------------- */}
      <section
        ref={shrinkTriggerRef}
        data-color="black"
        className="w-full bg-[#F1EFEB] relative overflow-hidden"
      >
        <div
          ref={shrinkCardRef}
          className="w-full min-h-[92vh] bg-[#0B0D10] text-white relative overflow-hidden flex flex-col justify-between px-5 sm:px-8 md:px-[6%] pt-32 sm:pt-40 pb-14 sm:pb-20 will-change-transform origin-center shadow-2xl"
        >
          {/* Ambient Golden Backlight */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 78% 22%, rgba(245, 185, 66, 0.11) 0%, transparent 55%)',
            }}
          />

          <div className="max-w-7xl mx-auto w-full relative z-10">
            <h1 className="text-[clamp(2.8rem,7.8vw,6.8rem)] font-black tracking-tighter leading-[0.88] uppercase text-white mb-7 font-machina">
              Complete Digital
              <br />
              Product <span className="text-[#F5B942]">Solutions</span>
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-zinc-300 leading-relaxed max-w-3xl">
              I don&apos;t only make software — I design and engineer the complete solution to your
              problem. Based in Karachi, Pakistan and partnering with startups, agencies, and
              founders worldwide.
            </p>

            {/* Magnetic Rolling Pill CTAs (matching ContactView aesthetic) */}
            <div className="mt-10 sm:mt-12 flex flex-wrap items-center gap-4">
              <a
                href="https://wa.me/923710290861?text=Hi%20Rubbas%2C%20I%27d%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 pl-7 pr-2.5 py-2.5 rounded-full bg-[#F5B942] text-[#0B0D10] font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-white transition-colors duration-300"
              >
                <div className="masker relative h-[1.25rem] overflow-hidden">
                  <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                    Start on WhatsApp
                  </span>
                  <span className="absolute left-0 top-0 translate-y-full transition-transform duration-300 group-hover:translate-y-0">
                    Start on WhatsApp
                  </span>
                </div>
                <span className="w-9 h-9 rounded-full bg-[#0B0D10] text-[#F5B942] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>

              <TransitionLink
                href="/work"
                className="group inline-flex items-center gap-3 pl-7 pr-2.5 py-2.5 rounded-full bg-white/[0.06] border border-white/15 text-white font-bold text-xs sm:text-sm uppercase tracking-wider hover:border-[#F5B942] hover:text-[#F5B942] transition-colors duration-300"
              >
                <div className="masker relative h-[1.25rem] overflow-hidden">
                  <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                    Explore Case Studies
                  </span>
                  <span className="absolute left-0 top-0 translate-y-full text-[#F5B942] transition-transform duration-300 group-hover:translate-y-0">
                    Explore Case Studies
                  </span>
                </div>
                <span className="w-9 h-9 rounded-full bg-white/10 group-hover:bg-[#F5B942] group-hover:text-[#0B0D10] flex items-center justify-center transition-colors duration-300">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </TransitionLink>
            </div>
          </div>

          {/* Bottom Proof Bar inside Shrinking Frame */}
          <div className="max-w-7xl mx-auto w-full relative z-10 mt-16 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <p className="text-2xl sm:text-3xl font-black text-white font-machina">Design + Code</p>
              <p className="text-sm text-zinc-400 mt-1">
                One senior owner from Figma architecture to production deploy.
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-black text-[#F5B942] font-machina">60fps + SEO</p>
              <p className="text-sm text-zinc-400 mt-1">
                Fluid GSAP motion paired with fast Core Web Vitals &amp; SSR.
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-black text-white font-machina">Zero Friction</p>
              <p className="text-sm text-zinc-400 mt-1">
                Direct WhatsApp &amp; async updates across PKT, EU, UAE, and US timezones.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* 2. EDITORIAL INTERACTIVE SERVICE ROWS */}
      {/* ---------------------------------------------------- */}
      <section
        data-color="white"
        className="max-w-7xl mx-auto px-5 sm:px-8 md:px-[5%] py-20 sm:py-28 !text-[#0B0D10]"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-8 border-b border-black/15">
          <h2 className="text-[clamp(2.2rem,5.5vw,4.5rem)] font-black tracking-tighter uppercase leading-[0.92] text-[#0B0D10] font-machina">
            What We Can
            <br />
            Build Together
          </h2>
          <p className="text-base sm:text-lg text-[#5E636E] max-w-md leading-relaxed">
            Every engagement is structured around measurable product outcomes — faster load times,
            clearer UX, and higher conversion.
          </p>
        </div>

        <div className="services-grid divide-y divide-black/15 border-b border-black/15">
          {services.map((service, idx) => {
            const isHovered = spotlight.idx === idx;
            return (
              <article
                key={service.title}
                onMouseMove={(e) => handleCardMouseMove(idx, e)}
                onMouseLeave={() => setSpotlight({ idx: null, x: 0, y: 0 })}
                className="service-card group relative overflow-hidden py-10 sm:py-14 px-3 sm:px-6 -mx-3 sm:-mx-6 rounded-2xl transition-colors duration-500 hover:bg-white/75"
              >
                {/* Animated Gold Sweep Underline */}
                <span className="pointer-events-none absolute left-0 bottom-0 h-[2px] w-full bg-[#F5B942] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out" />

                {/* Subtle Cursor-Tracking Spotlight */}
                <div
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    opacity: isHovered ? 1 : 0,
                    background: `radial-gradient(480px circle at ${spotlight.x}px ${spotlight.y}px, rgba(245, 185, 66, 0.12), transparent 65%)`,
                  }}
                />

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                  {/* Left: Service Title & Timeline */}
                  <div className="lg:col-span-4 transition-transform duration-300 group-hover:translate-x-1.5">
                    <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-[#0B0D10] leading-tight">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-xs sm:text-sm font-mono text-[#B87D0B] font-semibold">
                      {service.metric}
                    </p>
                  </div>

                  {/* Center: Description + 2-Col Deliverables */}
                  <div className="lg:col-span-6 space-y-5">
                    <p className="text-base sm:text-lg text-[#5E636E] leading-relaxed">
                      {service.summary}
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-1">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#0B0D10]/85"
                        >
                          <Check className="w-4 h-4 text-[#B87D0B] mt-0.5 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right: Magnetic Action Orb */}
                  <div className="lg:col-span-2 flex lg:justify-end items-center pt-2 lg:pt-1">
                    <TransitionLink
                      href="/contact"
                      aria-label={`Start ${service.title} project`}
                      className="inline-flex items-center gap-3 lg:flex-col lg:items-end"
                    >
                      <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-black/20 bg-transparent text-[#0B0D10] group-hover:bg-[#0B0D10] group-hover:border-[#0B0D10] group-hover:text-[#F5B942] flex items-center justify-center transition-all duration-300">
                        <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#0B0D10] lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300">
                        Start Project
                      </span>
                    </TransitionLink>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* 3. INTERACTIVE FAQ ACCORDION */}
      {/* ---------------------------------------------------- */}
      <section
        data-color="white"
        className="w-full bg-white/60 border-t border-black/10 py-20 sm:py-28 px-5 sm:px-8 md:px-[5%] !text-[#0B0D10]"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase text-[#0B0D10] mb-12 font-machina">
            Frequently Asked Questions
          </h2>

          <div className="divide-y divide-black/10 border-t border-b border-black/10">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="py-6 sm:py-7">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-6 text-left cursor-pointer group"
                  >
                    <h3 className="text-lg sm:text-xl font-bold text-[#0B0D10] group-hover:text-[#B87D0B] transition-colors">
                      {faq.question}
                    </h3>
                    <span
                      className={`w-9 h-9 rounded-full border border-black/15 flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                        isOpen
                          ? 'bg-[#0B0D10] text-[#F5B942] rotate-45 border-[#0B0D10]'
                          : 'bg-transparent text-[#0B0D10] group-hover:border-[#0B0D10]'
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-base text-[#5E636E] leading-relaxed pr-10">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
