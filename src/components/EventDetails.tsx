import { EVENT_CONFIG } from "@/config/event";
import { ScrollReveal } from "./ScrollReveal";

export function EventDetails() {
  const details = [
    { label: "EVENT", value: EVENT_CONFIG.eventName },
    { label: "DATE", value: EVENT_CONFIG.date },
    { label: "TIME", value: EVENT_CONFIG.time },
    { label: "VENUE", value: EVENT_CONFIG.venue },
    { label: "LOCATION", value: EVENT_CONFIG.location },
  ];

  return (
    <section
      id="details"
      aria-labelledby="details-heading"
      className="relative mx-auto w-full max-w-5xl px-6 py-20 sm:px-10 sm:py-28"
    >
      <ScrollReveal>
        <div className="grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-12 items-start">
          {/* Oversized Editorial Date Display */}
          <div className="md:col-span-5 flex flex-col items-start border-l-2 border-[#C5AD83] pl-6 sm:pl-8">
            <span
              id="details-heading"
              className="font-sans text-[11px] uppercase tracking-[0.34em] text-[#8E7757]"
            >
              SAVE THE EVENING
            </span>

            <div className="mt-6 flex flex-col">
              <span className="font-sans text-xs sm:text-sm uppercase tracking-[0.36em] text-[#8E7757]">
                {EVENT_CONFIG.dateProminent.month}
              </span>
              <span className="font-serif text-[clamp(5.5rem,14vw,9.5rem)] font-light leading-[0.85] tracking-[-0.02em] text-[#201F1B]">
                {EVENT_CONFIG.dateProminent.day}
              </span>
            </div>

            <div className="mt-8 h-px w-16 bg-[#8E7757]/50" />

            <p className="mt-6 max-w-xs font-sans text-xs font-light leading-relaxed tracking-[0.04em] text-[#6E6558]">
              {EVENT_CONFIG.venueNote}
            </p>
          </div>

          {/* Typography-Based Event Details List */}
          <div className="md:col-span-7 flex flex-col">
            <dl className="divide-y divide-[#8E7757]/25 border-t border-b border-[#8E7757]/35">
              {details.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col gap-1.5 py-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <dt className="font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-[#8E7757]">
                    {item.label}
                  </dt>
                  <dd className="font-serif text-xl sm:text-2xl font-normal tracking-[0.02em] text-[#201F1B] sm:text-right">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
