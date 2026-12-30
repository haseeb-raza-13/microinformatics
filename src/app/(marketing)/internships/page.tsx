import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeader } from "@/components/shared/section-header";
import { CtaBand } from "@/components/shared/cta-band";
import { contactLink } from "@/constants/programs";

export const metadata: Metadata = {
  title: "Internships",
  description: "Remote and on-site internships in bioinformatics, biotechnology, data science and AI with Microinformatics.",
};

const tracks = [
  { title: "Bioinformatics", text: "Work with sequencing data and learn how biological questions become analysis pipelines." },
  { title: "Data science and AI", text: "Clean data, train models and explain what the results mean." },
  { title: "MLOps", text: "Take a model out of the notebook: packaging, deployment, monitoring and evaluation." },
];

const steps = [
  { title: "Tell us about you", text: "Send your field of study, city, preferred track, and whether you want remote or on-site." },
  { title: "Talk to the team", text: "We contact you when a suitable place opens, and check that it fits." },
  { title: "Work on a project", text: "You join a track, build something real and get feedback along the way." },
];

const past = [
  { title: "Annual Internship 2025 to 2026", text: "One year covering data science and AI, from Python basics to production systems." },
  { title: "Summer MLOps Internship 2025", text: "Python, machine learning, deployment and monitoring, with London AI Academy." },
];

export default function InternshipsPage() {
  return (
    <>
      <PageHero title="Internships where you build something real" description="Remote or on-site, for students and recent graduates in life sciences, computing and related fields.">
        <Button size="lg" asChild><Link href={contactLink("Internship application")}>Register your interest</Link></Button>
      </PageHero>

      <section className="bg-white">
        <div className="container-wide py-20">
          <SectionHeader title="Choose a track" description="You do not need to know everything first. Tell us your level and we will place you." />
          <div className="grid gap-8 md:grid-cols-3">
            {tracks.map((t) => (
              <div key={t.title} className="reveal rounded-[2rem] bg-sand p-8">
                <h3 className="text-2xl">{t.title}</h3>
                <p className="mt-3 text-lg text-body">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className="container-wide py-20">
          <h2 className="text-3xl md:text-4xl">How it works</h2>
          <ol className="mt-10 grid gap-10 md:grid-cols-3">
            {steps.map((s) => (
              <li key={s.title} className="border-t-4 border-gold pt-5">
                <h3 className="text-2xl">{s.title}</h3>
                <p className="mt-2 text-lg text-white/80">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-paper">
        <div className="container-wide py-20">
          <SectionHeader title="Completed internships" />
          <div className="grid gap-10 md:grid-cols-2">
            {past.map((p) => (
              <div key={p.title}>
                <h3 className="text-2xl">{p.title}</h3>
                <p className="mt-2 text-lg text-body">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Want to join the next group?" description="Register now and we will contact you when applications open." href={contactLink("Internship application")} label="Register interest" />
    </>
  );
}
