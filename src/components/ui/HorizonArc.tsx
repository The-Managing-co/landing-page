'use client';

import React from 'react';
import MatrixGlobe from './MatrixGlobe';

/** Wide planetary horizon dome with an integrated 3D Matrix Globe sweeping behind the Hero cards. */
export default function HorizonArc() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden select-none"
    >
      {/* Unified Curved Dome Clipped to Exact Horizon Arc */}
      <div
        className="
          absolute left-1/2 top-[485px] sm:top-[535px] md:top-[565px]
          h-[1600px] sm:h-[1800px] md:h-[1900px]
          w-[260%] sm:w-[230%] md:w-[210%]
          -translate-x-1/2 rounded-[50%] overflow-hidden
          border-t-[1.5px] border-[#E9CA32]/65 dark:border-[#E9CA32]/85
          bg-gradient-to-b from-[#F0EDE4]/45 via-white to-white
          dark:bg-none
          shadow-[0_-14px_45px_rgba(233,202,50,0.10)]
          dark:shadow-[0_-2px_8px_-1px_rgba(233,202,50,0.65),0_-10px_30px_-4px_rgba(233,202,50,0.28),0_-26px_65px_-12px_rgba(233,202,50,0.12)]
        "
      >
        {/* Dark Mode Deep Black + Graphite Inner Dome Surface */}
        <div
          className="hidden dark:block absolute inset-0"
          style={{
            background: `
              radial-gradient(
                ellipse 65% 24% at 50% 0%,
                #1E1C16 0%,
                #13120E 22%,
                #0A0A0A 55%,
                #0A0A0A 100%
              )
            `,
          }}
        />

        {/* Rotating 3D Pixelated Matrix Globe Bounded to Viewport Width Inside the Horizon */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-screen h-[460px] sm:h-[520px] opacity-100">
          <MatrixGlobe />
        </div>
      </div>
    </div>
  );
}
