'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';

const STORIES = [
  {
    id: 'nextjs-performance',
    tag: 'Web Engineering',
    title: 'Shipping Sub-50ms App Router Platforms at Scale',
    summary: 'How partial prefetching, edge caching, and strict TypeScript contracts keep conversion fast.',
    href: '#contact',
    variant: 'photo' as const,
  },
  {
    id: 'production-agents',
    tag: 'AI Systems',
    title: 'Designing Deterministic RAG & Tool-Calling Agents',
    summary: 'Patterns we use to keep enterprise AI assistants accurate, auditable, and production-safe.',
    href: '#contact',
    variant: 'highlight' as const,
  },
  {
    id: 'technical-seo',
    tag: 'SEO Architecture',
    title: 'Programmatic SEO for Modern JavaScript Apps',
    summary: 'Structuring schema markup, Core Web Vitals, and dynamic metadata for compounding organic growth.',
    href: '#contact',
    variant: 'matrix' as const,
  },
];

export default function Research() {
  return (
    <section className="relative z-20 w-full overflow-hidden bg-[#FAF8F2] dark:bg-[#0D0D0D] text-[#0A0A0A] dark:text-[#F0EDE4] py-20 sm:py-24 px-4 sm:px-6 border-t border-[#0A0A0A]/10 dark:border-[#414141]/55 transition-colors duration-300">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index="08"
          eyebrow="Insights & Architecture"
          align="center"
          title={
            <>
              Research &amp; <span className="text-[#414141] dark:text-[#E9CA32]">engineering notes.</span>
            </>
          }
          description="Field notes from our engineering and growth pods across Web, AI, Mobile, and SEO."
        />

        <div data-aos="fade-up" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STORIES.map((story) => (
            <Link
              key={story.id}
              href={story.href}
              className="group flex flex-col focus:outline-none"
            >
              {/* Brand-Palette Visual Card */}
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-[#0A0A0A]/12 dark:border-[#414141]/60 shadow-sm transition-transform duration-300 group-hover:-translate-y-1">
                {story.variant === 'photo' && (
                  <>
                    <Image
                      src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80"
                      alt={story.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-[#0A0A0A]/20 to-transparent" />
                  </>
                )}

                {story.variant === 'highlight' && (
                  <div className="flex h-full w-full flex-col justify-end bg-[#E9CA32] p-6 text-[#0A0A0A]">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#0A0A0A]/70 mb-2">
                      Architecture Brief
                    </span>
                    <span className="text-2xl sm:text-[26px] font-semibold tracking-tight leading-[1.08]">
                      AI Agents Built for Real Workloads
                    </span>
                  </div>
                )}

                {story.variant === 'matrix' && (
                  <div className="flex h-full w-full items-center justify-center bg-[#0A0A0A] p-6">
                    <svg viewBox="0 0 180 180" className="h-32 w-32" aria-hidden="true">
                      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => {
                        const rad = (deg * Math.PI) / 180;
                        const cx = 90 + Math.cos(rad) * 46;
                        const cy = 90 + Math.sin(rad) * 46;
                        return (
                          <circle
                            key={deg}
                            cx={cx}
                            cy={cy}
                            r="12"
                            fill={idx % 2 === 0 ? '#E9CA32' : '#F0EDE4'}
                          />
                        );
                      })}
                      <circle cx="90" cy="90" r="10" fill="#292929" />
                    </svg>
                  </div>
                )}

                <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#0A0A0A]/75 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#F0EDE4] backdrop-blur-md">
                  {story.tag}
                </span>
              </div>

              <div className="mt-4 flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-semibold tracking-tight text-[#0A0A0A] dark:text-[#F0EDE4] group-hover:text-[#414141] dark:group-hover:text-[#E9CA32] transition-colors">
                    {story.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#414141] dark:text-[#F0EDE4]/65">
                    {story.summary}
                  </p>
                </div>
                <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#414141] dark:text-[#E9CA32] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
