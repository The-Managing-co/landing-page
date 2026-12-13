'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Play, X } from 'lucide-react';

interface VideoShowcaseCardProps {
  title: string;
  subtitle?: string;
  duration: string;
  posterSrc: string;
  videoSrc: string;
  priority?: boolean;
}

/** Cinematic 16:9 video showcase card matching the dark editorial style with on-click HTML5 playback. */
export default function VideoShowcaseCard({
  title,
  subtitle = 'Watch the film',
  duration,
  posterSrc,
  videoSrc,
  priority = false,
}: VideoShowcaseCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-[#414141]/60 bg-[#141414] shadow-2xl">
      {isPlaying ? (
        <div className="relative h-full w-full bg-[#0A0A0A]">
          <video
            src={videoSrc}
            poster={posterSrc}
            controls
            autoPlay
            playsInline
            onEnded={() => setIsPlaying(false)}
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={() => setIsPlaying(false)}
            aria-label="Close video player"
            className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#0A0A0A]/75 text-[#F0EDE4] backdrop-blur-md transition-colors hover:border-[#E9CA32] hover:text-[#E9CA32] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          aria-label={`Play ${title}`}
          className="group relative block h-full w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E9CA32]"
        >
          <Image
            src={posterSrc}
            alt={title}
            fill
            priority={priority}
            className="object-cover object-[50%_20%] transition-transform duration-700 group-hover:scale-[1.02]"
            sizes="(max-width: 1152px) 100vw, 1152px"
          />

          {/* Subtle dark vignette matching editorial film frame */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/25 to-[#0A0A0A]/15 transition-opacity duration-300 group-hover:opacity-90"
          />

          {/* Bottom-left Play Control & Film Label */}
          <div className="absolute inset-x-0 bottom-0 flex items-center gap-3.5 p-5 sm:p-8">
            <span className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full border border-[#F0EDE4]/45 bg-[#0A0A0A]/55 text-[#F0EDE4] backdrop-blur-md transition-all duration-300 group-hover:border-[#E9CA32] group-hover:bg-[#E9CA32] group-hover:text-[#0A0A0A] group-hover:scale-105">
              <Play className="h-4 w-4 sm:h-[18px] sm:w-[18px] fill-current ml-0.5" />
            </span>

            <div>
              <p className="text-sm sm:text-base font-medium tracking-tight text-[#F0EDE4]">
                {title}
              </p>
              <div className="mt-0.5 flex items-center gap-2.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em]">
                <span className="text-[#F0EDE4]/85">{subtitle}</span>
                <span className="text-[#F0EDE4]/55">{duration}</span>
              </div>
            </div>
          </div>
        </button>
      )}
    </div>
  );
}
