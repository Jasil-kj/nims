import { CinematicIntro } from "@/components/CinematicIntro";
import { EventDetails } from "@/components/EventDetails";
import { FinalInvitation } from "@/components/FinalInvitation";
import { HeroSection } from "@/components/HeroSection";
import { InvitationMessage } from "@/components/InvitationMessage";
import { ReunionExperiences } from "@/components/ReunionExperiences";

export default function HomePage() {
  return (
    <>
      <CinematicIntro />

      {/* Warm Luminous Editorial Backdrop */}
      <div className="editorial-backdrop relative min-h-screen w-full">
        {/* Subtle Paper / Film Grain Texture */}
        <div
          aria-hidden="true"
          className="film-grain fixed inset-0 z-20 h-full w-full"
        />

        <main className="relative z-10">
          <HeroSection />
          <InvitationMessage />
          <EventDetails />
          <ReunionExperiences />
          <FinalInvitation />
        </main>
      </div>
    </>
  );
}
