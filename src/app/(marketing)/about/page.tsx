import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeader } from "@/components/shared/section-header";
import { CheckCircle2, Target, Eye, Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Microinformatics — our mission, vision, and story.",
};

const values = [
  { icon: Target, title: "Mission-Driven", description: "We advance human health and knowledge through the intersection of data science, AI, and biological research." },
  { icon: Eye, title: "Vision", description: "A world where intelligent software and genomic science work hand-in-hand to solve global health challenges." },
  { icon: Heart, title: "Student-First", description: "Every course, workshop, and bootcamp is designed with the learner's growth and career in mind." },
];

const milestones = [
  { year: "2024", event: "Microinformatics founded; first cohorts in bioinformatics, AI and data science" },
  { year: "2025", event: "Year-long internship programme launched" },
  { year: "2025", event: "Smart Summer Internship for MLOps with London AI Academy" },
  { year: "2025", event: "Next-Generation Sequencing Technologies course launched" },
  { year: "2025", event: "SepDX sepsis diagnostics research project spun off" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        badge="About Us"
        title="Advancing Science Through"
        titleHighlight="Data & AI"
        description="Microinformatics sits at the intersection of education, biotechnology, and intelligent software. We train the next generation of data scientists and bioinformaticians while building life-saving diagnostic technology."
      />

      <section className="py-20 bg-[#f8fafc]">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <SectionHeader
                badge="Our Story"
                title="Born from a"
                titleHighlight="Passion for Science"
                description="Microinformatics was founded with a clear belief: the convergence of genomics, artificial intelligence, and computer science will define the next era of medicine and research."
              />
              <div className="space-y-3">
                {[
                  "500+ students trained across Pakistan",
                  "Courses in Data Science, AI, Bioinformatics & Research",
                  "Incubated at NIC Faisalabad & BIC",
                  "Pioneering NGS-based sepsis diagnostics",
                  "Building AI automation & software services",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm text-[#334155]">
                    <CheckCircle2 className="w-4 h-4 text-[#F07000] shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Milestone timeline */}
            <div className="space-y-4">
              {milestones.map(({ year, event }, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="shrink-0 text-right">
                    <span className="text-sm font-bold text-[#D44500]">{year}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="mt-1.5 w-2 h-2 rounded-full bg-gradient-to-r from-[#D44500] to-[#F07000] shrink-0" />
                    <p className="text-sm text-[#334155]">{event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Values */}
          <div className="grid md:grid-cols-3 gap-6">
            {values.map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-[#D44500]/10 border border-[#D44500]/20 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-[#D44500]" />
                </div>
                <h3 className="font-bold text-[#0f172a] mb-2">{title}</h3>
                <p className="text-sm text-[#64748b] leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
