'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { Star } from 'lucide-react';
import AnnouncementMarquee from '../ui/AnnouncementMarquee';
import ActionButton from '../ui/ActionButton';
import AgentPreviewCard from '../ui/AgentPreviewCard';
import QuoteShowcaseCard from '../ui/QuoteShowcaseCard';
import PosterBackdrop from '../ui/PosterBackdrop';
import HorizonArc from '../ui/HorizonArc';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-intro', {
        y: 18,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative isolate w-full overflow-hidden bg-white text-[#0A0A0A] dark:bg-[#0A0A0A] dark:text-[#F0EDE4] pt-24 sm:pt-28 pb-16 sm:pb-24 px-4 sm:px-6 selection:bg-[#0A0A0A] selection:text-[#F0EDE4] dark:selection:bg-[#E9CA32] dark:selection:text-[#0A0A0A] transition-colors duration-300">
      <PosterBackdrop />
      <HorizonArc />

      <div ref={heroRef} className="relative z-20 mx-auto flex w-full max-w-6xl flex-col items-center">
        {/* Top Announcement Ticker */}
        <div className="hero-intro w-full">
          <AnnouncementMarquee
            text="🎉 Exciting news! The Managing Co. v1 is now live and ready to"
            linkLabel="explore!"
            href="#contact"
          />
        </div>

        {/* Centered Editorial Copy */}
        <div className="mt-10 sm:mt-14 flex max-w-2xl flex-col items-center text-center">
          <p className="hero-intro mb-3 inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#414141] dark:text-[#F0EDE4]/70">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E9CA32]" />
            <span>Welcome to The Managing Co.</span>
          </p>

          <h1 className="hero-intro mb-4 text-4xl sm:text-5xl md:text-[56px] font-medium tracking-[-0.03em] leading-[1.08] text-[#0A0A0A] dark:text-[#F0EDE4]">
            Transforming potential
            <br />
            <span className="text-[#292929] dark:text-[#E9CA32]">into performance</span>
          </h1>

          <p className="hero-intro mb-7 max-w-xl text-xs sm:text-sm md:text-[15px] text-[#414141] dark:text-[#F0EDE4]/70 leading-relaxed">
            Our unified platform transforms scattered insights into optimized automation — technical knowledge optional.
          </p>

          <div className="hero-intro">
            <ActionButton
              href="#contact"
              variant="dark"
              className="bg-[#0A0A0A] text-[#F0EDE4] hover:bg-[#292929] dark:bg-[#E9CA32] dark:text-[#0A0A0A] dark:hover:bg-[#f0d54a] dark:shadow-[0_8px_28px_rgba(233,202,50,0.25)]"
            >
              Get started
            </ActionButton>
          </div>

          {/* G2 5-Star Review Row */}
          <div className="hero-intro mt-4 flex items-center justify-center gap-2 text-xs text-[#414141] dark:text-[#F0EDE4]/65">
            <span className="font-semibold text-[#0A0A0A] dark:text-[#F0EDE4]">G2</span>
            <div className="flex items-center gap-0.5 text-[#292929] dark:text-[#E9CA32]" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} className="h-3 w-3 fill-current" />
              ))}
            </div>
            <span>620+ reviews</span>
          </div>
        </div>

        {/* 3-Column Bottom Feature Showcase */}
        <div className="mt-16 sm:mt-35 grid w-full grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3">
          {/* Card 1: Editorial Portrait */}
          <div
            data-aos="fade-up"
            data-aos-delay="0"
            className="relative aspect-[4/4.1] w-full overflow-hidden rounded-2xl bg-[#F0EDE4] dark:bg-[#141414] border border-[#0A0A0A]/10 dark:border-white/15 shadow-xl shadow-black/15"
          >
            <Image
              src="/hero-portrait.jpg"
              alt="Client portrait in natural sunlight"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 33vw"
              priority
            />
          </div>

          {/* Card 2: Agent Workflow Preview */}
          <div data-aos="fade-up" data-aos-delay="100">
            <AgentPreviewCard />
          </div>

          {/* Card 3: Client Testimonial Quote */}
          <div data-aos="fade-up" data-aos-delay="200">
            <QuoteShowcaseCard
              quote="We expected performance improvements, but the strategic implementation delivered unprecedented operational excellence."
              author="Paul Bennett"
              role="VP of Product Development, Morance"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
