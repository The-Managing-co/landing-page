'use client';

import React from 'react';

/** Crisp brand-palette backdrop (#0A0A0A, #292929, #414141, #E9CA32, #F0EDE4) without muddy center haze. */
export default function PosterBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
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
  );
}
