import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HelixCanvas } from "@/components/home/helix-canvas";
import { siteConfig } from "@/constants/site";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white pt-18">
      <div className="container-wide pt-12 md:pt-16">
        <h1 className="text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-[4.75rem]">
          <span className="block">Biology is becoming data.</span>
          <span className="block">Learn to work with both.</span>
        </h1>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-x-12 gap-y-6">
          <p className="text-lg text-body max-w-lg">
            Courses, internships and events in biotechnology, bioinformatics and AI.
            Built in Pakistan, open to learners everywhere.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <Link href="/courses">Explore courses <ArrowRight className="w-5 h-5" /></Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/internships">See internships</Link>
            </Button>
          </div>
        </div>
      </div>

      <HelixCanvas className="block w-full h-[17rem] sm:h-[21rem] lg:h-[24rem] mt-6" />

      <dl className="bg-ink text-white">
        <div className="container-wide py-6 grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-3">
          {[
            [`${siteConfig.studentsTrained}+`, "students trained"],
            [String(siteConfig.chapters.length), "city chapters"],
            [String(siteConfig.incubators.length), "incubation partners"],
          ].map(([value, label]) => (
            <div key={label} className="flex items-baseline gap-3">
              <dd className="order-first font-display font-bold text-4xl text-gold">{value}</dd>
              <dt className="text-lg">{label}</dt>
            </div>
          ))}
        </div>
      </dl>
    </section>
  );
}
