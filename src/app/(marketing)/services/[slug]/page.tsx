import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ArrowLeft, ArrowRight, Bot, Globe, Smartphone, Lightbulb, Layers, CheckCircle2 } from "lucide-react";

interface PageProps { params: Promise<{ slug: string }> }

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
  AI_AUTOMATION: "#B83C00",
  WEB_DEVELOPMENT: "#D44500",
  APP_DEVELOPMENT: "#D44500",
  CONSULTING: "#A15C00",
  OTHER: "#6b7280",
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = await prisma.service.findUnique({ where: { slug }, select: { title: true, description: true } });
  return { title: service?.title ?? "Service", description: service?.description };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = await prisma.service.findUnique({ where: { slug } });
  if (!service) notFound();

  const related = await prisma.service.findMany({
    where: { id: { not: service.id }, category: service.category },
    take: 3,
    orderBy: { order: "asc" },
  });

  const Icon = categoryIcons[service.category] ?? Layers;
  const color = categoryColors[service.category] ?? "#6b7280";
  const categoryLabel = categoryLabels[service.category] ?? "Service";

  return (
    <div className="min-h-screen bg-paper">
      <div className="container-narrow py-12">
        <Link href="/services" className="inline-flex items-center gap-2 text-base text-primary hover:text-primary-hover mb-8">
          <ArrowLeft className="w-4 h-4" /> All Services
        </Link>

        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-14 h-14 rounded-3xl flex items-center justify-center"
              style={{ background: `${color}15`, border: `1px solid ${color}30` }}>
              <Icon className="w-7 h-7" style={{ color }} />
            </div>
            <span className="text-base font-medium px-4 min-h-10 rounded-full"
              style={{ background: `${color}15`, color }}>
              {categoryLabel}
            </span>
          </div>
          <h1 className="text-4xl font-bold text-ink mb-4">{service.title}</h1>
          <p className="text-lg text-muted">{service.description}</p>
        </div>

        {/* Long description */}
        {service.longDescription && (
          <div className="rounded-3xl border border-line bg-white p-8 mb-10">
            <div className="prose-content" dangerouslySetInnerHTML={{ __html: service.longDescription }} />
          </div>
        )}

        {/* What's included (placeholder bullets when no longDescription) */}
        {!service.longDescription && (
          <div className="rounded-3xl border border-line bg-white p-8 mb-10">
            <h2 className="text-lg font-bold text-ink mb-5">What&apos;s Included</h2>
            <div className="space-y-3">
              {[
                "Requirements discovery and project scoping",
                "Architecture design and technology selection",
                "Full development and testing lifecycle",
                "Deployment to production infrastructure",
                "Handover documentation and training",
                "Post-launch support period",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-base text-body">
                  <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color }} />
                  {item}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="rounded-3xl p-8 text-center mb-10"
          style={{ background: `linear-gradient(135deg, ${color}10, #E8C01018)`, border: `1px solid ${color}25` }}>
          <h2 className="text-2xl font-bold text-ink mb-3">Ready to Get Started?</h2>
          <p className="text-muted mb-6">
            Tell us about your project and we&apos;ll send you a custom proposal within 48 hours.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-primary text-white font-semibold hover:bg-primary-hover transition-colors"
            
          >
            Request a Proposal <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Related services */}
        {related.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-ink mb-4">Other Services</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {related.map((s) => {
                const RelIcon = categoryIcons[s.category] ?? Layers;
                const relColor = categoryColors[s.category] ?? "#6b7280";
                return (
                  <Link key={s.id} href={`/services/${s.slug}`} className="group block">
                    <div className="rounded-3xl border border-line bg-white p-4 hover:border-primary/30 transition-all">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-3"
                        style={{ background: `${relColor}15`, border: `1px solid ${relColor}25` }}>
                        <RelIcon className="w-4 h-4" style={{ color: relColor }} />
                      </div>
                      <h3 className="font-semibold text-ink text-base group-hover:text-primary-hover transition-colors">
                        {s.title}
                      </h3>
                      <p className="text-sm text-muted mt-1 line-clamp-2">{s.description}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
