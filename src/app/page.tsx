import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/home/hero-section";
import { PartnerLogos } from "@/components/home/partner-logos";
import { ThreePillarsSection } from "@/components/home/three-pillars-section";
import { FeaturedCoursesSection } from "@/components/home/featured-courses-section";
import { StartupTeaser } from "@/components/home/startup-teaser";
import { ServicesPreview } from "@/components/home/services-preview";
import { StatsSection } from "@/components/home/stats-section";
import { CTASection } from "@/components/home/cta-section";

// Reads the database, which is not available while building.
export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <PartnerLogos />
        <ThreePillarsSection />
        <FeaturedCoursesSection />
        <StartupTeaser />
        <ServicesPreview />
        <StatsSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
