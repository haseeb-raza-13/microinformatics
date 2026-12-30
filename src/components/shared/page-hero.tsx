import { cn } from "@/lib/utils";

interface PageHeroProps {
  badge?: string;
  title: string;
  titleHighlight?: string;
  description?: string;
  className?: string;
  children?: React.ReactNode;
}

/** Page title band. The curves repeat the two strands of the logo. */
export function PageHero({ title, titleHighlight, description, className, children }: PageHeroProps) {
  return (
    <section className={cn("relative overflow-hidden bg-sand", className)}>
      <svg
        aria-hidden="true"
        viewBox="0 0 600 320"
        fill="none"
        strokeLinecap="round"
        className="absolute -right-24 top-0 h-full w-[38rem] max-w-none overflow-visible hidden md:block"
      >
        {Array.from({ length: 13 }, (_, i) => {
          const x = 40 + i * 44;
          const y = Math.sin((x / 600) * Math.PI * 2) * 92;
          return <path key={x} d={`M${x} ${160 - y}V${160 + y}`} stroke={i % 2 ? "#E8C010" : "#E06000"} strokeWidth="7" opacity=".55" />;
        })}
        <path d="M0 160C75 15 225 15 300 160S525 305 600 160" stroke="#E8C010" strokeWidth="17" />
        <path d="M0 160C75 305 225 305 300 160S525 15 600 160" stroke="#E06000" strokeWidth="17" />
      </svg>
      <div className="relative container-wide py-16 md:py-24">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl">{title}{titleHighlight && ` ${titleHighlight}`}</h1>
          {description && <p className="mt-5 text-lg text-body max-w-xl">{description}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  );
}
