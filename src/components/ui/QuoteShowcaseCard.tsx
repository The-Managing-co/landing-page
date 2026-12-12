import React from 'react';

interface QuoteShowcaseCardProps {
  quote: string;
  author: string;
  role: string;
}

/** High-contrast dark editorial testimonial card. */
export default function QuoteShowcaseCard({
  quote,
  author,
  role,
}: QuoteShowcaseCardProps) {
  return (
    <div className="flex aspect-[4/4.1] w-full flex-col justify-between rounded-2xl bg-[#0A0A0A] dark:bg-gradient-to-b dark:from-[#1B1B1B] dark:to-[#111111] p-6 sm:p-8 text-left text-[#F0EDE4] shadow-xl shadow-black/20 border border-[#0A0A0A]/10 dark:border-white/15">
      <blockquote className="text-lg sm:text-xl md:text-[21px] font-normal leading-[1.35] tracking-[-0.015em] text-[#F0EDE4]">
        &ldquo;{quote}&rdquo;
      </blockquote>

      <div className="pt-6 text-xs">
        <p className="font-medium text-[#E9CA32]">{author}</p>
        <p className="mt-0.5 text-[#F0EDE4]/55">{role}</p>
      </div>
    </div>
  );
}
