'use client';

import React from 'react';

/** Crisp brand-palette backdrop (#0A0A0A, #292929, #414141, #E9CA32, #F0EDE4) without muddy center haze. */
export default function PosterBackdrop() {
  return (
    <>
      {/* Light Mode: Warm Ivory to crisp studio white with fine grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-100 dark:opacity-0 transition-opacity duration-500"
        style={{
          background:
            'linear-gradient(180deg, #F7F5EE 0%, #FFFFFF 52%, #FAF8F2 100%)',
        }}
      >
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(10,10,10,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(10,10,10,0.035) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage:
              'radial-gradient(ellipse 75% 48% at 50% 24%, black 20%, transparent 100%)',
          }}
        />
      </div>

      {/* Dark Mode: Pure Deep Black (#0A0A0A) + subtle Graphite studio depth at top */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 dark:opacity-100 transition-opacity duration-500"
        style={{
          background: '#0A0A0A',
        }}
      >
        {/* Subtle upper Graphite studio light */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(
                ellipse 70% 42% at 50% -6%,
                rgba(65, 65, 65, 0.28) 0%,
                rgba(41, 41, 41, 0.16) 45%,
                transparent 78%
              ),
              radial-gradient(
                ellipse 50% 35% at 88% 4%,
                rgba(41, 41, 41, 0.32) 0%,
                transparent 70%
              )
            `,
          }}
        />

        {/* Fine architectural hairline grid behind upper hero copy */}
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(240, 237, 228, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(240, 237, 228, 0.04) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage:
              'radial-gradient(ellipse 72% 44% at 50% 22%, black 15%, transparent 100%)',
          }}
        />
      </div>
    </>
  );
}
