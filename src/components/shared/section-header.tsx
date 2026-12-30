import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  titleHighlight?: string;
  description?: string;
  center?: boolean;
  className?: string;
}

export function SectionHeader({ title, titleHighlight, description, center = false, className }: SectionHeaderProps) {
  return (
    <div className={cn("mb-10 max-w-2xl", center && "mx-auto text-center", className)}>
      <h2 className="text-3xl md:text-4xl">{title}{titleHighlight && ` ${titleHighlight}`}</h2>
      {description && <p className="mt-4 text-lg text-body">{description}</p>}
    </div>
  );
}
