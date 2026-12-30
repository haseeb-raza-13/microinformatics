import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/home/hero-section";
import { PartnerLogos } from "@/components/home/partner-logos";
import { PathwaysSection } from "@/components/home/pathways-section";
import { FeaturedCoursesSection } from "@/components/home/featured-courses-section";
import { ChaptersSection } from "@/components/home/chapters-section";
import { StartupTeaser } from "@/components/home/startup-teaser";
import { CtaBand } from "@/components/shared/cta-band";

// Reads the database, which is not available while building.
export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <PathwaysSection />
        <FeaturedCoursesSection />
        <ChaptersSection />
        <PartnerLogos />
        <StartupTeaser />
        <CtaBand
          title="Not sure where to begin?"
          description="Tell us what you study or do now, and we will suggest a first step."
          href="/contact"
          label="Talk to us"
        />
      </main>
      <Footer />
    </>
  );
}
