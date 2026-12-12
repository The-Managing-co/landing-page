import React from 'react';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: 'left' | 'center';
}

/** Shared numbered architectural header used across landing sections for consistent grid alignment. */
export default function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeaderProps) {
  if (align === 'center') {
    return (
      <div data-aos="fade-up" className="mx-auto mb-12 sm:mb-14 max-w-2xl text-center">
        <div className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#414141] dark:text-[#F0EDE4]/60">
          <span className="h-1.5 w-1.5 rounded-full bg-[#E9CA32]" />
          <span>
            {index} · {eyebrow}
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-[44px] font-medium tracking-[-0.03em] leading-[1.12] text-[#0A0A0A] dark:text-[#F0EDE4]">
          {title}
        </h2>
        {description && (
          <p className="mx-auto mt-3.5 max-w-xl text-xs sm:text-sm md:text-[15px] leading-relaxed text-[#414141] dark:text-[#F0EDE4]/65">
            {description}
          </p>
        )}
      </div>
    );
  }

  return (
    <div
      data-aos="fade-up"
      className="mb-10 sm:mb-12 flex flex-col gap-5 border-b border-[#0A0A0A]/10 dark:border-[#414141]/60 pb-8 sm:pb-10 md:flex-row md:items-end md:justify-between"
    >
      <div className="max-w-2xl">
        <div className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#414141] dark:text-[#F0EDE4]/60">
          <span className="h-1.5 w-1.5 rounded-full bg-[#E9CA32]" />
          <span>
            {index} · {eyebrow}
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-[44px] font-medium tracking-[-0.03em] leading-[1.12] text-[#0A0A0A] dark:text-[#F0EDE4]">
          {title}
        </h2>
      </div>

      {description && (
        <p className="max-w-sm text-xs sm:text-sm leading-relaxed text-[#414141] dark:text-[#F0EDE4]/65 md:text-right">
          {description}
        </p>
      )}
    </div>
  );
}
