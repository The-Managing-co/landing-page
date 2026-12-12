'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';

interface AnnouncementMarqueeProps {
  text: string;
  linkLabel?: string;
  href?: string;
}

/** Subtle scrolling announcement pill ticker with edge fade. */
export default function AnnouncementMarquee({
  text,
  linkLabel,
  href = '#contact',
}: AnnouncementMarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!trackRef.current) return;
      gsap.to(trackRef.current, {
        xPercent: -50,
        duration: 18,
        ease: 'none',
        repeat: -1,
      });
    }, trackRef);

    return () => ctx.revert();
  }, []);

  const item = (
    <span className="inline-flex items-center gap-1.5 px-4 whitespace-nowrap text-[11px] sm:text-xs text-[#414141] dark:text-[#F0EDE4]/80">
      <span>{text}</span>
      {linkLabel && (
        <Link
          href={href}
          className="font-medium text-[#0A0A0A] underline underline-offset-2 hover:text-[#292929] dark:text-[#E9CA32] dark:hover:text-[#f0d54a]"
        >
          {linkLabel}
        </Link>
      )}
    </span>
  );

  return (
    <div
      className="relative mx-auto w-full max-w-[320px] sm:max-w-[400px] overflow-hidden rounded-full bg-[#F0EDE4]/85 border border-[#0A0A0A]/10 py-1.5 dark:bg-[#292929]/65 dark:border-[#414141]/70 transition-colors duration-300"
      style={{
        maskImage: 'linear-gradient(90deg, transparent 0%, black 12%, black 88%, transparent 100%)',
      }}
    >
      <div ref={trackRef} className="flex w-max items-center">
        {item}
        {item}
        {item}
        {item}
      </div>
    </div>
  );
}
