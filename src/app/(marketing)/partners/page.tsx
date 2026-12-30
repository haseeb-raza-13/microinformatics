import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { PartnerLogos } from "@/components/home/partner-logos";
import { CtaBand } from "@/components/shared/cta-band";
import { contactLink } from "@/constants/programs";
import { siteConfig } from "@/constants/site";

export const metadata: Metadata = {
  title: "Partners",
  description: "The incubators, partners and supporters of Microinformatics.",
};

const ways = [
  { title: "Universities and colleges", text: "Seminars, workshops and student projects on your campus." },
  { title: "Companies", text: "Internship projects, training for your team and a route to new talent." },
  { title: "Researchers and clinicians", text: "Joint work in bioinformatics, sequencing and applied AI." },
];

export default function PartnersPage() {
  return (
    <>
      <PageHero title="Supported by people who back science" description="We are incubated by two institutions and supported by organisations across Pakistan." />
      <section className="bg-white">
        <div className="container-wide pt-20 pb-6 grid gap-8 md:grid-cols-2">
          {siteConfig.incubators.map((inc) => (
            <a key={inc.name} href={inc.url} target="_blank" rel="noopener noreferrer" className="group rounded-[2rem] bg-sand p-8">
              <p className="font-bold text-primary">Incubated at</p>
              <h2 className="mt-1 text-3xl group-hover:underline underline-offset-4">{inc.name}</h2>
            </a>
          ))}
        </div>
      </section>
      <PartnerLogos />
      <section className="bg-ink text-white">
        <div className="container-wide py-20">
          <h2 className="text-3xl md:text-4xl">Ways to work together</h2>
          <ul className="mt-10 grid gap-10 md:grid-cols-3">
            {ways.map((w) => (
              <li key={w.title} className="border-t-4 border-gold pt-5">
                <h3 className="text-2xl">{w.title}</h3>
                <p className="mt-2 text-lg text-white/80">{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand title="Become a partner" description="Tell us what you have in mind and we will arrange a call." href={contactLink("Partnership")} label="Start a conversation" />
    </>
  );
}
