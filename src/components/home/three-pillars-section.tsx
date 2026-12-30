import Link from "next/link";
import { GraduationCap, Microscope, Cpu, ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";

const pillars = [
  {
    icon: GraduationCap,
    badge: "Education",
    title: "Learn. Grow. Excel.",
    description:
      "Comprehensive courses, workshops, bootcamps, and training programs in Data Science, Artificial Intelligence, Bioinformatics, and Research methodologies.",
    href: "/courses",
    cta: "Browse Courses",
    color: "#D44500",
    border: "border-[#D44500]/20 hover:border-[#D44500]/50",
    items: ["Data Science", "Artificial Intelligence", "Bioinformatics", "Research Methods"],
  },
  {
    icon: Microscope,
    badge: "Startup",
    title: "Diagnosing Sepsis with NGS",
    description:
      "Building a portable diagnostic device for sepsis using Oxford Nanopore MinION sequencing, bioinformatics pipelines, and deep learning. Incubated at NIC Faisalabad & BIC.",
    href: "/startup",
    cta: "Explore Our Research",
    color: "#F07000",
    border: "border-[#F07000]/20 hover:border-[#F07000]/50",
    items: ["Oxford Nanopore MinION", "NGS Analysis", "ML/DL Diagnostics", "Point-of-Care"],
  },
  {
    icon: Cpu,
    badge: "Services",
    title: "Build Smarter Solutions",
    description:
      "We design and deploy AI automations, web applications, and mobile apps that transform your business operations with cutting-edge technology.",
    href: "/services",
    cta: "View Services",
    color: "#7c3aed",
    border: "border-[#7c3aed]/20 hover:border-[#7c3aed]/50",
    items: ["AI Automation", "Web Development", "App Development", "Consulting"],
  },
];

export function ThreePillarsSection() {
  return (
    <section className="py-24 bg-[#f8fafc]">
      <div className="container-wide">
        <SectionHeader
          badge="What We Do"
          title="Three Pillars of"
          titleHighlight="Innovation"
          description="From cutting-edge education to life-saving research and transformative technology services — Microinformatics operates at the intersection of science and technology."
          center
        />

        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map(({ icon: Icon, badge, title, description, href, cta, color, border, items }) => (
            <div
              key={badge}
              className={`group relative rounded-2xl border bg-white ${border} p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
            >
              <div className="relative z-10">
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: `${color}10`, border: `1px solid ${color}25` }}
                >
                  <Icon className="w-6 h-6" style={{ color }} />
                </div>

                {/* Badge */}
                <span
                  className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold mb-3"
                  style={{ background: `${color}10`, color, border: `1px solid ${color}20` }}
                >
                  {badge}
                </span>

                <h3 className="text-xl font-bold text-[#0f172a] mb-3">{title}</h3>
                <p className="text-[#64748b] text-sm leading-relaxed mb-5">{description}</p>

                {/* Feature list */}
                <ul className="space-y-2 mb-6">
                  {items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-[#334155]">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
                      {item}
                    </li>
                  ))}
                </ul>

                <Link
                  href={href}
                  className="inline-flex items-center gap-2 text-sm font-semibold transition-all duration-200 group-hover:gap-3"
                  style={{ color }}
                >
                  {cta} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
