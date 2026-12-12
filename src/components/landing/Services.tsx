'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Globe, Sparkles, Smartphone, TrendingUp, ArrowUpRight } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';

interface ServiceItem {
  id: string;
  code: string;
  title: string;
  description: string;
  deliverables: string;
  icon: React.ReactNode;
  featured?: boolean;
  avatars: string[];
}

const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'web-development',
    code: '01',
    title: 'Web Development',
    description:
      'High-speed Next.js web applications, SaaS dashboards, and conversion-focused marketing platforms engineered cleanly from the ground up.',
    deliverables: 'Next.js · TypeScript · Design Systems',
    icon: <Globe className="h-4 w-4" />,
    avatars: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&h=120&q=80',
    ],
  },
  {
    id: 'ai-development',
    code: '02',
    title: 'AI Development',
    description:
      'Autonomous customer & workflow agents, RAG knowledge systems, and custom LLM integrations built with strict evaluation and safety.',
    deliverables: 'AI Agents · RAG · Workflow Automation',
    featured: true,
    icon: <Sparkles className="h-4 w-4" />,
    avatars: [
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=120&h=120&q=80',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80',
    ],
  },
  {
    id: 'mobile-apps',
    code: '03',
    title: 'Mobile App Development',
    description:
      'Responsive iOS and Android experiences built with React Native and native modules for smooth 60fps performance and offline resilience.',
    deliverables: 'iOS · Android · React Native',
    icon: <Smartphone className="h-4 w-4" />,
    avatars: [
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=120&h=120&q=80',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&h=120&q=80',
      'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=120&h=120&q=80',
    ],
  },
  {
    id: 'seo-services',
    code: '04',
    title: 'Technical SEO & Growth',
    description:
      'Search architecture, Core Web Vitals tuning, structured metadata, and programmatic content engines designed to compound organic traffic.',
    deliverables: 'Technical SEO · Schema · Analytics',
    icon: <TrendingUp className="h-4 w-4" />,
    avatars: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80',
      'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=120&h=120&q=80',
      'https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&w=120&h=120&q=80',
    ],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative z-20 w-full overflow-hidden bg-white dark:bg-[#0A0A0A] text-[#0A0A0A] dark:text-[#F0EDE4] py-20 sm:py-24 px-4 sm:px-6 transition-colors duration-300"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index="03"
          eyebrow="Capabilities"
          title={
            <>
              Four core disciplines, <br />
              <span className="text-[#414141] dark:text-[#E9CA32]">one engineering standard.</span>
            </>
          }
          description="Every project combines senior architecture, crisp UI craft, and measurable commercial outcomes."
        />

        {/* Hairline-Aligned 2x2 Capabilities Grid */}
        <div
          data-aos="fade-up"
          className="overflow-hidden rounded-2xl border border-[#0A0A0A]/12 dark:border-[#414141]/60 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:grid-rows-2 bg-[#0A0A0A]/10 dark:bg-[#414141]/55 gap-px"
        >
          {SERVICES_DATA.map((service) => (
            <Link
              key={service.id}
              href="#contact"
              className={`group flex min-h-[300px] sm:min-h-[320px] flex-col justify-between p-6 sm:p-8 transition-colors duration-200 ${
                service.featured
                  ? 'bg-[#0A0A0A] dark:bg-[#141414] text-[#F0EDE4] hover:bg-[#141414] dark:hover:bg-[#1B1B1B]'
                  : 'bg-white dark:bg-[#0D0D0D] text-[#0A0A0A] dark:text-[#F0EDE4] hover:bg-[#FAF8F2] dark:hover:bg-[#141414]'
              }`}
            >
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full ${
                      service.featured
                        ? 'bg-[#E9CA32] text-[#0A0A0A]'
                        : 'bg-[#F0EDE4] dark:bg-[#292929] text-[#0A0A0A] dark:text-[#E9CA32]'
                    }`}
                  >
                    {service.icon}
                  </div>
                  <span
                    className={`font-mono text-xs ${
                      service.featured ? 'text-[#E9CA32]' : 'text-[#414141] dark:text-[#F0EDE4]/45'
                    }`}
                  >
                    /{service.code}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-medium tracking-tight">
                  {service.title}
                </h3>
                <p
                  className={`mt-2.5 max-w-md text-xs sm:text-[13px] leading-relaxed ${
                    service.featured
                      ? 'text-[#F0EDE4]/70'
                      : 'text-[#414141] dark:text-[#F0EDE4]/65'
                  }`}
                >
                  {service.description}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between pt-4 border-t border-current/10">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {service.avatars.map((avatar, idx) => (
                      <Image
                        key={idx}
                        src={avatar}
                        alt={`${service.title} specialist ${idx + 1}`}
                        width={28}
                        height={28}
                        className={`h-7 w-7 rounded-full object-cover ring-2 ${
                          service.featured
                            ? 'ring-[#0A0A0A] dark:ring-[#141414]'
                            : 'ring-white dark:ring-[#0D0D0D]'
                        }`}
                      />
                    ))}
                  </div>
                  <span
                    className={`font-mono text-[10px] uppercase tracking-wider hidden sm:inline ${
                      service.featured
                        ? 'text-[#F0EDE4]/60'
                        : 'text-[#414141]/80 dark:text-[#F0EDE4]/50'
                    }`}
                  >
                    {service.deliverables}
                  </span>
                </div>

                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200 ${
                    service.featured
                      ? 'border-white/15 bg-white/5 text-[#E9CA32] group-hover:bg-[#E9CA32] group-hover:text-[#0A0A0A]'
                      : 'border-[#0A0A0A]/15 dark:border-[#414141] text-[#0A0A0A] dark:text-[#F0EDE4] group-hover:bg-[#0A0A0A] group-hover:text-[#F0EDE4] dark:group-hover:bg-[#E9CA32] dark:group-hover:text-[#0A0A0A]'
                  }`}
                >
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
