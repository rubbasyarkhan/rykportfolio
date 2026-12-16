'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, Plus } from 'lucide-react';
import { TransitionLink } from '@/components/layout/PageTransition';

gsap.registerPlugin(ScrollTrigger);

export interface ServiceItem {
  number: string;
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

  useEffect(() => {
    document.body.setAttribute('theme', 'black');

    const ctx = gsap.context(() => {
      if (shrinkTriggerRef.current && shrinkCardRef.current) {
        gsap.fromTo(
          shrinkCardRef.current,
          { scale: 1, borderRadius: '0px' },
          {
            scale: 0.88,
            borderRadius: '44px',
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

      gsap.fromTo(
        '.service-band',
        { y: 40, opacity: 0.25 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.services-stack',
            start: 'top 85%',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full bg-[#F1EFEB] text-[#0B0D10] font-sans">
      {/* 1. SHRINKING OBSIDIAN HERO */}
      <section
        ref={shrinkTriggerRef}
        data-color="black"
        className="w-full bg-[#F1EFEB] relative overflow-hidden"
      >
        <div
          ref={shrinkCardRef}
          className="w-full min-h-[92vh] bg-[#0B0D10] text-white relative overflow-hidden flex flex-col justify-between px-6 sm:px-10 md:px-[6%] pt-36 sm:pt-44 pb-16 sm:pb-24 will-change-transform origin-center shadow-2xl"
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 80% 20%, rgba(245, 185, 66, 0.12) 0%, transparent 55%)',
            }}
          />

          <div className="max-w-7xl mx-auto w-full relative z-10">
            <h1 className="text-[clamp(3rem,8vw,7.2rem)] font-black tracking-tighter leading-[0.88] uppercase text-white mb-8 font-machina">
              I Solve Problems
              <br />
              Not Just <span className="text-[#F5B942]">Websites</span>
            </h1>

            <p className="text-xl sm:text-2xl md:text-[1.65rem] text-zinc-300 leading-relaxed max-w-3xl font-normal">
              I do not just make websites or generic software. I design and engineer custom AI
              software, automated business workflows, and complete digital products built around
              your exact problem.
            </p>

            <div className="mt-12 flex flex-wrap items-center gap-5">
              <a
                href="https://wa.me/923710290861?text=Hi%20Rubbas%2C%20I%27d%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-4 pl-8 pr-3 py-3 rounded-full bg-[#F5B942] text-[#0B0D10] font-bold text-sm sm:text-base uppercase tracking-wider hover:bg-white transition-colors duration-300"
              >
                <div className="masker relative h-[1.45rem] overflow-hidden">
                  <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                    Start on WhatsApp
                  </span>
                  <span className="absolute left-0 top-0 translate-y-full transition-transform duration-300 group-hover:translate-y-0">
                    Start on WhatsApp
                  </span>
                </div>
                <span className="w-10 h-10 rounded-full bg-[#0B0D10] text-[#F5B942] flex items-center justify-center">
                  <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>

              <TransitionLink
                href="/work"
                className="group inline-flex items-center gap-4 pl-8 pr-3 py-3 rounded-full bg-white/[0.06] border border-white/20 text-white font-bold text-sm sm:text-base uppercase tracking-wider hover:border-[#F5B942] hover:text-[#F5B942] transition-colors duration-300"
              >
                <div className="masker relative h-[1.45rem] overflow-hidden">
                  <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                    View Selected Work
                  </span>
                  <span className="absolute left-0 top-0 translate-y-full text-[#F5B942] transition-transform duration-300 group-hover:translate-y-0">
                    View Selected Work
                  </span>
                </div>
                <span className="w-10 h-10 rounded-full bg-white/10 group-hover:bg-[#F5B942] group-hover:text-[#0B0D10] flex items-center justify-center transition-colors duration-300">
                  <ArrowUpRight className="w-5 h-5" />
                </span>
              </TransitionLink>
            </div>
          </div>

          <div className="max-w-7xl mx-auto w-full relative z-10 mt-20 pt-10 border-t border-white/15 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <p className="text-2xl sm:text-3xl font-black text-[#F5B942] font-machina">
                Custom AI Software
              </p>
              <p className="text-base text-zinc-400 mt-2 leading-relaxed">
                AI agents, document pipelines, and workflow automation engineered for real ROI.
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-black text-white font-machina">
                Design to Production
              </p>
              <p className="text-base text-zinc-400 mt-2 leading-relaxed">
                One senior owner from problem discovery and Figma to live Next.js deployment.
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-black text-white font-machina">
                Direct Problem Solving
              </p>
              <p className="text-base text-zinc-400 mt-2 leading-relaxed">
                No waiting days for form replies. Direct WhatsApp collaboration across global timezones.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. AWWWARDS EDITORIAL STACKED SERVICE CHAPTERS */}
      <section
        data-color="white"
        className="max-w-7xl mx-auto px-6 sm:px-10 md:px-[5%] py-24 sm:py-32 !text-[#0B0D10]"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 pb-10 border-b border-black/15">
          <h2 className="text-[clamp(2.6rem,6vw,5rem)] font-black tracking-tighter uppercase leading-[0.9] text-[#0B0D10] font-machina">
            What We Can
            <br />
            Build Together
          </h2>
          <p className="text-lg sm:text-xl text-[#454A54] max-w-lg leading-relaxed">
            Every engagement is built around real business outcomes, faster load times, clearer user
            flows, and stronger conversion.
          </p>
        </div>

        <div className="services-stack space-y-8 sm:space-y-10">
          {services.map((service, idx) => {
            const isDark = idx % 2 === 1;
            return (
              <article
                key={service.title}
                className={`service-band group rounded-[2rem] p-8 sm:p-12 md:p-14 transition-all duration-500 border ${
                  isDark
                    ? 'bg-[#0B0D10] text-white border-white/10 hover:border-[#F5B942]/60'
                    : 'bg-white text-[#0B0D10] border-black/10 hover:border-[#0B0D10]/30 shadow-sm'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  {/* Left: Large Display Numeral + Title */}
                  <div className="lg:col-span-5">
                    <span
                      className={`block text-5xl sm:text-6xl font-black font-machina leading-none mb-5 ${
                        isDark ? 'text-[#F5B942]' : 'text-[#0B0D10]/15 group-hover:text-[#F5B942]'
                      } transition-colors duration-300`}
                    >
                      {service.number}
                    </span>
                    <h3 className="text-3xl sm:text-4xl font-black tracking-tight leading-[1.08] font-machina">
                      {service.title}
                    </h3>
                    <p
                      className={`mt-4 text-base font-semibold ${
                        isDark ? 'text-[#F5B942]' : 'text-[#9E6B08]'
                      }`}
                    >
                      {service.metric}
                    </p>
                  </div>

                  {/* Right: Generous Readable Copy + Deliverables + CTA */}
                  <div className="lg:col-span-7 flex flex-col justify-between gap-8">
                    <p
                      className={`text-lg sm:text-xl leading-relaxed ${
                        isDark ? 'text-zinc-300' : 'text-[#454A54]'
                      }`}
                    >
                      {service.summary}
                    </p>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className={`flex items-start gap-3 text-base leading-snug ${
                            isDark ? 'text-zinc-100' : 'text-[#0B0D10]'
                          }`}
                        >
                          <span
                            className={`w-6 h-6 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0 ${
                              isDark
                                ? 'bg-[#F5B942]/20 text-[#F5B942]'
                                : 'bg-[#0B0D10] text-[#F5B942]'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div
                      className={`pt-6 border-t flex items-center justify-between ${
                        isDark ? 'border-white/10' : 'border-black/10'
                      }`}
                    >
                      <TransitionLink
                        href="/contact"
                        className={`inline-flex items-center gap-3 px-7 py-3.5 rounded-full text-sm sm:text-base font-bold uppercase tracking-wider transition-colors duration-300 ${
                          isDark
                            ? 'bg-[#F5B942] text-[#0B0D10] hover:bg-white'
                            : 'bg-[#0B0D10] text-white hover:bg-[#F5B942] hover:text-[#0B0D10]'
                        }`}
                      >
                        <span>Discuss This Service</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </TransitionLink>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. CLEAN INTERACTIVE FAQ ACCORDION */}
      <section
        data-color="white"
        className="w-full bg-white/70 border-t border-black/10 py-24 sm:py-32 px-6 sm:px-10 md:px-[5%] !text-[#0B0D10]"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-[clamp(2.2rem,5vw,4rem)] font-black tracking-tight uppercase text-[#0B0D10] mb-12 font-machina">
            Frequently Asked Questions
          </h2>

          <div className="divide-y divide-black/15 border-t border-b border-black/15">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="py-7 sm:py-8">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-6 text-left cursor-pointer group"
                  >
                    <h3 className="text-xl sm:text-2xl font-bold text-[#0B0D10] group-hover:text-[#9E6B08] transition-colors">
                      {faq.question}
                    </h3>
                    <span
                      className={`w-11 h-11 rounded-full border border-black/20 flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                        isOpen
                          ? 'bg-[#0B0D10] text-[#F5B942] rotate-45 border-[#0B0D10]'
                          : 'bg-transparent text-[#0B0D10] group-hover:border-[#0B0D10]'
                      }`}
                    >
                      <Plus className="w-5 h-5" />
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100 mt-5' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-lg text-[#454A54] leading-relaxed pr-12">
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
