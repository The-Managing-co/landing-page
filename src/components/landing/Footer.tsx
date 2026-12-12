'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const FOOTER_COLUMNS = [
  {
    heading: 'Capabilities',
    links: [
      { label: 'Web Development', href: '#services' },
      { label: 'AI Development', href: '#services' },
      { label: 'Mobile Apps', href: '#services' },
      { label: 'Technical SEO', href: '#services' },
    ],
  },
  {
    heading: 'Agency',
    links: [
      { label: 'About Us', href: '#about' },
      { label: 'Selected Work', href: '#work' },
      { label: 'Pricing Plans', href: '#pricing' },
      { label: 'Book a Demo', href: '#contact' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Coming Soon', href: '/coming-soon' },
      { label: 'Engineering Notes', href: '#contact' },
      { label: 'System Architecture', href: '#about' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative z-20 w-full overflow-hidden bg-white dark:bg-[#0A0A0A] text-[#0A0A0A] dark:text-[#F0EDE4] pt-16 pb-10 px-4 sm:px-6 border-t border-[#0A0A0A]/10 dark:border-[#414141]/55 transition-colors duration-300">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 pb-14">
          {/* Column 1: Brand Logo & Positioning */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/logo-black.svg"
                alt="The Managing Co."
                width={180}
                height={36}
                className="block dark:hidden h-6 w-auto object-contain"
              />
              <Image
                src="/logo.svg"
                alt="The Managing Co."
                width={180}
                height={36}
                className="hidden dark:block h-6 w-auto object-contain"
              />
            </Link>

            <p className="text-xs leading-relaxed text-[#414141] dark:text-[#F0EDE4]/60 max-w-[230px]">
              Independent digital agency crafting Web Platforms, AI Agents, Mobile Apps, and Technical SEO systems.
            </p>
          </div>

          {/* Columns 2–4: Clean Navigation */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h4 className="mb-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#0A0A0A] dark:text-[#E9CA32]">
                {col.heading}
              </h4>
              <ul className="space-y-2.5 text-xs text-[#414141] dark:text-[#F0EDE4]/65">
                {col.links.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="hover:text-[#0A0A0A] dark:hover:text-[#F0EDE4] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="border-t border-[#0A0A0A]/10 dark:border-[#414141]/55 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#414141]/80 dark:text-[#F0EDE4]/50">
          <p>&copy; 2026 The Managing Co. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="#contact" className="hover:text-[#0A0A0A] dark:hover:text-[#F0EDE4] transition-colors">
              Privacy Policy
            </Link>
            <Link href="#contact" className="hover:text-[#0A0A0A] dark:hover:text-[#F0EDE4] transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
