import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeader } from "@/components/shared/section-header";
import { CtaBand } from "@/components/shared/cta-band";
import { contactLink } from "@/constants/programs";

export const metadata: Metadata = {
  title: "SepDX research",
  description: "SepDX is a research-stage project using portable DNA sequencing and AI to help detect sepsis sooner.",
};

const steps = [
  { title: "Blood sample", text: "A small sample is taken from the patient." },
  { title: "DNA sequencing", text: "A portable Oxford Nanopore MinION reads the DNA in it." },
  { title: "AI analysis", text: "Our software looks for organisms that can cause sepsis." },
  { title: "Report", text: "The aim is an answer within hours, to support the doctor's decision." },
];

const methods = [
  ["Sequencing device", "Oxford Nanopore MinION"],
  ["Data analysis", "Our own bioinformatics pipelines in Python and R"],
  ["Pattern recognition", "Deep learning models"],
  ["What we look for", "Disease-causing organisms and antibiotic resistance genes"],
];

export default function StartupPage() {
  return (
    <>
      <PageHero title="SepDX: finding the cause of sepsis sooner" description="A research project that combines portable DNA sequencing with AI. It is not yet a medical product." />
      <section className="bg-white">
        <div className="container-wide py-20 grid gap-12 lg:grid-cols-2 lg:items-center">
          <SectionHeader
            title="Why it matters"
            description="Sepsis is a life-threatening reaction to infection. Finding the organism behind it usually relies on growing a blood culture, which can take days. Doctors often have to start treatment before they know."
            className="mb-0"
          />
          <div className="rounded-[2.5rem] bg-primary text-white p-10">
            <p className="font-display font-bold text-6xl md:text-7xl">11 million</p>
            <p className="mt-3 text-xl">sepsis-related deaths worldwide in 2017</p>
            <p className="mt-4 text-sm">Source: Rudd et al., The Lancet, 2020</p>
          </div>
        </div>
      </section>
      <section className="bg-gold">
        <div className="container-wide py-20">
          <h2 className="text-3xl md:text-4xl">How it is meant to work</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <li key={s.title} className="border-t-4 border-ink pt-4">
                <h3 className="text-2xl">{s.title}</h3>
                <p className="mt-2 text-lg">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="bg-white">
        <div className="container-wide py-20">
          <h2 className="text-3xl md:text-4xl">What we use</h2>
          <dl className="mt-8 border-t-2 border-ink">
            {methods.map(([term, detail]) => (
              <div key={term} className="grid gap-1 md:grid-cols-[1fr_2fr] border-b border-line py-5 text-lg">
                <dt className="font-bold">{term}</dt>
                <dd className="text-body">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <CtaBand title="Work with us on SepDX" description="We are looking for clinical and research partners." href={contactLink("SepDX research partnership")} label="Get in touch" />
    </>
  );
}
