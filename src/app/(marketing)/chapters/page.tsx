import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/shared/page-hero";
import { ChapterMap } from "@/components/shared/chapter-map";
import { CtaBand } from "@/components/shared/cta-band";
import { chapters, contactLink } from "@/constants/programs";
import { siteConfig } from "@/constants/site";

export const metadata: Metadata = {
  title: "Chapters",
  description: "Microinformatics chapters in Faisalabad, Lahore, Islamabad and Karachi.",
};

export default function ChaptersPage() {
  return (
    <>
      <PageHero title="Find your people in your city" description="Chapters are local groups that learn together, host seminars and work on projects." />
      <section className="bg-ink text-white">
        <div className="container-wide py-16 grid gap-12 lg:grid-cols-2 lg:items-center">
          <ChapterMap className="w-full max-w-lg mx-auto" />
          <ul className="border-t-2 border-white">
            {chapters.map((c) => (
              <li key={c.city} className="flex flex-wrap items-center justify-between gap-4 border-b border-white/25 py-6">
                <div>
                  <h2 className="text-3xl">{c.city}</h2>
                  {c.city === "Faisalabad" && <p className="mt-1 text-white/80">Head office: {siteConfig.address}</p>}
                </div>
                <Link href={contactLink(`Join the ${c.city} chapter`)} className="inline-flex items-center h-11 px-5 rounded-full bg-gold text-ink font-bold hover:bg-white transition-colors">
                  Join <span className="sr-only">the {c.city} chapter</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand title="No chapter near you?" description="Tell us your city. Interest from students helps us decide where to open next." href={contactLink("Start a chapter in my city")} label="Suggest a city" />
    </>
  );
}
