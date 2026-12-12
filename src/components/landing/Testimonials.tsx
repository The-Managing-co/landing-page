'use client';

import React from 'react';
import Image from 'next/image';
import { Star } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';

interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  avatar: string;
  content: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'darrell',
    name: 'Darrell Steward',
    role: 'VP Engineering, FinCore',
    avatar:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=140&h=140&q=80',
    content:
      'The Managing Co. shipped our Next.js platform and internal AI triage agent in under five weeks. Cleanest codebase our team has inherited.',
  },
  {
    id: 'arlene',
    name: 'Arlene McCoy',
    role: 'Head of Product, Kinetix',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=140&h=140&q=80',
    content:
      'Our mobile retention jumped 38% after their React Native redesign. Every sprint demo shipped on schedule without surprises.',
  },
  {
    id: 'guy',
    name: 'Guy Hawkins',
    role: 'Founder, Veloce Cloud',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=140&h=140&q=80',
    content:
      'Their technical SEO overhaul and Core Web Vitals optimization turned organic search into our #1 acquisition channel within one quarter.',
  },
  {
    id: 'esther',
    name: 'Esther Howard',
    role: 'COO, Atlas Logistics',
    avatar:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=140&h=140&q=80',
    content:
      'Instead of bloated slide decks, The Managing Co. delivered working prototypes in week one and full production automation by week four.',
  },
  {
    id: 'albert',
    name: 'Albert Flores',
    role: 'CTO, Northstar AI',
    avatar:
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=140&h=140&q=80',
    content:
      'Rare combination of crisp UI taste and deep systems engineering. Their RAG pipeline handles 50k+ weekly queries seamlessly.',
  },
  {
    id: 'devon',
    name: 'Devon Lane',
    role: 'Director of Growth, Verve',
    avatar:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=140&h=140&q=80',
    content:
      'Transparent communication, grid-sharp execution, and measurable ROI across web, mobile, and SEO. Truly a high-trust partner.',
  },
];

export default function Testimonials() {
  return (
    <section className="relative z-20 w-full overflow-hidden bg-white dark:bg-[#0A0A0A] text-[#0A0A0A] dark:text-[#F0EDE4] py-20 sm:py-24 px-4 sm:px-6 transition-colors duration-300">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index="05"
          eyebrow="Client Proof"
          align="center"
          title={
            <>
              Trusted by founders <br className="hidden sm:block" />
              &amp; <span className="text-[#414141] dark:text-[#E9CA32]">product leaders.</span>
            </>
          }
          description="What teams across Web, AI, Mobile, and SEO engagements say about shipping with The Managing Co."
        />

        {/* Uniform 3x2 Hairline-Joined Testimonials Grid */}
        <div
          data-aos="fade-up"
          className="overflow-hidden rounded-2xl border border-[#0A0A0A]/12 dark:border-[#414141]/60 grid grid-cols-1 md:grid-cols-3 bg-[#0A0A0A]/10 dark:bg-[#414141]/55 gap-px"
        >
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between bg-white dark:bg-[#0D0D0D] p-6 sm:p-7 transition-colors hover:bg-[#FAF8F2] dark:hover:bg-[#141414]"
            >
              <div>
                <div className="mb-4 flex items-center gap-0.5 text-[#0A0A0A] dark:text-[#E9CA32]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#414141] dark:text-[#F0EDE4]/80">
                  &ldquo;{item.content}&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3 pt-4 border-t border-[#0A0A0A]/8 dark:border-white/10">
                <Image
                  src={item.avatar}
                  alt={item.name}
                  width={36}
                  height={36}
                  className="h-9 w-9 rounded-full object-cover ring-1 ring-[#0A0A0A]/10 dark:ring-white/15"
                />
                <div>
                  <h3 className="text-xs sm:text-sm font-semibold text-[#0A0A0A] dark:text-[#F0EDE4]">
                    {item.name}
                  </h3>
                  <p className="text-[11px] text-[#414141] dark:text-[#F0EDE4]/55">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
