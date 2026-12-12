'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Heart, Search, ArrowUpRight } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';

interface WorkProject {
  id: string;
  title: string;
  category: string;
  outcome: string;
  leadName: string;
  leadAvatar: string;
  type: 'ai-web' | 'mobile' | 'seo-saas';
}

const PROJECTS: WorkProject[] = [
  {
    id: 'fincore-ai',
    title: 'FinCore AI Workspace',
    category: 'Web & AI Agents',
    outcome: '−62% Support Load',
    leadName: 'Aarav Mehta',
    leadAvatar:
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=120&h=120&q=80',
    type: 'ai-web',
  },
  {
    id: 'kinetix-mobile',
    title: 'Kinetix Wealth App',
    category: 'iOS & Android Mobile',
    outcome: '4.9★ App Store',
    leadName: 'Elena Vance',
    leadAvatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80',
    type: 'mobile',
  },
  {
    id: 'veloce-growth',
    title: 'Veloce Cloud SEO',
    category: 'Next.js & Technical SEO',
    outcome: '+240% Organic MRR',
    leadName: 'Marcus Reid',
    leadAvatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80',
    type: 'seo-saas',
  },
];

export default function Work() {
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState('');

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filtered = PROJECTS.filter((project) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      project.title.toLowerCase().includes(q) ||
      project.category.toLowerCase().includes(q) ||
      project.outcome.toLowerCase().includes(q)
    );
  });

  return (
    <section
      id="work"
      className="relative z-20 w-full overflow-hidden bg-[#FAF8F2] dark:bg-[#0D0D0D] text-[#0A0A0A] dark:text-[#F0EDE4] py-20 sm:py-24 px-4 sm:px-6 border-y border-[#0A0A0A]/10 dark:border-[#414141]/55 transition-colors duration-300"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="flex-1">
            <SectionHeader
              index="04"
              eyebrow="Selected Work"
              title={
                <>
                  Built by <span className="text-[#414141] dark:text-[#E9CA32]">The Managing Co.</span>
                </>
              }
            />
          </div>

          {/* Search Pill */}
          <div className="flex items-center justify-between rounded-full border border-[#0A0A0A]/15 dark:border-[#414141] bg-white dark:bg-[#141414] px-4 py-2 w-full sm:w-64 shadow-sm md:mb-10">
            <input
              type="text"
              placeholder="Filter projects (AI, Mobile, SEO)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent text-xs text-[#0A0A0A] dark:text-[#F0EDE4] placeholder-[#414141]/60 dark:placeholder-[#F0EDE4]/40 outline-none"
            />
            <Search className="h-3.5 w-3.5 shrink-0 text-[#414141] dark:text-[#F0EDE4]/60 ml-2" />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[#0A0A0A]/10 dark:border-[#414141]/60 bg-white dark:bg-[#141414] p-10 text-center text-sm text-[#414141] dark:text-[#F0EDE4]/65">
            No case studies matched &ldquo;{searchQuery}&rdquo;. Try clearing the filter.
          </div>
        ) : (
          <div data-aos="fade-up" className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {filtered.map((project) => (
              <div
                key={project.id}
                className="group relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-2xl border border-[#0A0A0A]/12 dark:border-[#414141]/60 bg-white dark:bg-[#141414] shadow-sm hover:shadow-xl transition-all duration-300"
              >
                {/* Top Badges */}
                <div className="relative z-10 flex items-center justify-between p-4 sm:p-5">
                  <button
                    type="button"
                    onClick={() => toggleFavorite(project.id)}
                    aria-label={`Bookmark ${project.title}`}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#0A0A0A]/10 dark:border-white/15 bg-white/90 dark:bg-[#0A0A0A]/80 backdrop-blur-md transition-colors cursor-pointer"
                  >
                    <Heart
                      className={`h-3.5 w-3.5 transition-colors ${
                        favorites[project.id]
                          ? 'fill-[#E9CA32] text-[#E9CA32]'
                          : 'text-[#414141] dark:text-[#F0EDE4]/70'
                      }`}
                    />
                  </button>

                  <span className="rounded-full border border-[#0A0A0A]/10 dark:border-[#E9CA32]/30 bg-[#FAF8F2] dark:bg-[#0A0A0A]/85 px-3 py-1 font-mono text-[10px] font-medium text-[#0A0A0A] dark:text-[#E9CA32]">
                    {project.outcome}
                  </span>
                </div>

                {/* Middle Interactive-Style Architectural Mockup */}
                <div className="relative mx-4 my-2 flex-1 flex items-center justify-center">
                  {project.type === 'ai-web' && (
                    <div className="w-full rounded-xl bg-[#0A0A0A] p-4 text-[#F0EDE4] border border-[#414141]/50 shadow-lg">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="font-mono text-[10px] text-[#E9CA32]">AGENT PIPELINE</span>
                        <span className="h-2 w-2 rounded-full bg-[#E9CA32]" />
                      </div>
                      <div className="space-y-2">
                        <div className="h-2 w-4/5 rounded bg-[#292929]" />
                        <div className="h-2 w-3/5 rounded bg-[#414141]" />
                      </div>
                      <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px]">
                        <span className="text-[#F0EDE4]/60">Latency</span>
                        <span className="text-[#E9CA32]">38ms</span>
                      </div>
                    </div>
                  )}

                  {project.type === 'mobile' && (
                    <div className="grid w-full grid-cols-2 gap-2.5">
                      <div className="rounded-xl border border-[#0A0A0A]/10 dark:border-white/10 bg-[#0A0A0A] p-3 text-[#F0EDE4]">
                        <div className="mb-2 h-14 rounded-lg bg-[#E9CA32] p-2 flex items-end">
                          <span className="font-mono text-[9px] font-semibold text-[#0A0A0A]">
                            KINETIX
                          </span>
                        </div>
                        <div className="h-1.5 w-10 rounded bg-[#414141]" />
                      </div>
                      <div className="rounded-xl border border-[#0A0A0A]/10 dark:border-white/10 bg-[#FAF8F2] dark:bg-[#1E1E1E] p-3 flex flex-col justify-between">
                        <div className="relative h-14 overflow-hidden rounded-lg">
                          <Image
                            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=80"
                            alt="Mobile analytics screen"
                            fill
                            className="object-cover"
                            sizes="150px"
                          />
                        </div>
                        <span className="mt-2 block rounded bg-[#0A0A0A] dark:bg-[#E9CA32] py-1 text-center font-mono text-[9px] font-medium text-[#F0EDE4] dark:text-[#0A0A0A]">
                          Synced
                        </span>
                      </div>
                    </div>
                  )}

                  {project.type === 'seo-saas' && (
                    <div className="w-full rounded-xl border border-[#0A0A0A]/10 dark:border-white/10 bg-[#FAF8F2] dark:bg-[#1B1B1B] p-4">
                      <div className="mb-3 flex items-center justify-between border-b border-[#0A0A0A]/10 dark:border-white/10 pb-2">
                        <span className="font-mono text-[10px] font-semibold text-[#0A0A0A] dark:text-[#F0EDE4]">
                          Organic Index
                        </span>
                        <span className="font-mono text-[10px] font-semibold text-[#0A0A0A] dark:text-[#E9CA32]">
                          +240%
                        </span>
                      </div>
                      <div className="flex items-end gap-1.5 h-12">
                        {[35, 48, 52, 68, 82, 100].map((heightPct, idx) => (
                          <div
                            key={idx}
                            className={`flex-1 rounded-sm ${
                              idx === 5
                                ? 'bg-[#E9CA32]'
                                : 'bg-[#0A0A0A]/20 dark:bg-[#414141]'
                            }`}
                            style={{ height: `${heightPct}%` }}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom Title & Lead Row */}
                <div className="relative z-10 border-t border-[#0A0A0A]/10 dark:border-[#414141]/55 bg-white dark:bg-[#111111] p-4 sm:p-5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Image
                      src={project.leadAvatar}
                      alt={project.leadName}
                      width={32}
                      height={32}
                      className="h-8 w-8 rounded-full object-cover ring-1 ring-[#0A0A0A]/10 dark:ring-white/15"
                    />
                    <div>
                      <h3 className="text-xs sm:text-sm font-semibold text-[#0A0A0A] dark:text-[#F0EDE4]">
                        {project.title}
                      </h3>
                      <p className="text-[11px] text-[#414141] dark:text-[#F0EDE4]/55">
                        {project.category}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#414141] dark:text-[#E9CA32] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
