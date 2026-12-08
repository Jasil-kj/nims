"use client";

import { useEffect, useState } from "react";
import { EVENT_CONFIG } from "@/config/event";

export function CinematicIntro() {
  const [phase, setPhase] = useState<"visible" | "fading" | "done">("visible");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const finishIntro = (blobUrl?: string) => {
      if (cancelled) return;
      setProgress(100);
      setPhase("fading");
      window.dispatchEvent(
        new CustomEvent("nims:intro-complete", { detail: { blobUrl } })
      );
      setTimeout(() => {
        if (!cancelled) setPhase("done");
      }, 500);
    };

    if (prefersReducedMotion) {
      finishIntro();
      return () => {
        cancelled = true;
      };
    }

    const startTime = Date.now();
    const minDurationMs = 1200;

    async function preloadVideo() {
      let blobUrl: string | undefined;
      const isMobile = window.matchMedia("(max-width: 767px)").matches;
      const targetVideoPath = isMobile
        ? EVENT_CONFIG.media.mobileVideoPath
        : EVENT_CONFIG.media.videoPath;

      try {
        const response = await fetch(targetVideoPath);
        if (response.ok && response.body) {
          const contentLength = Number(
            response.headers.get("Content-Length") || 0
          );
          const reader = response.body.getReader();
          const chunks: Uint8Array<ArrayBuffer>[] = [];
          let received = 0;

          while (true) {
            const { done, value } = await reader.read();
            if (done || cancelled) break;
            if (value) {
              chunks.push(value);
              received += value.length;
              if (contentLength > 0) {
                const pct = Math.min(
                  99,
                  Math.round((received / contentLength) * 100)
                );
                setProgress(pct);
              } else {
                setProgress((prev) => Math.min(95, prev + 8));
              }
            }
          }

          if (!cancelled) {
            const blob = new Blob(chunks, { type: "video/mp4" });
            blobUrl = URL.createObjectURL(blob);
          }
        }
      } catch {
        // Fallback: HeroSection will use the direct videoPath
      }

      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, minDurationMs - elapsed);

      setTimeout(() => {
        finishIntro(blobUrl);
      }, remaining);
    }

    preloadVideo();

    return () => {
      cancelled = true;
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

        {/* 0-100% Video Preload Progress Bar */}
        <div className="mt-8 flex w-44 sm:w-52 flex-col items-center gap-2.5">
          <div className="h-px w-full overflow-hidden bg-[#8E7757]/25">
            <div
              className="h-full bg-[#C5AD83] transition-all duration-150 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="font-sans text-[10px] tabular-nums tracking-[0.32em] text-[#C5AD83]/90">
            {progress}%
          </span>
        </div>
      </div>
    </div>
  );
}
