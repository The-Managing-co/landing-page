'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';
import { Menu, X } from 'lucide-react';
import ThemeToggle from '../ui/ThemeToggle';

const navLinks = [
  { label: 'Home', href: '#' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const ctx = gsap.context(() => {
      gsap.from('.nav-item', {
        y: -10,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, headerRef);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      ctx.revert();
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/70 backdrop-blur-xl backdrop-saturate-150 border-b border-[#0A0A0A]/[0.08] shadow-[0_8px_30px_rgba(10,10,10,0.04)] dark:bg-[#0A0A0A]/65 dark:border-white/[0.10] dark:shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* Subtle top glass highlight visible while scrolling */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-white/50 dark:bg-white/15 transition-opacity duration-300 ${
          isScrolled ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Left: Brand Logo */}
        <div className="flex-1 flex items-center justify-start">
          <Link href="/" className="nav-item flex items-center shrink-0 group">
            <Image
              src="/logo-black.svg"
              alt="The Managing Co"
              width={220}
              height={44}
              className="block dark:hidden h-7 sm:h-8 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
              priority
            />
            <Image
              src="/logo.svg"
              alt="The Managing Co"
              width={220}
              height={44}
              className="hidden dark:block h-7 sm:h-8 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
              priority
            />
          </Link>
        </div>

        {/* Center: Clean Flat Nav Links */}
        <nav className="hidden md:flex items-center justify-center gap-7 shrink-0">
          {navLinks.map((link) => {
            const isActive = activeLink === link.label;
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setActiveLink(link.label)}
                className={`nav-item relative text-[13px] transition-colors duration-200 ${
                  isActive
                    ? 'font-medium text-[#0A0A0A] dark:text-[#F0EDE4]'
                    : 'font-normal text-[#414141] hover:text-[#0A0A0A] dark:text-[#F0EDE4]/65 dark:hover:text-[#F0EDE4]'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 right-0 h-[1.5px] rounded-full bg-[#0A0A0A] dark:bg-[#E9CA32] transition-transform duration-200 origin-center ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right: Animated Theme Toggle + Secondary Pill + Primary Pill */}
        <div className="nav-item flex-1 flex items-center justify-end gap-2 sm:gap-2.5">
          <ThemeToggle />

          <Link
            href="#work"
            className="hidden sm:inline-flex items-center rounded-full border border-[#0A0A0A]/15 bg-white/75 px-4 py-1.5 text-xs font-medium text-[#0A0A0A] transition-all duration-200 hover:bg-[#F0EDE4] hover:border-[#0A0A0A]/25 dark:border-[#414141] dark:bg-[#292929]/70 dark:text-[#F0EDE4] dark:hover:bg-[#414141]/70"
          >
            Our Work
          </Link>

          <Link
            href="#contact"
            className="inline-flex items-center rounded-full bg-[#0A0A0A] px-4 py-1.5 sm:px-5 sm:py-2 text-xs font-medium text-[#F0EDE4] shadow-sm transition-all duration-200 hover:bg-[#292929] active:scale-95 dark:bg-[#E9CA32] dark:text-[#0A0A0A] dark:hover:bg-[#f0d54a]"
          >
            Book a demo
          </Link>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="md:hidden flex h-9 w-9 items-center justify-center rounded-full text-[#292929] hover:bg-[#0A0A0A]/5 dark:text-[#F0EDE4] dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#0A0A0A]/10 bg-[#F0EDE4]/95 backdrop-blur-2xl px-4 py-4 shadow-lg dark:border-[#414141]/60 dark:bg-[#141414]/95">
          <div className="flex flex-col space-y-1.5">
            {navLinks.map((link) => {
              const isActive = activeLink === link.label;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => {
                    setActiveLink(link.label);
                    setMobileMenuOpen(false);
                  }}
                  className={`rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                    isActive
                      ? 'bg-[#0A0A0A]/10 font-medium text-[#0A0A0A] dark:bg-[#292929] dark:text-[#E9CA32]'
                      : 'text-[#414141] hover:bg-[#0A0A0A]/5 hover:text-[#0A0A0A] dark:text-[#F0EDE4]/75 dark:hover:bg-white/5 dark:hover:text-[#F0EDE4]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
