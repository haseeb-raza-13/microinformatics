import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeader } from "@/components/shared/section-header";
import { CtaBand } from "@/components/shared/cta-band";
import { contactLink } from "@/constants/programs";

export const metadata: Metadata = {
  title: "Events",
  description: "Webinars, seminars and online conferences in biotechnology, bioinformatics and AI from Microinformatics.",
};

const formats = [
  { title: "Webinars", where: "Online", text: "Short, focused sessions on one tool, method or career question." },
  { title: "Seminars", where: "On campus and at chapters", text: "Talks and discussion for students, teachers and researchers." },
  { title: "Conferences", where: "Online", text: "Longer programmes with several speakers across biology and AI." },
];

export default function EventsPage() {
  return (
    <>
      <PageHero title="Events for curious people in science and AI" description="Learn from people doing the work, ask questions and meet others in your field.">
        <Button size="lg" asChild><Link href={contactLink("Tell me about upcoming events")}>Hear about the next event</Link></Button>
      </PageHero>

      <section className="bg-white">
        <div className="container-wide py-20 grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-3xl md:text-4xl">Upcoming events</h2>
            <p className="mt-4 text-lg text-body">No dates are open for registration right now. New events will be listed here first.</p>
          </div>
          <ul className="border-t-2 border-ink">
            {formats.map((f) => (
              <li key={f.title} className="reveal border-b border-line py-6">
                <h3 className="text-2xl">{f.title}</h3>
                <p className="font-bold text-primary">{f.where}</p>
                <p className="mt-2 text-lg text-body">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-sand">
        <div className="container-wide py-20">
          <SectionHeader title="Where we have been" className="mb-6" />
          <p className="text-lg text-body max-w-2xl">In 2026 we were featured at the National Incubation Center Festival of Art, and featured and supported by Fauji Fertilizer Company.</p>
        </div>
      </section>

      <CtaBand title="Want us at your university?" description="Invite us to run a seminar or workshop for your students." href={contactLink("Invite Microinformatics to our institution")} label="Invite us" />
    </>
  );
}
