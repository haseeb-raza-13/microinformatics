import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeader } from "@/components/shared/section-header";
import { siteConfig } from "@/constants/site";
import { ExternalLink, Building2, GraduationCap, FlaskConical, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Partners",
  description: "Microinformatics is proudly incubated at NIC Faisalabad and Beaconhouse International College.",
};

const incubatorDetails = [
  {
    key: "NIC Faisalabad",
    name: "National Incubation Center Faisalabad",
    short: "NIC Faisalabad",
    url: "https://nicfaisalabad.com",
    icon: Building2,
    color: "#D44500",
    description:
      "The National Incubation Center Faisalabad (NIC Faisalabad) is Pakistan's premier technology incubator operating under the National Incubation Center program. It provides early-stage startups with world-class mentorship, co-working spaces, funding access, and connections to investors and industry leaders.",
    highlights: [
      "Mentorship from industry veterans and serial entrepreneurs",
      "Access to investor networks and funding opportunities",
      "State-of-the-art co-working facilities in Faisalabad",
      "Legal, financial, and technical advisory support",
      "Demo days and pitch competitions",
    ],
  },
  {
    key: "BIC",
    name: "Beaconhouse International College",
    short: "BIC",
    url: "https://beaconhouse.edu.pk",
    icon: GraduationCap,
    color: "#F07000",
    description:
      "Beaconhouse International College (BIC) is an academic institution that bridges the gap between higher education and entrepreneurship. Their incubation program fosters research-driven innovation and supports student and faculty-led startups with lab facilities, academic resources, and institutional support.",
    highlights: [
      "Academic research infrastructure and laboratory facilities",
      "Collaboration with faculty researchers and scientists",
      "Student talent pipeline for internships and recruitment",
      "Joint research projects and publications",
      "Access to the broader Beaconhouse network",
    ],
  },
];

export default function PartnersPage() {
  return (
    <>
      <PageHero
        badge="Our Partners"
        title="Supported by"
        titleHighlight="Pakistan's Best Incubators"
        description="Microinformatics is proudly incubated at two of Pakistan's most respected innovation and academic hubs, giving us the resources and support to build at scale."
      />

      {/* Incubators */}
      <section className="py-20 bg-white">
        <div className="container-wide space-y-16">
          {incubatorDetails.map(({ key, name, short, url, icon: Icon, color, description, highlights }) => (
            <div key={key} className="grid md:grid-cols-2 gap-12 items-center">
              {/* Info */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: `${color}15`, border: `1px solid ${color}30` }}>
                    <Icon className="w-6 h-6" style={{ color }} />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider" style={{ color }}>{short}</p>
                    <h2 className="font-bold text-[#0f172a] text-lg leading-tight">{name}</h2>
                  </div>
                </div>
                <p className="text-[#64748b] text-sm leading-relaxed mb-6">{description}</p>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium hover:opacity-80 transition-opacity"
                  style={{ color }}
                >
                  Visit Website <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              {/* Highlights card */}
              <div className="rounded-2xl border bg-white shadow-sm p-6" style={{ borderColor: `${color}25` }}>
                <h3 className="font-semibold text-[#0f172a] mb-4 text-sm uppercase tracking-wider">What They Provide</h3>
                <ul className="space-y-3">
                  {highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ background: color }} />
                      <span className="text-sm text-[#334155]">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Research partners section */}
      <section className="py-20 bg-[#f8fafc]">
        <div className="container-wide">
          <SectionHeader
            badge="Research"
            title="Scientific &"
            titleHighlight="Research Partnerships"
            description="We collaborate with academic and research institutions to advance our sepsis diagnostic technology."
            center
          />
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {[
              {
                icon: FlaskConical,
                title: "Oxford Nanopore Technologies",
                description: "We use Oxford Nanopore's MinION device for real-time portable DNA sequencing at the core of our sepsis diagnostic pipeline.",
                color: "#ef4444",
              },
              {
                icon: Building2,
                title: "Clinical Hospitals",
                description: "We are seeking clinical partnerships with ICU and emergency departments for validation trials of our point-of-care diagnostic device.",
                color: "#D44500",
              },
              {
                icon: GraduationCap,
                title: "Academic Institutions",
                description: "We welcome research collaborations with universities and colleges for joint publications, student projects, and grant applications.",
                color: "#F07000",
              },
            ].map(({ icon: Icon, title, description, color }) => (
              <div key={title} className="rounded-xl border border-[#e2e8f0] bg-white shadow-sm p-6">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                  style={{ background: `${color}15`, border: `1px solid ${color}25` }}>
                  <Icon className="w-5 h-5" style={{ color }} />
                </div>
                <h3 className="font-bold text-[#0f172a] mb-2">{title}</h3>
                <p className="text-sm text-[#64748b] leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership CTA */}
      <section className="py-16 bg-white text-center border-t border-[#e2e8f0]">
        <div className="container-narrow">
          <h2 className="text-3xl font-bold text-[#0f172a] mb-4">Interested in Partnering?</h2>
          <p className="text-[#64748b] mb-8">
            We&apos;re always open to new research partnerships, institutional collaborations, and investment conversations.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-[#D44500] to-[#F07000] text-white font-semibold hover:opacity-90 transition-opacity"
          >
            Get in Touch <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
