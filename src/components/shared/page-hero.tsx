import { cn } from "@/lib/utils";

interface PageHeroProps {
  badge?: string;
  title: string;
  titleHighlight?: string;
  description?: string;
  className?: string;
  children?: React.ReactNode;
}

export function PageHero({
  badge,
  title,
  titleHighlight,
  description,
  className,
  children,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden py-20 md:py-28",
        "bg-gradient-to-br from-white via-[#fdf4ef] to-white",
        className
      )}
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#D44500 1px, transparent 1px), linear-gradient(90deg, #D44500 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />
      {/* Gradient orbs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#D44500]/8 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-[#F07000]/8 rounded-full blur-3xl" />

      <div className="relative container-wide text-center">
        {badge && (
          <div className="flex justify-center mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold bg-[#D44500]/10 text-[#D44500] border border-[#D44500]/20">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D44500] animate-pulse" />
              {badge}
            </span>
          </div>
        )}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0f172a] leading-tight">
          {title}{" "}
          {titleHighlight && (
            <span className="gradient-text">{titleHighlight}</span>
          )}
        </h1>
        {description && (
          <p className="mt-6 text-lg md:text-xl text-[#64748b] max-w-3xl mx-auto leading-relaxed">
            {description}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
