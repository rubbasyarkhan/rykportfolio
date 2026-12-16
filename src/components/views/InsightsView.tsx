'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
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
  const [spotlight, setSpotlight] = useState<{ slug: string | null; x: number; y: number }>({
    slug: null,
    x: 0,
    y: 0,
  });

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
      // Shrinking Featured Hero Section (scales smoothly from full-bleed -> rounded inset frame)
      if (shrinkTriggerRef.current && shrinkFrameRef.current) {
        gsap.fromTo(
          shrinkFrameRef.current,
          { scale: 1, borderRadius: '0px' },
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

  const handleMouseMove = (slug: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlight({
      slug,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div ref={containerRef} className="w-full bg-[#F1EFEB] text-[#0B0D10] font-sans">
      {/* ---------------------------------------------------- */}
      {/* 1. SHRINKING EDITORIAL HERO + FEATURED ARTICLE */}
      {/* ---------------------------------------------------- */}
      <section
        ref={shrinkTriggerRef}
        data-color="black"
        className="w-full bg-[#F1EFEB] relative overflow-hidden"
      >
        <div
          ref={shrinkFrameRef}
          className="w-full min-h-[88vh] bg-[#0B0D10] text-white relative overflow-hidden flex flex-col justify-between px-5 sm:px-8 md:px-[6%] pt-32 sm:pt-40 pb-14 sm:pb-20 will-change-transform origin-center shadow-2xl"
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 20% 25%, rgba(245, 185, 66, 0.1) 0%, transparent 55%)',
            }}
          />

          <div className="max-w-7xl mx-auto w-full relative z-10">
            <h1 className="text-[clamp(2.8rem,7.8vw,6.8rem)] font-black tracking-tighter leading-[0.88] uppercase text-white mb-6 font-machina">
              Insights &amp; <span className="text-[#F5B942]">Notes</span>
            </h1>
            <p className="text-lg sm:text-xl text-zinc-300 leading-relaxed max-w-2xl">
              Field notes on Next.js architecture, 60fps GSAP motion, conversion-focused UX, and
              scalable design systems.
            </p>
          </div>

          {/* Featured Story Card inside Shrinking Frame */}
          {featured && (
            <div className="max-w-7xl mx-auto w-full relative z-10 mt-14 pt-10 border-t border-white/10">
              <TransitionLink
                href={`/insights/${featured.slug}`}
                className="group block rounded-3xl bg-white/[0.04] border border-white/10 hover:border-[#F5B942] p-7 sm:p-10 transition-all duration-500"
              >
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                  <div className="max-w-3xl">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-400 mb-4">
                      <span className="text-[#F5B942]">{featured.category}</span>
                      <span>&bull;</span>
                      <span>{featured.publishedAt}</span>
                      <span>&bull;</span>
                      <span>{featured.readTime}</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white group-hover:text-[#F5B942] transition-colors leading-tight mb-4">
                      {featured.title}
                    </h2>
                    <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
                      {featured.description}
                    </p>
                  </div>

                  <div className="flex-shrink-0">
                    <span className="inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#F5B942] text-[#0B0D10] text-xs sm:text-sm font-bold uppercase tracking-wider group-hover:bg-white transition-colors duration-300">
                      <span>Read Feature</span>
                      <span className="w-8 h-8 rounded-full bg-[#0B0D10] text-[#F5B942] flex items-center justify-center">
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

      {/* ---------------------------------------------------- */}
      {/* 2. FILTERABLE ARTICLES GRID */}
      {/* ---------------------------------------------------- */}
      <section
        data-color="white"
        className="max-w-7xl mx-auto px-5 sm:px-8 md:px-[5%] py-20 sm:py-28 !text-[#0B0D10]"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 pb-8 border-b border-black/10">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight uppercase text-[#0B0D10] font-machina">
            All Articles
          </h2>

          {/* Interactive Category Filter */}
          <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Filter articles">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#0B0D10] text-[#F5B942] shadow-sm'
                      : 'bg-white text-[#5E636E] border border-black/10 hover:border-[#0B0D10] hover:text-[#0B0D10]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="divide-y divide-black/15 border-b border-black/15">
          {filteredArticles.map((article) => {
            const isHovered = spotlight.slug === article.slug;
            return (
              <TransitionLink
                key={article.slug}
                href={`/insights/${article.slug}`}
                onMouseMove={(e: React.MouseEvent<HTMLAnchorElement>) =>
                  handleMouseMove(article.slug, e)
                }
                onMouseLeave={() => setSpotlight({ slug: null, x: 0, y: 0 })}
                className="group relative block overflow-hidden py-9 sm:py-12 px-3 sm:px-6 -mx-3 sm:-mx-6 rounded-2xl transition-colors duration-500 hover:bg-white/75"
              >
                {/* Animated Gold Sweep Underline */}
                <span className="pointer-events-none absolute left-0 bottom-0 h-[2px] w-full bg-[#F5B942] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out" />

                <div
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    opacity: isHovered ? 1 : 0,
                    background: `radial-gradient(460px circle at ${spotlight.x}px ${spotlight.y}px, rgba(245, 185, 66, 0.12), transparent 65%)`,
                  }}
                />

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-center">
                  {/* Left: Meta & Category */}
                  <div className="lg:col-span-3 flex flex-row lg:flex-col items-center lg:items-start justify-between gap-2">
                    <span className="text-xs sm:text-sm font-mono font-semibold text-[#B87D0B]">
                      {article.category}
                    </span>
                    <span className="text-xs font-mono text-[#5E636E]">
                      {article.publishedAt} &bull; {article.readTime}
                    </span>
                  </div>

                  {/* Center: Bold Editorial Title & Summary */}
                  <div className="lg:col-span-7 transition-transform duration-300 group-hover:translate-x-2">
                    <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-[#0B0D10] group-hover:text-[#0B0D10] leading-snug mb-2.5">
                      {article.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#5E636E] leading-relaxed max-w-2xl">
                      {article.description}
                    </p>
                  </div>

                  {/* Right: Circular Arrow Orb */}
                  <div className="lg:col-span-2 flex lg:justify-end items-center gap-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#0B0D10] lg:hidden">
                      Read Article
                    </span>
                    <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-black/20 bg-transparent text-[#0B0D10] group-hover:bg-[#0B0D10] group-hover:border-[#0B0D10] group-hover:text-[#F5B942] flex items-center justify-center transition-all duration-300">
                      <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </TransitionLink>
            );
          })}
        </div>
      </section>
    </div>
  );
}
