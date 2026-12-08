"use client";

import { useEffect, useRef, useState } from "react";
import { EVENT_CONFIG } from "@/config/event";

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [fallbackSrc, setFallbackSrc] = useState(EVENT_CONFIG.media.videoPath);

  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    if (isMobile) {
      setFallbackSrc(EVENT_CONFIG.media.mobileVideoPath);
    }

    const video = videoRef.current;
    if (!video) return;

    const startFromBeginning = (event: Event) => {
      const customEvent = event as CustomEvent<{ blobUrl?: string }>;
      if (customEvent.detail?.blobUrl) {
        video.src = customEvent.detail.blobUrl;
        video.load();
      }
      video.currentTime = 0;
      video.play().catch(() => {
        // Will retry on first scroll/touch if browser defers autoplay
      });
    };

    const handleFirstInteraction = () => {
      if (video.paused) {
        video.play().catch(() => {});
      }
    };

    window.addEventListener("nims:intro-complete", startFromBeginning, {
      once: true,
    });
    window.addEventListener("scroll", handleFirstInteraction, {
      passive: true,
      once: true,
    });
    window.addEventListener("wheel", handleFirstInteraction, {
      passive: true,
      once: true,
    });
    window.addEventListener("touchstart", handleFirstInteraction, {
      passive: true,
      once: true,
    });

    return () => {
      window.removeEventListener("nims:intro-complete", startFromBeginning);
      window.removeEventListener("scroll", handleFirstInteraction);
      window.removeEventListener("wheel", handleFirstInteraction);
      window.removeEventListener("touchstart", handleFirstInteraction);
    };
  }, []);

  return (
    <section
      id="hero"
      aria-label="Reunion Invitation Hero"
      className="relative flex min-h-svh w-full flex-col items-center justify-end overflow-hidden bg-[#201F1B] px-6 py-10 sm:px-10 sm:py-12"
    >
      {/* Full-screen Background Video — starts after loading screen */}
      <video
        ref={videoRef}
        src={fallbackSrc}
        muted
        loop
        playsInline
        preload="auto"
        poster={EVENT_CONFIG.media.posterPath}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center"
      />

      {/* Subtle bottom gradient only for scroll indicator legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-32 bg-gradient-to-t from-[#171715]/60 to-transparent"
      />

      {/* Minimal Animated Scroll Indicator */}
      <a
        href="#invitation"
        aria-label="Scroll to invitation message"
        className="relative z-10 flex flex-col items-center gap-2 pb-1 text-[#F5F0E6]/85 transition-colors duration-300 hover:text-[#C5AD83]"
      >
        <span className="font-sans text-[10px] uppercase tracking-[0.32em]">
          Scroll
        </span>
        <span className="animate-scroll-indicator block h-7 w-px bg-gradient-to-b from-[#C5AD83] to-transparent" />
      </a>
    </section>
  );
}
