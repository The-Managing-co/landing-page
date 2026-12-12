'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Moon, Sun } from 'lucide-react';

/** Animated dark/light mode toggle that updates the root `dark` class. */
export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);
  const iconRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    const shouldBeDark = saved === 'dark';
    document.documentElement.classList.toggle('dark', shouldBeDark);
    const rafId = requestAnimationFrame(() => setIsDark(shouldBeDark));
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleToggle = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');

    if (iconRef.current) {
      gsap.fromTo(
        iconRef.current,
        { rotate: next ? -90 : 90, scale: 0.65, opacity: 0.4 },
        { rotate: 0, scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(2)' }
      );
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0A0A0A]/12 bg-white/75 text-[#292929] transition-colors duration-200 hover:bg-[#F0EDE4] hover:text-[#0A0A0A] active:scale-90 dark:border-[#414141]/70 dark:bg-[#292929]/70 dark:text-[#F0EDE4] dark:hover:bg-[#414141]/80 dark:hover:text-[#E9CA32] cursor-pointer"
    >
      <span ref={iconRef} className="inline-flex items-center justify-center">
        {isDark ? (
          <Sun className="h-4 w-4 text-[#E9CA32]" />
        ) : (
          <Moon className="h-4 w-4" />
        )}
      </span>
    </button>
  );
}
