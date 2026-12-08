"use client";

import { useEffect, useState } from "react";
import { EVENT_CONFIG } from "@/config/event";

export function CinematicIntro() {
  const [phase, setPhase] = useState<"visible" | "fading" | "done">("visible");

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setPhase("done");
      window.dispatchEvent(new Event("nims:intro-complete"));
      return;
    }

    const fadeTimer = setTimeout(() => {
      setPhase("fading");
      window.dispatchEvent(new Event("nims:intro-complete"));
    }, 1250);

    const doneTimer = setTimeout(() => {
      setPhase("done");
    }, 1750);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#171715] px-6 transition-opacity duration-500 ease-out ${
        phase === "fading" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Subtle champagne atmospheric glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(197, 173, 131, 0.12) 0%, rgba(142, 119, 87, 0.04) 40%, transparent 70%)",
        }}
      />

      <div className="relative flex flex-col items-center text-center">
        <span className="animate-intro-fade font-serif text-4xl sm:text-5xl md:text-6xl font-light tracking-[0.22em] text-[#EAE5DA]">
          NIMS
        </span>

        <span className="animate-intro-tracking mt-3 font-sans text-xs sm:text-sm font-normal uppercase text-[#C5AD83]">
          2010 BATCH
        </span>

        <span className="animate-intro-subtitle mt-4 font-sans text-[10px] sm:text-xs font-light uppercase tracking-[0.38em] text-[#B8B0A2]">
          {EVENT_CONFIG.subtitle}
        </span>

        <div className="animate-intro-line mt-7 h-px w-28 sm:w-36 bg-gradient-to-r from-transparent via-[#C5AD83]/80 to-transparent" />
      </div>
    </div>
  );
}

