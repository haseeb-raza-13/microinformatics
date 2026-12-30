import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeader } from "@/components/shared/section-header";
import { CtaBand } from "@/components/shared/cta-band";
import { siteConfig } from "@/constants/site";

export const metadata: Metadata = {
  title: "About us",
  description: "The story and mission of Microinformatics (Pvt.) Limited.",
};

const milestones = [
  { year: "2024", events: ["Microinformatics founded, with first cohorts in bioinformatics, AI and data science"] },
  { year: "2025", events: ["Annual Internship started", "Summer MLOps Internship with London AI Academy", "Next-Generation Sequencing Technologies course launched", "SepDX diagnostics research spun off"] },
  { year: "2026", events: ["Featured at the National Incubation Center Faisalabad", "Incubated at and featured by Beaconhouse International College Faisalabad"] },
];

export default function AboutPage() {
  return (
    <>
      <PageHero title="We teach biology and AI together" description="Most courses teach one or the other. The most interesting problems need both." />
      <section className="bg-white">
        <div className="container-wide py-20 grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <h2 className="text-3xl md:text-4xl">Why we started</h2>
            <p className="mt-5 text-lg text-body max-w-xl">
              Microinformatics began in 2024 to make good bioinformatics and data science education
              reachable for students in Pakistan and beyond. We teach online and on-site, and
              students learn by working on projects.
            </p>
            <p className="mt-4 text-lg text-body max-w-xl">
              We are now {siteConfig.legalName}, with a head office in Faisalabad and chapters in
              {" "}{siteConfig.chapters.slice(1, -1).join(", ")} and {siteConfig.chapters.at(-1)}.
            </p>
          </div>
          <div className="rounded-[2.5rem] bg-gold p-10">
            <p className="font-display font-bold text-7xl">{siteConfig.studentsTrained}+</p>
            <p className="mt-2 text-xl">students trained so far</p>
          </div>
        </div>
      </section>
      <section className="bg-ink text-white">
        <div className="container-wide py-20">
          <SectionHeader title="How we got here" />
          <ol className="grid gap-10 md:grid-cols-3">
            {milestones.map((m) => (
              <li key={m.year} className="border-t-4 border-ember pt-5">
                <h3 className="text-4xl text-gold">{m.year}</h3>
                <ul className="mt-4 space-y-3 text-lg text-white/85">{m.events.map((e) => <li key={e}>{e}</li>)}</ul>
              </li>
            ))}
          </ol>
        </div>
      </section>
      {siteConfig.showTeam ? (
        <CtaBand title="Meet the people behind it" description="A small team of scientists, engineers and educators." href="/team" label="Our team" />
      ) : (
        <CtaBand title="Learn with us" description="See what we teach and find a course that fits you." href="/courses" label="Explore courses" />
      )}
    </>
  );
}
