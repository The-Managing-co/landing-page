"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const videoId = process.env.NEXT_PUBLIC_HERO_YOUTUBE_ID || "nQT7tiCDy_0";
type Player = {
  playVideo(): void;
  pauseVideo(): void;
  mute(): void;
  destroy(): void;
};
type YouTube = {
  Player: new (
    element: HTMLElement,
    options: {
      videoId: string;
      playerVars: Record<string, string | number>;
      events: {
        onReady(event: { target: Player }): void;
        onStateChange(event: { data: number }): void;
        onError(): void;
        onAutoplayBlocked(): void;
      };
    },
  ) => Player;
};

export default function Hero() {
  const [paused, setPaused] = useState(false);

  const mount = useRef<HTMLDivElement>(null);

  const player = useRef<Player | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [source, setSource] = useState<"loading" | "youtube" | "unavailable">(
    "loading",
  );

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setSource("loading");
      setPaused(false);
      setEnabled(!preference.matches);
    };
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const host = mount.current!;
    let active = true;
    let retry: number;
    const fallback = () => {
      if (active) {
        active = false;
        clearTimeout(retry);
        player.current?.destroy();
        player.current = null;
        setSource("unavailable");
        setEnabled(false);
      }
    };
    const timeout = window.setTimeout(fallback, 15000);
    const connect = () => {
      if (!active) return;
      const api = (window as Window & { YT?: YouTube }).YT;
      if (!api?.Player) {
        retry = window.setTimeout(connect, 100);
        return;
      }
      player.current = new api.Player(
        host.appendChild(document.createElement("div")),
        {
          videoId,
          playerVars: {
            autoplay: 1,
            mute: 1,
            playsinline: 1,
            controls: 0,
            loop: 1,
            playlist: videoId,
            disablekb: 1,
            fs: 0,
            rel: 0,
            origin: location.origin,
          },
          events: {
            onReady: ({ target }) => {
              if (!active) return;
              target.mute();
              target.playVideo();
            },
            onStateChange: ({ data }) => {
              if (active && data === 1) {
                clearTimeout(timeout);
                setSource("youtube");
              }
            },
            onError: fallback,
            onAutoplayBlocked: fallback,
          },
        },
      );
    };
    if (!document.querySelector("#hero-youtube-api")) {
      const script = document.createElement("script");
      script.id = "hero-youtube-api";
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.onerror = () => {
        script.remove();
        fallback();
      };
      document.head.append(script);
    }
    connect();
    return () => {
      active = false;
      clearTimeout(timeout);
      clearTimeout(retry);
      player.current?.destroy();
      player.current = null;
      host.replaceChildren();
    };
  }, [enabled]);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div
        ref={mount}
        inert
        aria-hidden="true"
        className="film"
        style={{
          opacity: source === "youtube" ? 1 : 0,
          transitionDelay: source === "youtube" && !paused ? "3s" : "0s",
        }}
      />

      <div className="relative px-4 text-center">
        <h1 id="hero-title">The Managing Co.</h1>
        <p className="hero-copy">
          We build brands, AI systems and growth strategies for ambitious teams.
        </p>
        <a href="#services" className="hero-link">
          Explore our services
        </a>
      </div>
      <button
        type="button"
        className="film-toggle"
        hidden={source === "unavailable"}
        aria-label={
          enabled && !paused
            ? "Pause background video"
            : "Resume background video"
        }
        onClick={() => {
          if (source === "youtube") {
            if (paused) player.current?.playVideo();
            else player.current?.pauseVideo();
            setPaused(!paused);
            return;
          }

          setSource("loading");
          setEnabled(!enabled);
        }}
      >
        {enabled && !paused ? <Pause size={17} /> : <Play size={17} />}
      </button>
    </section>
  );
}
