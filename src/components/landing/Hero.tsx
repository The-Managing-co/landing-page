'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Star } from 'lucide-react';
import AnnouncementMarquee from '../ui/AnnouncementMarquee';
import ActionButton from '../ui/ActionButton';
import VideoShowcaseCard from '../ui/VideoShowcaseCard';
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
    <section className="relative isolate w-full overflow-hidden bg-[#0A0A0A] text-[#F0EDE4] pt-24 sm:pt-28 pb-16 sm:pb-24 px-4 sm:px-6 selection:bg-[#E9CA32] selection:text-[#0A0A0A]">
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
          <p className="hero-intro mb-3 inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#F0EDE4]/70">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E9CA32]" />
            <span>Welcome to The Managing Co.</span>
          </p>

          <h1 className="hero-intro mb-4 text-4xl sm:text-5xl md:text-[56px] font-medium tracking-[-0.03em] leading-[1.08] text-[#F0EDE4]">
            Transforming potential
            <br />
            <span className="text-[#E9CA32]">into performance</span>
          </h1>

          <p className="hero-intro mb-7 max-w-xl text-xs sm:text-sm md:text-[15px] text-[#F0EDE4]/70 leading-relaxed">
            Our unified platform transforms scattered insights into optimized automation — technical knowledge optional.
          </p>

          <div className="hero-intro">
            <ActionButton
              href="#contact"
              variant="dark"
              className="bg-[#E9CA32] text-[#0A0A0A] hover:bg-[#f0d54a] shadow-[0_8px_28px_rgba(233,202,50,0.25)]"
            >
              Get started
            </ActionButton>
          </div>

          {/* G2 5-Star Review Row */}
          <div className="hero-intro mt-4 flex items-center justify-center gap-2 text-xs text-[#F0EDE4]/65">
            <span className="font-semibold text-[#F0EDE4]">G2</span>
            <div className="flex items-center gap-0.5 text-[#E9CA32]" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} className="h-3 w-3 fill-current" />
              ))}
            </div>
            <span>620+ reviews</span>
          </div>
        </div>

        {/* Full-Width Playable Studio Film Showcase */}
        <div data-aos="fade-up" className="mt-16 sm:mt-35 w-full">
          <VideoShowcaseCard
            title="Inside The Managing Co."
            subtitle="Watch the film"
            duration="02:45"
            posterSrc="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=1600&q=85"
            videoSrc="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"
            priority
          />
        </div>
      </div>
    </section>
  );
}
