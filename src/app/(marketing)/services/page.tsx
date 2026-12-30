import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeader } from "@/components/shared/section-header";
import { ArrowRight, Bot, Globe, Smartphone, Lightbulb, Layers } from "lucide-react";

// Reads the database, which is not available while building.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Our Services",
  description: "AI automation, web development, application development, and consulting services from Microinformatics.",
};

const categoryIcons: Record<string, React.ElementType> = {
  AI_AUTOMATION: Bot,
  WEB_DEVELOPMENT: Globe,
  APP_DEVELOPMENT: Smartphone,
  CONSULTING: Lightbulb,
  OTHER: Layers,
};

const categoryLabels: Record<string, string> = {
  AI_AUTOMATION: "AI Automation",
  WEB_DEVELOPMENT: "Web Development",
  APP_DEVELOPMENT: "App Development",
  CONSULTING: "Consulting",
  OTHER: "Other",
};

const categoryColors: Record<string, string> = {
  AI_AUTOMATION: "#7c3aed",
  WEB_DEVELOPMENT: "#D44500",
  APP_DEVELOPMENT: "#F07000",
  CONSULTING: "#f59e0b",
  OTHER: "#64748b",
};

export default async function ServicesPage() {
  const services = await prisma.service.findMany({
    orderBy: [{ featured: "desc" }, { order: "asc" }],
  });

  const featured = services.filter((s) => s.featured);
  const rest = services.filter((s) => !s.featured);

  return (
    <>
      <PageHero
        badge="Our Services"
        title="Intelligent Solutions for"
        titleHighlight="Modern Businesses"
        description="From AI automation to full-stack web and app development — we build the software infrastructure that helps your business scale intelligently."
      />

      {/* Featured services */}
      {featured.length > 0 && (
        <section className="py-20 bg-white">
          <div className="container-wide">
            <SectionHeader
              badge="Featured"
              title="Our Core"
              titleHighlight="Service Offerings"
              description="Our flagship solutions, proven across multiple client projects."
              center
            />
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              {featured.map((service) => {
                const Icon = categoryIcons[service.category] ?? Layers;
                const color = categoryColors[service.category] ?? "#64748b";
                return (
                  <Link key={service.id} href={`/services/${service.slug}`}>
                    <div className="rounded-xl border bg-white p-6 h-full hover:border-[#D44500]/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-md group"
                      style={{ borderColor: `${color}25` }}>
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                        style={{ background: `${color}15`, border: `1px solid ${color}30` }}>
                        <Icon className="w-6 h-6" style={{ color }} />
                      </div>
                      <div className="mb-2">
                        <span className="text-xs font-medium px-2 py-0.5 rounded-full"
                          style={{ background: `${color}15`, color }}>
                          {categoryLabels[service.category]}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-[#0f172a] mt-3 mb-2 group-hover:text-[#D44500] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-sm text-[#64748b] leading-relaxed line-clamp-3">{service.description}</p>
                      <div className="flex items-center gap-1 mt-4 text-sm font-medium" style={{ color }}>
                        Learn more <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* All services */}
      {rest.length > 0 && (
        <section className="py-20 bg-[#f8fafc]">
          <div className="container-wide">
            <SectionHeader
              badge="All Services"
              title="Everything We"
              titleHighlight="Build For You"
              center
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
              {rest.map((service) => {
                const Icon = categoryIcons[service.category] ?? Layers;
                const color = categoryColors[service.category] ?? "#64748b";
                return (
                  <Link key={service.id} href={`/services/${service.slug}`}>
                    <div className="rounded-xl border border-[#e2e8f0] bg-white p-5 h-full hover:border-[#D44500]/30 transition-all duration-300 group">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                          style={{ background: `${color}15`, border: `1px solid ${color}25` }}>
                          <Icon className="w-5 h-5" style={{ color }} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-[#0f172a] text-sm group-hover:text-[#D44500] transition-colors">
                            {service.title}
                          </h3>
                          <p className="text-xs text-[#64748b] mt-1 leading-relaxed line-clamp-2">{service.description}</p>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Fallback when no services in DB */}
      {services.length === 0 && (
        <section className="py-20 bg-white">
          <div className="container-wide">
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: Bot, title: "AI Automation", description: "Automate repetitive workflows with custom AI agents, LLM pipelines, and data processing systems.", color: "#7c3aed", category: "AI_AUTOMATION" },
                { icon: Globe, title: "Web Development", description: "Full-stack web applications built with Next.js, React, and modern backend technologies.", color: "#D44500", category: "WEB_DEVELOPMENT" },
                { icon: Smartphone, title: "App Development", description: "Cross-platform mobile applications using React Native for iOS and Android.", color: "#F07000", category: "APP_DEVELOPMENT" },
              ].map(({ icon: Icon, title, description, color }) => (
                <div key={title} className="rounded-xl border bg-white shadow-sm p-6"
                  style={{ borderColor: `${color}25` }}>
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                    style={{ background: `${color}15`, border: `1px solid ${color}30` }}>
                    <Icon className="w-6 h-6" style={{ color }} />
                  </div>
                  <h3 className="text-lg font-bold text-[#0f172a] mb-2">{title}</h3>
                  <p className="text-sm text-[#64748b] leading-relaxed">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 bg-[#f8fafc] text-center border-t border-[#e2e8f0]">
        <div className="container-narrow">
          <h2 className="text-3xl font-bold text-[#0f172a] mb-4">Have a Project in Mind?</h2>
          <p className="text-[#64748b] mb-8">
            Tell us about your idea and we&apos;ll help you build it — from concept to deployment.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-[#D44500] to-[#F07000] text-white font-semibold hover:opacity-90 transition-opacity"
          >
            Start a Conversation <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
