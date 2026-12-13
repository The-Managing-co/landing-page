'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';
import { Menu, X } from 'lucide-react';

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
          ? 'bg-[#0A0A0A]/65 backdrop-blur-xl backdrop-saturate-150 border-b border-white/[0.10] shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* Subtle top glass highlight visible while scrolling */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-white/15 transition-opacity duration-300 ${
          isScrolled ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Left: Brand Logo */}
        <div className="flex-1 flex items-center justify-start">
          <Link href="/" className="nav-item flex items-center shrink-0 group">
            <Image
              src="/logo.svg"
              alt="The Managing Co"
              width={220}
              height={44}
              className="h-7 sm:h-8 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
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
                    ? 'font-medium text-[#F0EDE4]'
                    : 'font-normal text-[#F0EDE4]/65 hover:text-[#F0EDE4]'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 right-0 h-[1.5px] rounded-full bg-[#E9CA32] transition-transform duration-200 origin-center ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right: Secondary Pill + Primary Pill */}
        <div className="nav-item flex-1 flex items-center justify-end gap-2 sm:gap-2.5">
          <Link
            href="#work"
            className="hidden sm:inline-flex items-center rounded-full border border-[#414141] bg-[#292929]/70 px-4 py-1.5 text-xs font-medium text-[#F0EDE4] transition-all duration-200 hover:bg-[#414141]/70"
          >
            Our Work
          </Link>

          <Link
            href="#contact"
            className="inline-flex items-center rounded-full bg-[#E9CA32] px-4 py-1.5 sm:px-5 sm:py-2 text-xs font-medium text-[#0A0A0A] shadow-sm transition-all duration-200 hover:bg-[#f0d54a] active:scale-95"
          >
            Book a demo
          </Link>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="md:hidden flex h-9 w-9 items-center justify-center rounded-full text-[#F0EDE4] hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#414141]/60 bg-[#141414]/95 backdrop-blur-2xl px-4 py-4 shadow-lg">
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
                      ? 'bg-[#292929] font-medium text-[#E9CA32]'
                      : 'text-[#F0EDE4]/75 hover:bg-white/5 hover:text-[#F0EDE4]'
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
