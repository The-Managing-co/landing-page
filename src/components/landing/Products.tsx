'use client';

import React, { useState } from 'react';
import { CheckCircle2, Layers, Cpu, Smartphone, TrendingUp } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';

interface ProcessStep {
  id: string;
  step: string;
  title: string;
  description: string;
  deliverableTitle: string;
  summary: string;
  details: string;
  timeline: string;
  pod: string;
  stack: string;
  status: string;
  kpiLabel: string;
  kpiValue: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'architecture',
    step: '01',
    title: 'Product Discovery & System Blueprint',
    description:
      'We map core user journeys, data boundaries, and technical risks before writing a single line of production code.',
    deliverableTitle: 'Architecture & Scope Specification',
    summary:
      'Mapped end-to-end API contracts, database schema, and AI orchestration boundaries across client web and mobile surfaces.',
    details:
      'Includes milestone sprint breakdown, core Web Vitals targets, and clear deployment readiness checks.',
    timeline: 'Week 1',
    pod: 'Lead Architect + PM',
    stack: 'Next.js · TypeScript · Postgres',
    status: 'Approved',
    kpiLabel: 'Sprint Clarity',
    kpiValue: '100%',
  },
  {
    id: 'web-ai',
    step: '02',
    title: 'Full-Stack Web & Autonomous AI Build',
    description:
      'High-speed React & Next.js platforms paired with deterministic LLM agents, RAG pipelines, and verified tool execution.',
    deliverableTitle: 'Production Web + AI Agent Core',
    summary:
      'Shipped server-rendered App Router interfaces alongside streaming AI workflows with strict guardrails and telemetry.',
    details:
      'Built for low latency, type-safe API routes, and seamless Light/Dark design parity.',
    timeline: 'Weeks 2–4',
    pod: 'Full-Stack + AI Engineers',
    stack: 'Next.js 16 · LLM SDK · Vectors',
    status: 'In Production',
    kpiLabel: 'Avg. Latency',
    kpiValue: '42ms',
  },
  {
    id: 'mobile',
    step: '03',
    title: 'Cross-Platform Mobile Experience',
    description:
      'Native-feel iOS and Android applications sharing business logic and real-time state with your web platform.',
    deliverableTitle: 'iOS & Android Release Candidate',
    summary:
      'Delivered responsive mobile workflows with offline caching, biometric authentication, and automated store CI/CD.',
    details:
      'Unified design tokens ensure brand continuity across desktop, tablet, and mobile viewports.',
    timeline: 'Weeks 4–5',
    pod: 'Mobile Engineers',
    stack: 'React Native · Expo · Swift',
    status: 'App Store Ready',
    kpiLabel: 'Crash-Free Rate',
    kpiValue: '99.9%',
  },
  {
    id: 'seo-scale',
    step: '04',
    title: 'Technical SEO & Compounding Growth',
    description:
      'Clean semantic markup, structured schema, edge caching, and programmatic landing pages built to rank and convert.',
    deliverableTitle: 'Search & Conversion Engine',
    summary:
      'Configured dynamic metadata, structured JSON-LD, Core Web Vitals optimization, and analytics funnel tracking.',
    details:
      'Turns engineering velocity directly into measurable organic acquisition and qualified pipeline.',
    timeline: 'Week 6+',
    pod: 'Growth & Performance',
    stack: 'Edge CDN · Schema · Analytics',
    status: 'Scaling',
    kpiLabel: 'Organic Lift',
    kpiValue: '+240%',
  },
];

export default function Products() {
  const [activeId, setActiveId] = useState(PROCESS_STEPS[0].id);
  const [rightTab, setRightTab] = useState<'specs' | 'metrics'>('specs');

  const activeIndex = PROCESS_STEPS.findIndex((s) => s.id === activeId);
  const active = PROCESS_STEPS[activeIndex >= 0 ? activeIndex : 0];

  const getIcon = (id: string) => {
    if (id === 'architecture') return <Layers className="h-4 w-4" />;
    if (id === 'web-ai') return <Cpu className="h-4 w-4" />;
    if (id === 'mobile') return <Smartphone className="h-4 w-4" />;
    return <TrendingUp className="h-4 w-4" />;
  };

  return (
    <section className="relative z-20 w-full overflow-hidden bg-[#FAF8F2] dark:bg-[#0D0D0D] text-[#0A0A0A] dark:text-[#F0EDE4] py-20 sm:py-24 px-4 sm:px-6 border-y border-[#0A0A0A]/10 dark:border-[#414141]/55 transition-colors duration-300">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index="02"
          eyebrow="Delivery Engine"
          title={
            <>
              How we ship products <br />
              <span className="text-[#414141] dark:text-[#E9CA32]">from blueprint to scale.</span>
            </>
          }
          description="A transparent, four-stage engineering system built to take ambitious teams from idea to production without friction."
        />

        <div data-aos="fade-up" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Interactive 4-Step Selector */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="divide-y divide-[#0A0A0A]/10 dark:divide-[#414141]/55 border-y border-[#0A0A0A]/10 dark:border-[#414141]/55">
              {PROCESS_STEPS.map((step) => {
                const isActive = step.id === active.id;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveId(step.id)}
                    className="w-full py-5 text-left transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-mono text-xs transition-colors ${
                            isActive
                              ? 'text-[#0A0A0A] dark:text-[#E9CA32] font-semibold'
                              : 'text-[#414141]/60 dark:text-[#F0EDE4]/40'
                          }`}
                        >
                          {step.step}
                        </span>
                        <span
                          className={`text-sm sm:text-base transition-colors ${
                            isActive
                              ? 'font-medium text-[#0A0A0A] dark:text-[#F0EDE4]'
                              : 'font-normal text-[#414141] group-hover:text-[#0A0A0A] dark:text-[#F0EDE4]/55 dark:group-hover:text-[#F0EDE4]'
                          }`}
                        >
                          {step.title}
                        </span>
                      </div>
                      <span
                        className={`h-2 w-2 rounded-full transition-all ${
                          isActive
                            ? 'bg-[#E9CA32] scale-100'
                            : 'bg-transparent scale-75'
                        }`}
                      />
                    </div>

                    {isActive && (
                      <p className="mt-2.5 pl-7 text-xs sm:text-[13px] leading-relaxed text-[#414141] dark:text-[#F0EDE4]/70">
                        {step.description}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Step Progress Track */}
            <div className="mt-6 flex items-center gap-3">
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-[#0A0A0A]/10 dark:bg-[#292929]">
                <div
                  className="h-full rounded-full bg-[#0A0A0A] dark:bg-[#E9CA32] transition-all duration-300"
                  style={{ width: `${((activeIndex + 1) / PROCESS_STEPS.length) * 100}%` }}
                />
              </div>
              <span className="font-mono text-[11px] text-[#414141] dark:text-[#F0EDE4]/60">
                {active.step} / 0{PROCESS_STEPS.length}
              </span>
            </div>
          </div>

          {/* Right: Elevated Deliverable Preview Card */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#0A0A0A]/12 dark:border-[#414141]/70 bg-white dark:bg-[#141414] shadow-xl shadow-black/5 dark:shadow-black/40">
              {/* Top Window Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0A0A0A]/10 dark:border-[#414141]/55 bg-[#F0EDE4]/60 dark:bg-[#1A1A1A] px-5 py-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0A0A0A] text-[#E9CA32] dark:bg-[#292929]">
                    {getIcon(active.id)}
                  </span>
                  <span className="text-xs font-semibold text-[#0A0A0A] dark:text-[#F0EDE4]">
                    {active.deliverableTitle}
                  </span>
                </div>

                <div className="flex items-center gap-1 rounded-full border border-[#0A0A0A]/10 dark:border-white/10 bg-white dark:bg-[#0A0A0A] p-0.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setRightTab('specs')}
                    className={`rounded-full px-3 py-1 font-medium transition-colors cursor-pointer ${
                      rightTab === 'specs'
                        ? 'bg-[#0A0A0A] text-[#F0EDE4] dark:bg-[#E9CA32] dark:text-[#0A0A0A]'
                        : 'text-[#414141] dark:text-[#F0EDE4]/65'
                    }`}
                  >
                    Specs
                  </button>
                  <button
                    type="button"
                    onClick={() => setRightTab('metrics')}
                    className={`rounded-full px-3 py-1 font-medium transition-colors cursor-pointer ${
                      rightTab === 'metrics'
                        ? 'bg-[#0A0A0A] text-[#F0EDE4] dark:bg-[#E9CA32] dark:text-[#0A0A0A]'
                        : 'text-[#414141] dark:text-[#F0EDE4]/65'
                    }`}
                  >
                    Outcomes
                  </button>
                </div>
              </div>

              {/* Preview Body */}
              <div className="p-5 sm:p-6">
                {rightTab === 'specs' ? (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                    <div className="md:col-span-7 space-y-4">
                      <div className="rounded-xl border border-[#0A0A0A]/10 dark:border-[#414141]/50 bg-[#FAF8F2] dark:bg-[#0A0A0A] p-4">
                        <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#414141] dark:text-[#E9CA32]">
                          Execution Summary
                        </p>
                        <p className="text-xs sm:text-[13px] leading-relaxed text-[#0A0A0A] dark:text-[#F0EDE4]/90">
                          {active.summary}
                        </p>
                        <p className="mt-2.5 text-xs leading-relaxed text-[#414141] dark:text-[#F0EDE4]/60">
                          {active.details}
                        </p>
                      </div>

                      <div className="flex items-center justify-between rounded-xl border border-[#0A0A0A]/10 dark:border-[#414141]/50 bg-[#FAF8F2] dark:bg-[#0A0A0A] px-4 py-3 text-xs">
                        <span className="text-[#414141] dark:text-[#F0EDE4]/65">Core Stack</span>
                        <span className="font-mono font-medium text-[#0A0A0A] dark:text-[#F0EDE4]">
                          {active.stack}
                        </span>
                      </div>
                    </div>

                    <div className="md:col-span-5 space-y-3">
                      <div className="rounded-xl border border-[#0A0A0A]/10 dark:border-[#414141]/50 bg-[#FAF8F2] dark:bg-[#0A0A0A] p-3.5">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#414141] dark:text-[#F0EDE4]/50">
                          Timeline
                        </span>
                        <p className="mt-1 text-sm font-semibold text-[#0A0A0A] dark:text-[#F0EDE4]">
                          {active.timeline}
                        </p>
                      </div>

                      <div className="rounded-xl border border-[#0A0A0A]/10 dark:border-[#414141]/50 bg-[#FAF8F2] dark:bg-[#0A0A0A] p-3.5">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#414141] dark:text-[#F0EDE4]/50">
                          Assigned Pod
                        </span>
                        <p className="mt-1 text-sm font-semibold text-[#0A0A0A] dark:text-[#F0EDE4]">
                          {active.pod}
                        </p>
                      </div>

                      <div className="flex items-center justify-between rounded-xl border border-[#0A0A0A]/10 dark:border-[#414141]/50 bg-[#0A0A0A] dark:bg-[#292929] p-3.5 text-[#F0EDE4]">
                        <span className="text-xs text-[#F0EDE4]/70">{active.kpiLabel}</span>
                        <span className="font-mono text-base font-semibold text-[#E9CA32]">
                          {active.kpiValue}
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="rounded-xl border border-[#0A0A0A]/10 dark:border-[#414141]/50 bg-[#FAF8F2] dark:bg-[#0A0A0A] p-4">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#414141] dark:text-[#F0EDE4]/50">
                        Stage Status
                      </span>
                      <div className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A0A0A] dark:text-[#E9CA32]">
                        <CheckCircle2 className="h-4 w-4" />
                        {active.status}
                      </div>
                    </div>

                    <div className="rounded-xl border border-[#0A0A0A]/10 dark:border-[#414141]/50 bg-[#FAF8F2] dark:bg-[#0A0A0A] p-4">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#414141] dark:text-[#F0EDE4]/50">
                        {active.kpiLabel}
                      </span>
                      <p className="mt-2 font-mono text-2xl font-semibold text-[#0A0A0A] dark:text-[#F0EDE4]">
                        {active.kpiValue}
                      </p>
                    </div>

                    <div className="rounded-xl border border-[#0A0A0A]/10 dark:border-[#414141]/50 bg-[#0A0A0A] dark:bg-[#292929] p-4 text-[#F0EDE4]">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#F0EDE4]/60">
                        Sprint Cadence
                      </span>
                      <p className="mt-2 text-sm font-semibold text-[#E9CA32]">
                        Weekly Live Demos
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
