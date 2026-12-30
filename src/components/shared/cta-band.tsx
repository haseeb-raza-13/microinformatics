import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CtaBandProps {
  title: string;
  description: string;
  href: string;
  label: string;
}

export function CtaBand({ title, description, href, label }: CtaBandProps) {
  return (
    <section className="bg-primary text-white">
      <div className="container-wide py-16 md:py-20 flex flex-wrap items-center justify-between gap-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl">{title}</h2>
          <p className="mt-3 text-lg">{description}</p>
        </div>
        <Link href={href} className="inline-flex items-center gap-2 h-14 px-8 rounded-full bg-white text-ink text-lg font-bold hover:bg-sand transition-colors">
          {label} <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </section>
  );
}
