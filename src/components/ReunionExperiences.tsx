import { EVENT_CONFIG } from "@/config/event";
import { ScrollReveal } from "./ScrollReveal";

export function ReunionExperiences() {
  return (
    <section
      id="experiences"
      aria-labelledby="experiences-heading"
      className="relative mx-auto w-full max-w-5xl px-6 py-20 sm:px-10 sm:py-32"
    >
      <ScrollReveal>
        <div className="mb-14 flex flex-col items-start">
          <span className="font-sans text-[11px] uppercase tracking-[0.34em] text-[#8E7757]">
            THE EVENING
          </span>
          <h2
            id="experiences-heading"
            className="mt-3 font-serif text-[clamp(2rem,4.5vw,3.25rem)] font-light tracking-[0.03em] text-[#201F1B]"
          >
            A Night of Timeless Memories
          </h2>
        </div>
      </ScrollReveal>

      <div className="divide-y divide-[#8E7757]/25 border-t border-b border-[#8E7757]/35">
        {EVENT_CONFIG.experiences.map((exp, index) => (
          <ScrollReveal key={exp.number} delayMs={index * 90}>
            <article className="group flex flex-col gap-4 py-9 transition-colors duration-500 hover:bg-[#EAE5DA]/50 sm:flex-row sm:items-baseline sm:justify-between sm:px-4 sm:py-11">
              <div className="flex items-baseline gap-6 sm:gap-10">
                <span className="font-sans text-xs font-medium tracking-[0.28em] text-[#8E7757] transition-colors duration-300 group-hover:text-[#201F1B]">
                  {exp.number}
                </span>
                <h3 className="font-serif text-[clamp(1.75rem,3.6vw,2.75rem)] font-light tracking-[0.04em] text-[#201F1B] transition-transform duration-500 ease-out group-hover:translate-x-2">
                  {exp.title}
                </h3>
              </div>

              <p className="max-w-sm font-sans text-sm sm:text-base font-light leading-relaxed text-[#6E6558] transition-colors duration-300 group-hover:text-[#201F1B] sm:text-right">
                {exp.description}
              </p>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
