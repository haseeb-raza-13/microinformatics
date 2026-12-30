import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  titleHighlight?: string;
  description?: string;
  center?: boolean;
  className?: string;
}

export function SectionHeader({
  badge,
  title,
  titleHighlight,
  description,
  center = false,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("mb-12", center && "text-center", className)}>
      {badge && (
        <div className={cn("mb-4", center && "flex justify-center")}>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[#D44500]/10 text-[#D44500] border border-[#D44500]/20">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D44500] animate-pulse" />
            {badge}
          </span>
        </div>
      )}
      <h2 className="text-3xl md:text-4xl font-bold text-[#0f172a] leading-tight">
        {title}{" "}
        {titleHighlight && (
          <span className="gradient-text">{titleHighlight}</span>
        )}
      </h2>
      {description && (
        <p className={cn("mt-4 text-[#64748b] text-lg leading-relaxed", center && "mx-auto max-w-2xl")}>
          {description}
        </p>
      )}
    </div>
  );
}
