import React from 'react';
import Link from 'next/link';

interface ActionButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'dark' | 'glass';
  className?: string;
}

const VARIANT_STYLES: Record<NonNullable<ActionButtonProps['variant']>, string> = {
  primary:
    'bg-white text-zinc-950 hover:bg-zinc-100 shadow-[0_8px_30px_rgba(255,255,255,0.16)] hover:shadow-[0_12px_36px_rgba(255,255,255,0.24)]',
  dark:
    'bg-zinc-950 text-white hover:bg-zinc-800 shadow-[0_8px_24px_rgba(9,9,11,0.16)] hover:shadow-[0_12px_28px_rgba(9,9,11,0.24)]',
  glass:
    'border border-white/20 bg-white/[0.06] text-white hover:bg-white/[0.14] backdrop-blur-md',
};

/** Reusable pill CTA button with smooth scale and elevation feedback. */
export default function ActionButton({
  href,
  children,
  variant = 'primary',
  className = '',
}: ActionButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-7 sm:px-9 py-3 sm:py-3.5 text-xs sm:text-sm font-medium tracking-wide transition-all duration-300 hover:-translate-y-0.5 active:scale-95 ${VARIANT_STYLES[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
