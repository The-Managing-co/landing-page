'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, CreditCard } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';

interface PlanItem {
  id: string;
  name: string;
  badge: string;
  monthlyPrice: string;
  retainerPrice: string;
  description: string;
  featured?: boolean;
  features: string[];
}

const PLANS: PlanItem[] = [
  {
    id: 'launch',
    name: 'Launch Sprint',
    badge: 'Fixed Scope',
    monthlyPrice: '$4,800',
    retainerPrice: '$3,900',
    description: 'Ideal for startups shipping a production web app, MVP, or AI prototype fast.',
    features: [
      'Full-stack Next.js architecture & UI design',
      'Core AI workflow or API integration',
      'Technical SEO setup & Core Web Vitals tuning',
      '3-week sprint delivery with live staging',
    ],
  },
  {
    id: 'growth',
    name: 'Growth Partner',
    badge: 'Most Popular',
    monthlyPrice: '$8,900',
    retainerPrice: '$7,200',
    featured: true,
    description: 'Dedicated senior engineering pod spanning Web, AI agents, Mobile, and SEO.',
    features: [
      'Senior Full-Stack, AI & Mobile engineers',
      'Weekly production releases & roadmap strategy',
      'Custom LLM agents, RAG & automation tooling',
      'Programmatic SEO & conversion analytics',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise Pod',
    badge: 'Custom SLA',
    monthlyPrice: 'Custom',
    retainerPrice: 'Custom',
    description: 'Embedded multi-disciplinary engineering teams with custom security & governance.',
    features: [
      'Dedicated multi-squad technical leadership',
      'Private VPC, SOC2-ready AI & data boundaries',
      'Cross-platform iOS, Android & web scale',
      '24/7 production monitoring & SLA guarantees',
    ],
  },
];

export default function Planes() {
  const [isQuarterly, setIsQuarterly] = useState(true);

  return (
    <section
      id="pricing"
      className="relative z-20 w-full overflow-hidden bg-[#FAF8F2] dark:bg-[#0D0D0D] text-[#0A0A0A] dark:text-[#F0EDE4] py-20 sm:py-24 px-4 sm:px-6 border-y border-[#0A0A0A]/10 dark:border-[#414141]/55 transition-colors duration-300"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index="06"
          eyebrow="Pricing"
          align="center"
          title={
            <>
              Transparent engagement, <br className="hidden sm:block" />
              <span className="text-[#414141] dark:text-[#E9CA32]">built for velocity.</span>
            </>
          }
          description="Predictable sprint and retainer models structured around real engineering output."
        />

        {/* Billing Cycle Toggle */}
        <div className="mb-10 sm:mb-12 flex items-center justify-center gap-3 text-xs sm:text-[13px] font-medium">
          <button
            type="button"
            onClick={() => setIsQuarterly(false)}
            className={`transition-colors cursor-pointer ${
              !isQuarterly
                ? 'text-[#0A0A0A] dark:text-[#F0EDE4]'
                : 'text-[#414141]/60 dark:text-[#F0EDE4]/45 hover:text-[#0A0A0A]'
            }`}
          >
            Monthly
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={isQuarterly}
            aria-label="Toggle quarterly discount"
            onClick={() => setIsQuarterly((prev) => !prev)}
            className="relative h-6 w-11 rounded-full border border-[#0A0A0A]/15 dark:border-[#414141] bg-[#0A0A0A] dark:bg-[#292929] p-0.5 transition-colors cursor-pointer"
          >
            <span
              className={`block h-4 w-4 rounded-full bg-[#E9CA32] shadow-sm transition-transform duration-200 ${
                isQuarterly ? 'translate-x-5' : 'translate-x-0.5'
              }`}
            />
          </button>

          <button
            type="button"
            onClick={() => setIsQuarterly(true)}
            className={`flex items-center gap-2 transition-colors cursor-pointer ${
              isQuarterly
                ? 'text-[#0A0A0A] dark:text-[#F0EDE4]'
                : 'text-[#414141]/60 dark:text-[#F0EDE4]/45 hover:text-[#0A0A0A]'
            }`}
          >
            <span>Quarterly</span>
            <span className="rounded-full bg-[#E9CA32] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0A0A0A]">
              SAVE 20%
            </span>
          </button>
        </div>

        {/* 3-Column Pricing Grid */}
        <div data-aos="fade-up" className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PLANS.map((plan) => {
            const price = isQuarterly ? plan.retainerPrice : plan.monthlyPrice;
            const isCustom = price === 'Custom';

            return (
              <div
                key={plan.id}
                className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-7 transition-all duration-200 ${
                  plan.featured
                    ? 'border-[#E9CA32]/60 bg-[#0A0A0A] dark:bg-[#141414] text-[#F0EDE4] shadow-xl'
                    : 'border-[#0A0A0A]/12 dark:border-[#414141]/60 bg-white dark:bg-[#111111] text-[#0A0A0A] dark:text-[#F0EDE4] shadow-sm'
                }`}
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <h3 className="text-base font-semibold tracking-tight">{plan.name}</h3>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium ${
                        plan.featured
                          ? 'bg-[#E9CA32] text-[#0A0A0A]'
                          : 'border border-[#0A0A0A]/10 dark:border-white/10 bg-[#FAF8F2] dark:bg-[#292929] text-[#414141] dark:text-[#F0EDE4]/75'
                      }`}
                    >
                      {plan.badge}
                    </span>
                  </div>

                  <div className="mb-2 flex items-baseline gap-1.5">
                    <span className="font-mono text-3xl sm:text-4xl font-semibold tracking-tight">
                      {price}
                    </span>
                    {!isCustom && (
                      <span
                        className={`text-xs ${
                          plan.featured
                            ? 'text-[#F0EDE4]/60'
                            : 'text-[#414141] dark:text-[#F0EDE4]/55'
                        }`}
                      >
                        / month
                      </span>
                    )}
                  </div>

                  <div
                    className={`mb-5 flex items-center gap-1.5 text-[11px] ${
                      plan.featured
                        ? 'text-[#F0EDE4]/60'
                        : 'text-[#414141] dark:text-[#F0EDE4]/55'
                    }`}
                  >
                    <CreditCard className="h-3.5 w-3.5" />
                    <span>
                      {isCustom
                        ? 'Tailored milestone & SLA billing'
                        : isQuarterly
                        ? 'Billed quarterly'
                        : 'Billed monthly'}
                    </span>
                  </div>

                  <p
                    className={`mb-6 text-xs leading-relaxed ${
                      plan.featured
                        ? 'text-[#F0EDE4]/75'
                        : 'text-[#414141] dark:text-[#F0EDE4]/65'
                    }`}
                  >
                    {plan.description}
                  </p>

                  <Link
                    href="#contact"
                    className={`mb-6 flex w-full items-center justify-center rounded-full py-2.5 text-xs sm:text-sm font-medium transition-all active:scale-95 ${
                      plan.featured
                        ? 'bg-[#E9CA32] text-[#0A0A0A] hover:bg-[#f0d54a]'
                        : 'bg-[#0A0A0A] text-[#F0EDE4] hover:bg-[#292929] dark:bg-[#292929] dark:hover:bg-[#414141]'
                    }`}
                  >
                    {isCustom ? 'Book Architecture Call' : 'Get Started'}
                  </Link>
                </div>

                <ul
                  className={`space-y-3 border-t pt-5 text-xs ${
                    plan.featured
                      ? 'border-white/10 text-[#F0EDE4]/85'
                      : 'border-[#0A0A0A]/10 dark:border-white/10 text-[#414141] dark:text-[#F0EDE4]/75'
                  }`}
                >
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check
                        className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                          plan.featured ? 'text-[#E9CA32]' : 'text-[#0A0A0A] dark:text-[#E9CA32]'
                        }`}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
