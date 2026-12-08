import { EVENT_CONFIG } from "@/config/event";
import { ScrollReveal } from "./ScrollReveal";

export function InvitationMessage() {
  return (
    <section
      id="invitation"
      aria-labelledby="invitation-heading"
      className="relative mx-auto w-full max-w-4xl px-6 py-24 sm:px-10 sm:py-32 md:py-40"
    >
      <ScrollReveal>
        <div className="relative border border-[#8E7757]/25 bg-[#FBF8F2]/60 px-6 py-16 text-center shadow-[0_20px_60px_-30px_rgba(32,31,27,0.12)] sm:px-14 sm:py-24">
          {/* Subtle inner editorial hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 border border-[#C5AD83]/25"
          />

          <div className="relative z-10 flex flex-col items-center">
            <span className="font-sans text-[11px] uppercase tracking-[0.34em] text-[#8E7757]">
              THE INVITATION
            </span>

            <h2
              id="invitation-heading"
              className="mt-5 font-serif text-[clamp(2.25rem,6vw,4.25rem)] font-light leading-[1.08] tracking-[0.04em] text-[#201F1B]"
            >
              {EVENT_CONFIG.invitation.heading}
            </h2>

            <div className="mt-8 flex items-center gap-3">
              <span className="h-px w-8 bg-[#8E7757]/60" />
              <span className="h-1 w-1 rotate-45 bg-[#8E7757]" />
              <span className="h-px w-8 bg-[#8E7757]/60" />
            </div>

            <div className="mt-10 space-y-6 max-w-xl">
              {EVENT_CONFIG.invitation.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={`font-sans text-[clamp(0.98rem,1.4vw,1.125rem)] font-light leading-[1.85] tracking-[0.015em] ${
                    index === 0
                      ? "font-normal text-[#201F1B]"
                      : "text-[#6E6558]"
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
