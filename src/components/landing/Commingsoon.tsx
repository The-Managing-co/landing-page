
'use client';

import { useEffect, useState } from 'react';

const LAUNCH_DATE = new Date(
  '2027-01-01T00:00:00+05:30'
).getTime();

export default function Commingsoon() {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  } | null>(null);

  // ================= COUNTDOWN =================

  useEffect(() => {
    const updateCountdown = () => {
      const distance = Math.max(
        0,
        LAUNCH_DATE - Date.now()
      );

      setTimeLeft({
        days: Math.floor(distance / 86400000),
        hours: Math.floor((distance / 3600000) % 24),
        minutes: Math.floor((distance / 60000) % 60),
        seconds: Math.floor((distance / 1000) % 60),
      });
    };

    const rafId = requestAnimationFrame(updateCountdown);
    const interval = setInterval(updateCountdown, 1000);

    return () => {
      cancelAnimationFrame(rafId);
      clearInterval(interval);
    };
  }, []);

  const countdown = [
    { label: 'Days', value: timeLeft?.days ?? 0 },
    { label: 'Hours', value: timeLeft?.hours ?? 0 },
    { label: 'Minutes', value: timeLeft?.minutes ?? 0 },
    { label: 'Seconds', value: timeLeft?.seconds ?? 0 },
  ];

  return (
    <div
      className="
        relative isolate flex min-h-[100svh]
        w-full flex-col overflow-hidden
        bg-[#0B0B0B] font-sans text-[#F5F3ED]
        selection:bg-[#E9CA32] selection:text-black
      "
    >

      {/* =========================================
          SEAMLESS BLACK & GRAPHITE BACKGROUND
      ========================================= */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 -z-20
        "
        style={{
          background: `
            radial-gradient(
              ellipse at 85% 0%,
              #292929 0%,
              transparent 75%
            ),
            radial-gradient(
              ellipse at 50% 110%,
              rgba(224, 184, 26, 0.12) 0%,
              transparent 48%
            ),
            #0B0B0B
          `,
        }}
      />

      {/* =========================================
          GOLDEN PLANETARY HORIZON
          Pure CSS — No SVG Filter Clipping
      ========================================= */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          inset-0 -z-10
        "
      >

        {/* Planet and atmospheric glow */}
        <div
          className="
            absolute left-1/2 top-[88%]
            h-[85%] w-[170%]
            -translate-x-1/2 rounded-[50%]
            sm:top-[85%] sm:w-[145%]
          "
          style={{
            background: `
              radial-gradient(
                ellipse at 50% 0%,
                #302711 0%,
                #1C190F 12%,
                #14120D 25%,
                #0B0B0B 55%,
                #080808 100%
              )
            `,

            borderTop: '1.5px solid #E9CA32',

            boxShadow: `
              0 -3px 8px -2px
                rgba(255, 224, 70, 0.75),

              0 -8px 20px -4px
                rgba(255, 210, 35, 0.50),

              0 -20px 50px -8px
                rgba(225, 184, 28, 0.30),

              0 -40px 90px -15px
                rgba(225, 184, 28, 0.14)
            `,
          }}
        />

      </div>

      {/* =========================================
          HEADER
      ========================================= */}

      <header
        className="
          relative z-10 flex w-full
          items-center justify-center
          px-6 py-8 sm:py-12
        "
      >
        <img
          src="/logo.svg"
          alt="The Managing Co."
          width={210}
          height={40}
          className="
            h-auto w-[170px]
            object-contain sm:w-[210px]
          "
        />
      </header>

      {/* =========================================
          MAIN CONTENT
      ========================================= */}

      <main
        className="
          relative z-10 mx-auto flex w-full
          max-w-5xl flex-1 flex-col
          items-center justify-center
          px-5 pb-28 pt-10 text-center
          sm:px-6 sm:pb-32
        "
      >

        {/* Status */}
        <div
          className="
            mb-7 flex items-center gap-3
            text-[10px] font-medium uppercase
            tracking-[0.3em] text-[#A3A3A3]
          "
        >
          <span className="relative flex h-1.5 w-1.5">

            <span
              className="
                absolute inline-flex h-full w-full
                animate-ping rounded-full
                bg-[#E9CA32] opacity-50
                motion-reduce:animate-none
              "
            />

            <span
              className="
                relative inline-flex h-1.5 w-1.5
                rounded-full bg-[#E9CA32]
              "
            />

          </span>

          A New Chapter Begins
        </div>

        {/* Brand headline */}
        <h1
          className="
            text-[clamp(2.5rem,6.5vw,6rem)]
            font-medium leading-[1.02]
            tracking-[-0.055em]
          "
        >
          We build digital.

          <span className="mt-1 block text-[#E9CA32]">
            We build what&apos;s next.
          </span>
        </h1>

        {/* Description */}
        <p
          className="
            mt-6 max-w-lg text-sm
            leading-relaxed text-[#A3A3A3]
            sm:text-base
          "
        >
          An independent technology and creative company.
          <br className="hidden sm:block" />
          Building products, brands and digital experiences.
        </p>

        {/* =========================================
            LAUNCH DATE
        ========================================= */}

        <div className="mt-10">

          <p
            className="
              text-[10px] font-medium uppercase
              tracking-[0.3em] text-[#A3A3A3]
            "
          >
            Official Launch
          </p>

          <time
            dateTime="2027-01-01T00:00:00+05:30"
            className="
              mt-3 block text-sm font-medium
              uppercase tracking-[0.18em]
              text-[#F5F3ED] sm:text-base
            "
          >
            01 January 2027
          </time>

        </div>

        {/* =========================================
            MINIMAL COUNTDOWN
        ========================================= */}

        <div
          role="timer"
          aria-label="Countdown to launch"
          className="
            mt-8 grid grid-cols-4
            gap-5 sm:gap-12
          "
        >
          {countdown.map((item, index) => (
            <div
              key={item.label}
              className="
                relative flex flex-col items-center
              "
            >

              <span
                className={`
                  text-3xl font-light
                  tabular-nums tracking-tight
                  sm:text-5xl md:text-6xl

                  ${
                    index === 3
                      ? 'text-[#E9CA32]'
                      : 'text-[#F5F3ED]'
                  }
                `}
              >
                {timeLeft !== null
                  ? String(item.value).padStart(2, '0')
                  : '--'}
              </span>

              <span
                className="
                  mt-3 text-[8px] uppercase
                  tracking-[0.15em]
                  text-[#A3A3A3]
                  sm:text-[10px]
                "
              >
                {item.label}
              </span>

              {index !== countdown.length - 1 && (
                <span
                  aria-hidden="true"
                  className="
                    absolute -right-3 top-1
                    text-xl font-light text-white/20
                    sm:-right-7 sm:top-2 sm:text-3xl
                  "
                >
                  :
                </span>
              )}

            </div>
          ))}
        </div>

      </main>

      {/* =========================================
          FOOTER
      ========================================= */}

      <footer
        className="
          relative z-10 flex w-full flex-col
          items-center justify-center gap-3
          px-6 pb-8 pt-4 text-center
        "
      >
        <p
          className="
            text-[9px] uppercase
            tracking-[0.25em] text-[#B5B0A2]
          "
        >
          The Managing Co. © 2027
        </p>
      </footer>

    </div>
  );
}
