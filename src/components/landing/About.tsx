'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Layers, ShieldCheck, Cpu } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';

const PARTNERS = ['Vercel', 'OpenAI', 'Linear', 'Supabase', 'Stripe', 'Cloudflare'];

const PILLARS = [
  {
    code: '/01',
    title: 'Dedicated Senior Pods',
    description: 'Work directly with principal engineers, AI architects, and product designers — zero handoffs.',
    icon: Layers,
    accent: true,
  },
  {
    code: '/02',
    title: 'Production-First Code',
    description: 'Type-safe architectures, automated QA, and observable APIs engineered for enterprise reliability.',
    icon: ShieldCheck,
    accent: false,
  },
  {
    code: '/03',
    title: 'AI-Native Workflows',
    description: 'Every web, mobile, and SEO system is structured to integrate autonomous agents seamlessly.',
    icon: Cpu,
    accent: false,
  },
];

const TEAM_AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80',
];

export default function About() {
  return (
    <section
      id="about"
      className="relative z-20 w-full overflow-hidden bg-white dark:bg-[#0A0A0A] text-[#0A0A0A] dark:text-[#F0EDE4] pt-10 sm:pt-14 pb-20 sm:pb-24 px-4 sm:px-6 transition-colors duration-300"
    >
      <div className="mx-auto max-w-6xl">
        {/* Partner Ecosystem Strip */}
        <div className="mb-14 sm:mb-16 border-b border-[#0A0A0A]/10 dark:border-[#414141]/55 pb-7">
          <p className="mb-5 text-center font-mono text-[10px] uppercase tracking-[0.22em] text-[#414141] dark:text-[#F0EDE4]/50">
            Built on modern infrastructure ecosystems
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 items-center text-center">
            {PARTNERS.map((partner) => (
              <span
                key={partner}
                className="text-xs sm:text-sm font-medium tracking-tight text-[#414141]/75 hover:text-[#0A0A0A] dark:text-[#F0EDE4]/50 dark:hover:text-[#F0EDE4] transition-colors"
              >
                {partner}
              </span>
            ))}
          </div>
        </div>

        {/* Centered Editorial Heading */}
        <SectionHeader
          index="01"
          eyebrow="About Us"
          align="center"
          title={
            <>
              An engineering &amp; AI studio <br className="hidden sm:block" />
              building <span className="text-[#414141] dark:text-[#E9CA32]">faster, adaptive systems</span>
            </>
          }
          description="We combine product design, full-stack engineering, AI orchestration, and technical SEO into one cohesive delivery partner."
        />

        {/* 3-Column Bento Grid */}
        <div data-aos="fade-up" className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {/* Card 1: Photo + Metric */}
          <div className="relative min-h-[340px] overflow-hidden rounded-2xl border border-[#0A0A0A]/10 dark:border-[#414141]/60 bg-[#292929] p-5 flex flex-col justify-between">
            <Image
              src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80"
              alt="Engineering leadership"
              fill
              className="object-cover object-top opacity-85"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/30 to-[#0A0A0A]/20" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F0EDE4]/85">
                Global Delivery
              </span>
              <span className="h-2 w-2 rounded-full bg-[#E9CA32]" />
            </div>

            <div className="relative z-10 rounded-xl border border-[#0A0A0A]/10 dark:border-white/15 bg-white/95 dark:bg-[#141414]/95 p-4 backdrop-blur-md">
              <div className="font-mono text-3xl font-semibold tracking-tight text-[#0A0A0A] dark:text-[#E9CA32]">
                120+
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#414141] dark:text-[#F0EDE4]/70">
                Digital products, AI pipelines, and high-growth web platforms launched.
              </p>
            </div>
          </div>

          {/* Card 2: Senior-Led Delivery & Team Quote */}
          <div className="min-h-[340px] rounded-2xl border border-[#0A0A0A]/10 dark:border-[#414141]/60 bg-[#FAF8F2] dark:bg-[#141414] p-6 flex flex-col justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#414141] dark:text-[#F0EDE4]/55">
                On-Schedule Execution
              </p>
              <div className="mt-2 font-mono text-4xl font-semibold tracking-tight text-[#0A0A0A] dark:text-[#F0EDE4]">
                99.4%
              </div>
            </div>

            <div>
              <div className="mb-4 flex -space-x-2">
                {TEAM_AVATARS.map((src, idx) => (
                  <Image
                    key={idx}
                    src={src}
                    alt={`Team specialist ${idx + 1}`}
                    width={36}
                    height={36}
                    className="h-9 w-9 rounded-full object-cover ring-2 ring-[#FAF8F2] dark:ring-[#141414]"
                  />
                ))}
              </div>
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#414141] dark:text-[#F0EDE4]/75">
                &ldquo;Their AI workflow and web architecture cut our launch cycle in half without sacrificing code quality.&rdquo;
              </p>
            </div>
          </div>

          {/* Card 3: Brand Yellow Metric Card + Dark Pill */}
          <div className="flex min-h-[340px] flex-col gap-4">
            <div className="flex-1 rounded-2xl bg-[#E9CA32] p-6 text-[#0A0A0A] flex flex-col justify-between shadow-sm">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0A0A0A]/75">
                  Automated Requests
                </p>
                <div className="mt-1.5 font-mono text-4xl font-semibold tracking-tight">
                  520k+
                </div>
              </div>
              <p className="text-xs leading-relaxed text-[#0A0A0A]/80">
                Monthly workflows, API events, and search requests powered across client stacks.
              </p>
            </div>

            <div className="flex items-center justify-between rounded-2xl border border-[#0A0A0A]/10 dark:border-[#414141]/60 bg-[#0A0A0A] dark:bg-[#292929] px-6 py-4 text-[#F0EDE4]">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F0EDE4]/65">
                Countries Served
              </span>
              <span className="font-mono text-2xl font-semibold text-[#E9CA32]">20+</span>
            </div>
          </div>
        </div>

        {/* Hairline-Joined Feature Pillars + CTA Split */}
        <div
          data-aos="fade-up"
          className="mt-16 sm:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center border-t border-[#0A0A0A]/10 dark:border-[#414141]/55 pt-14 sm:pt-16"
        >
          <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-[#0A0A0A]/10 dark:border-[#414141]/60 bg-[#FAF8F2] dark:bg-[#141414] grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#0A0A0A]/10 dark:divide-[#414141]/55">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.code} className="p-6 flex flex-col justify-between min-h-[260px]">
                  <span className="font-mono text-xs text-[#414141] dark:text-[#F0EDE4]/50">
                    {pillar.code}
                  </span>
                  <div className="mt-8">
                    <div
                      className={`mb-5 flex h-10 w-10 items-center justify-center rounded-full ${
                        pillar.accent
                          ? 'bg-[#E9CA32] text-[#0A0A0A]'
                          : 'bg-[#0A0A0A] text-[#F0EDE4] dark:bg-[#292929] dark:text-[#E9CA32]'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="text-base font-semibold tracking-tight text-[#0A0A0A] dark:text-[#F0EDE4]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#414141] dark:text-[#F0EDE4]/65">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-5">
            <span className="inline-flex items-center rounded-full border border-[#0A0A0A]/15 dark:border-[#414141] bg-[#FAF8F2] dark:bg-[#141414] px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#414141] dark:text-[#F0EDE4]/75 mb-5">
              Why The Managing Co.
            </span>

            <h3 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] leading-[1.22] text-[#0A0A0A] dark:text-[#F0EDE4] mb-7">
              One unified engineering partner for{' '}
              <span className="rounded-md bg-[#E9CA32]/25 px-2 py-0.5 text-[#0A0A0A] dark:text-[#E9CA32]">
                end-to-end
              </span>{' '}
              digital growth.
            </h3>

            <div className="flex items-center gap-3">
              <Link
                href="#contact"
                className="inline-flex items-center rounded-full bg-[#0A0A0A] dark:bg-[#E9CA32] px-6 py-3 text-xs sm:text-sm font-medium text-[#F0EDE4] dark:text-[#0A0A0A] hover:bg-[#292929] dark:hover:bg-[#f0d54a] transition-all active:scale-95"
              >
                Book Discovery Call
              </Link>
              <Link
                href="#work"
                aria-label="Explore selected work"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#0A0A0A]/15 dark:border-[#414141] bg-white dark:bg-[#141414] text-[#0A0A0A] dark:text-[#F0EDE4] hover:bg-[#F0EDE4] dark:hover:bg-[#292929] transition-all"
              >
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
