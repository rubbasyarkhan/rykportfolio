'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import type { InsightArticle } from '@/data/insights';
import { TransitionLink } from '@/components/layout/PageTransition';

gsap.registerPlugin(ScrollTrigger);

interface InsightsViewProps {
  articles: InsightArticle[];
}

export default function InsightsView({ articles }: InsightsViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shrinkTriggerRef = useRef<HTMLElement>(null);
  const shrinkFrameRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(articles.map((a) => a.category)));
    return ['All', ...unique];
  }, [articles]);

  const featured = articles[0];
  const filteredArticles = useMemo(() => {
    if (activeCategory === 'All') return articles;
    return articles.filter((a) => a.category === activeCategory);
  }, [articles, activeCategory]);

  useEffect(() => {
    document.body.setAttribute('theme', 'black');

    const ctx = gsap.context(() => {
      if (shrinkTriggerRef.current && shrinkFrameRef.current) {
        gsap.fromTo(
          shrinkFrameRef.current,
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
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full bg-[#F1EFEB] text-[#0B0D10] font-sans">
      {/* 1. SHRINKING OBSIDIAN HERO WITH VISUAL FEATURED STORY */}
      <section
        ref={shrinkTriggerRef}
        data-color="black"
        className="w-full bg-[#F1EFEB] relative overflow-hidden"
      >
        <div
          ref={shrinkFrameRef}
          className="w-full min-h-[92vh] bg-[#0B0D10] text-white relative overflow-hidden flex flex-col justify-between px-6 sm:px-10 md:px-[6%] pt-36 sm:pt-44 pb-16 sm:pb-24 will-change-transform origin-center shadow-2xl"
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 20% 20%, rgba(245, 185, 66, 0.11) 0%, transparent 55%)',
            }}
          />

          <div className="max-w-7xl mx-auto w-full relative z-10">
            <h1 className="text-[clamp(3rem,8vw,7.2rem)] font-black tracking-tighter leading-[0.88] uppercase text-white mb-6 font-machina">
              Editorial <span className="text-[#F5B942]">Insights</span>
            </h1>
            <p className="text-xl sm:text-2xl text-zinc-300 leading-relaxed max-w-2xl">
              Field notes on Next.js engineering, 60fps GSAP motion, conversion UX, and scalable
              design systems.
            </p>
          </div>

          {featured && (
            <div className="max-w-7xl mx-auto w-full relative z-10 mt-14 pt-10 border-t border-white/15">
              <TransitionLink
                href={`/insights/${featured.slug}`}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div className="lg:col-span-5 aspect-[16/10] rounded-2xl overflow-hidden bg-zinc-900 relative border border-white/10">
                  <Image
                    src={featured.coverImage}
                    alt={featured.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover grayscale-[0.25] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                </div>

                <div className="lg:col-span-7 space-y-5">
                  <div className="flex flex-wrap items-center gap-4 text-sm sm:text-base font-medium text-zinc-400">
                    <span className="text-[#F5B942] font-semibold">{featured.category}</span>
                    <span>{featured.displayDate}</span>
                    <span>{featured.readTime}</span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl md:text-[2.6rem] font-black tracking-tight text-white group-hover:text-[#F5B942] transition-colors leading-[1.08] font-machina">
                    {featured.title}
                  </h2>

                  <p className="text-lg text-zinc-300 leading-relaxed">{featured.description}</p>

                  <div className="pt-2">
                    <span className="inline-flex items-center gap-3 pl-7 pr-2.5 py-2.5 rounded-full bg-[#F5B942] text-[#0B0D10] text-sm font-bold uppercase tracking-wider group-hover:bg-white transition-colors duration-300">
                      <span>Read Featured Story</span>
                      <span className="w-9 h-9 rounded-full bg-[#0B0D10] text-[#F5B942] flex items-center justify-center">
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </span>
                  </div>
                </div>
              </TransitionLink>
            </div>
          )}
        </div>
      </section>

      {/* 2. AWWWARDS MAGAZINE VISUAL ARCHIVE GRID */}
      <section
        data-color="white"
        className="max-w-7xl mx-auto px-6 sm:px-10 md:px-[5%] py-24 sm:py-32 !text-[#0B0D10]"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 pb-10 border-b border-black/15">
          <h2 className="text-[clamp(2.5rem,5.5vw,4.5rem)] font-black tracking-tighter uppercase leading-[0.9] text-[#0B0D10] font-machina">
            Latest Stories
          </h2>

          <div className="flex flex-wrap gap-3" role="tablist" aria-label="Filter articles">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-3 rounded-full text-sm sm:text-base font-semibold transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#0B0D10] text-[#F5B942]'
                      : 'bg-transparent text-[#454A54] border border-black/20 hover:border-[#0B0D10] hover:text-[#0B0D10]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual Editorial Magazine Cards (Matching WorkView.tsx Craft) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
          {filteredArticles.map((article) => (
            <TransitionLink
              key={article.slug}
              href={`/insights/${article.slug}`}
              className="group block"
            >
              <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl bg-zinc-900 relative mb-6">
                <Image
                  src={article.coverImage}
                  alt={article.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
              </div>

              <div className="border-t border-black/15 pt-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3 text-sm sm:text-base font-semibold">
                  <span className="text-[#9E6B08]">{article.category}</span>
                  <div className="flex items-center gap-4 text-[#454A54] font-normal">
                    <span>{article.displayDate}</span>
                    <span>{article.readTime}</span>
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-[#0B0D10] group-hover:text-[#9E6B08] transition-colors leading-tight font-machina">
                  {article.title}
                </h3>

                <p className="text-base sm:text-lg text-[#454A54] leading-relaxed">
                  {article.description}
                </p>

                <div className="pt-2 inline-flex items-center gap-2.5 text-base font-bold text-[#0B0D10] group-hover:text-[#9E6B08] transition-colors">
                  <span>Read Story</span>
                  <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            </TransitionLink>
          ))}
        </div>
      </section>
    </div>
  );
}
