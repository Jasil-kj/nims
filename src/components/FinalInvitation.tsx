import { EVENT_CONFIG } from "@/config/event";
import { ScrollReveal } from "./ScrollReveal";

export function FinalInvitation() {
  return (
    <section
      id="closing"
      aria-labelledby="closing-heading"
      className="relative flex flex-col items-center justify-between px-6 pt-24 pb-12 sm:px-10 sm:pt-32 sm:pb-16"
    >
      {/* Subtle Champagne-Gold Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/4 mx-auto h-96 max-w-3xl rounded-full opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(197,173,131,0.28) 0%, rgba(142,119,87,0.08) 45%, transparent 75%)",
        }}
      />

      <ScrollReveal className="relative z-10 w-full max-w-4xl">
        <div className="flex flex-col items-center text-center">
          <h2
            id="closing-heading"
            className="font-serif text-[clamp(2.5rem,7vw,5.5rem)] font-light leading-[1.02] tracking-[0.03em] text-[#201F1B]"
          >
            {EVENT_CONFIG.closing.headline1}
            <br />
            <span className="italic text-[#8E7757]">
              {EVENT_CONFIG.closing.headline2}
            </span>
          </h2>

          <div className="my-10 flex items-center gap-3 sm:my-12">
            <span className="h-px w-10 bg-[#8E7757]/60" />
            <span className="h-1.5 w-1.5 rotate-45 border border-[#8E7757]" />
            <span className="h-px w-10 bg-[#8E7757]/60" />
          </div>

          <p className="font-sans text-xs sm:text-sm uppercase tracking-[0.34em] text-[#201F1B]">
            {EVENT_CONFIG.dateProminent.month} {EVENT_CONFIG.dateProminent.day}
            <span className="mx-3 text-[#8E7757]">·</span>
            {EVENT_CONFIG.time}
          </p>

          <p className="mt-6 font-serif text-xl sm:text-2xl font-light italic tracking-[0.04em] text-[#6E6558]">
            {EVENT_CONFIG.closing.message}
          </p>

          <p className="mt-10 font-sans text-xs font-medium uppercase tracking-[0.4em] text-[#8E7757]">
            {EVENT_CONFIG.batch}
          </p>
        </div>
      </ScrollReveal>

      {/* Minimal Footer */}
      <footer className="relative z-10 mt-24 w-full max-w-5xl border-t border-[#8E7757]/30 pt-8 sm:mt-32">
        <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <span className="font-sans text-[11px] uppercase tracking-[0.32em] text-[#201F1B]">
            {EVENT_CONFIG.batch}
          </span>
          <span className="font-serif text-sm italic text-[#6E6558]">
            {EVENT_CONFIG.closing.footerTagline}
          </span>
          <span className="font-sans text-[11px] uppercase tracking-[0.3em] text-[#8E7757]">
            {EVENT_CONFIG.closing.footerMeta}
          </span>
        </div>
      </footer>
    </section>
  );
}
