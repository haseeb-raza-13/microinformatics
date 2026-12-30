import Link from "next/link";
import { ArrowRight, Bot, Globe, Smartphone, BarChart } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";

const services = [
  {
    icon: Bot,
    title: "AI Automation",
    description: "Automate workflows and decision-making with intelligent AI agents and pipelines.",
    href: "/services/ai-automation",
    color: "#D44500",
  },
  {
    icon: Globe,
    title: "Web Development",
    description: "Modern, SEO-optimized web applications built with the latest tech stack.",
    href: "/services/web-development",
    color: "#F07000",
  },
  {
    icon: Smartphone,
    title: "App Development",
    description: "Cross-platform mobile apps for iOS and Android that users love.",
    href: "/services/app-development",
    color: "#7c3aed",
  },
  {
    icon: BarChart,
    title: "Bioinformatics Consulting",
    description: "Expert NGS analysis, pipeline development, and genomic data interpretation.",
    href: "/services/bioinformatics-consulting",
    color: "#f59e0b",
  },
];

export function ServicesPreview() {
  return (
    <section className="py-24 bg-white">
      <div className="container-wide">
        <div className="flex items-end justify-between mb-12">
          <SectionHeader
            badge="Our Services"
            title="What We"
            titleHighlight="Build For You"
            description="Transformative technology solutions tailored to your needs"
          />
          <Link
            href="/services"
            className="hidden md:flex items-center gap-2 text-sm text-[#D44500] hover:text-[#B83C00] transition-colors font-medium shrink-0 mb-12"
          >
            All services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map(({ icon: Icon, title, description, href, color }) => (
            <Link
              key={title}
              href={href}
              className="group relative rounded-xl border border-[#e2e8f0] bg-white p-6 hover:border-[#D44500]/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                style={{ background: `${color}10`, border: `1px solid ${color}20` }}
              >
                <Icon className="w-5 h-5" style={{ color }} />
              </div>
              <h3 className="font-bold text-[#0f172a] mb-2 text-base">{title}</h3>
              <p className="text-sm text-[#64748b] leading-relaxed mb-4">{description}</p>
              <span
                className="inline-flex items-center gap-1.5 text-xs font-semibold transition-all group-hover:gap-2"
                style={{ color }}
              >
                Learn more <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
