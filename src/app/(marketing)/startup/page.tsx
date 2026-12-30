import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeader } from "@/components/shared/section-header";
import { CheckCircle2, Microscope, Cpu, Dna, FlaskConical, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Startup",
  description: "Learn about our portable sepsis diagnostic device using Oxford Nanopore MinION sequencing and AI.",
};

const pipeline = [
  { icon: FlaskConical, step: "01", title: "Blood Sample Collection", description: "Rapid blood sample extraction from patient with minimal invasiveness.", color: "#ef4444" },
  { icon: Dna, step: "02", title: "MinION NGS Sequencing", description: "Oxford Nanopore Technology's MinION performs real-time DNA sequencing of pathogens.", color: "#f59e0b" },
  { icon: Cpu, step: "03", title: "Bioinformatics Pipeline", description: "Custom pipelines align sequences, identify variants, and classify pathogens with high accuracy.", color: "#D44500" },
  { icon: Microscope, step: "04", title: "ML/DL Diagnosis", description: "Deep learning models analyze patterns to identify sepsis-causing organisms and antibiotic resistance markers.", color: "#7c3aed" },
];

export default function StartupPage() {
  return (
    <>
      <PageHero
        badge="Our Startup"
        title="Diagnosing Sepsis at the"
        titleHighlight="Point of Care"
        description="We are building a portable diagnostic device that can identify sepsis-causing pathogens from blood samples in hours — not days — using Oxford Nanopore sequencing and artificial intelligence."
      />

      {/* Problem */}
      <section className="py-20 bg-[#f8fafc]">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeader
                badge="The Problem"
                title="Sepsis Kills"
                titleHighlight="11 Million People"
                description="Every year, sepsis — a life-threatening response to infection — kills 11 million people worldwide. Early, accurate diagnosis is critical, but current methods take 48–72 hours."
              />
              <div className="space-y-3 mt-4">
                {[
                  "Traditional cultures take 48-72 hours",
                  "Broad-spectrum antibiotics cause resistance",
                  "Poor access to diagnostic labs in low-income settings",
                  "Minutes matter in ICU settings",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm text-[#334155]">
                    <div className="w-2 h-2 rounded-full bg-[#ef4444] shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#e2e8f0] bg-white shadow-sm p-8">
              <div className="text-center mb-6">
                <div className="text-4xl font-bold text-[#ef4444]">11M</div>
                <div className="text-sm text-[#64748b] mt-1">Deaths per year from sepsis</div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-center">
                {[
                  { val: "48-72h", label: "Current diagnosis time", bad: true },
                  { val: "&lt;4h", label: "Our target diagnosis time", bad: false },
                  { val: "70%", label: "Mortality if untreated", bad: true },
                  { val: "NGS", label: "Technology used", bad: false },
                ].map(({ val, label, bad }) => (
                  <div key={label} className="rounded-xl bg-[#f8fafc] border border-[#e2e8f0] p-4">
                    <div className={`text-xl font-bold ${bad ? "text-[#ef4444]" : "text-[#F07000]"}`} dangerouslySetInnerHTML={{ __html: val }} />
                    <div className="text-xs text-[#94a3b8] mt-1">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution pipeline */}
      <section className="py-20 bg-white">
        <div className="container-wide">
          <SectionHeader
            badge="Our Solution"
            title="From Blood to"
            titleHighlight="Diagnosis in Hours"
            description="Our end-to-end pipeline combines portable sequencing hardware with cutting-edge bioinformatics and AI."
            center
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {pipeline.map(({ icon: Icon, step, title, description, color }) => (
              <div key={step} className="relative">
                <div className="rounded-xl border border-[#e2e8f0] bg-white shadow-sm p-6 h-full">
                  <span className="text-xs font-bold text-[#cbd5e1]">{step}</span>
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center my-4"
                    style={{ background: `${color}15`, border: `1px solid ${color}25` }}>
                    <Icon className="w-6 h-6" style={{ color }} />
                  </div>
                  <h3 className="font-bold text-[#0f172a] mb-2">{title}</h3>
                  <p className="text-sm text-[#64748b] leading-relaxed">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-20 bg-[#f8fafc]">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeader
                badge="Technology"
                title="Built on"
                titleHighlight="Oxford Nanopore Technology"
              />
              <div className="space-y-4">
                {[
                  { label: "Sequencing Device", value: "Oxford Nanopore MinION" },
                  { label: "Analysis", value: "Custom bioinformatics pipelines (Python, R)" },
                  { label: "Machine Learning", value: "Deep Neural Networks (TensorFlow/PyTorch)" },
                  { label: "Pathogen Detection", value: "Metagenomics & variant calling" },
                  { label: "Resistance Profiling", value: "Antibiotic resistance gene detection" },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#F07000] mt-0.5 shrink-0" />
                    <div>
                      <span className="text-sm font-medium text-[#0f172a]">{label}: </span>
                      <span className="text-sm text-[#64748b]">{value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Incubators */}
            <div className="space-y-4">
              <h3 className="font-bold text-[#0f172a] text-lg">Incubated At</h3>
              {[
                {
                  name: "National Incubation Center Faisalabad",
                  short: "NIC Faisalabad",
                  description: "Pakistan's premier tech incubator providing mentorship, funding access, and resources for early-stage startups.",
                  color: "#D44500",
                },
                {
                  name: "Beaconhouse International College",
                  short: "BIC",
                  description: "An academic incubation hub fostering research-driven innovation at the university level.",
                  color: "#F07000",
                },
              ].map(({ name, short, description, color }) => (
                <div key={short} className="rounded-xl border bg-white shadow-sm p-5"
                  style={{ borderColor: `${color}30` }}>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full" style={{ background: color }} />
                    <span className="font-semibold text-[#0f172a] text-sm">{name}</span>
                  </div>
                  <p className="text-sm text-[#64748b] leading-relaxed">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white text-center border-t border-[#e2e8f0]">
        <div className="container-narrow">
          <h2 className="text-3xl font-bold text-[#0f172a] mb-4">Interested in Collaborating?</h2>
          <p className="text-[#64748b] mb-8">We welcome research partnerships, investment discussions, and clinical collaborations.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-[#D44500] to-[#F07000] text-white font-semibold hover:opacity-90 transition-opacity">
            Get in Touch <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
