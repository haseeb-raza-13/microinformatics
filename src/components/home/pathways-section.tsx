import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const paths = [
  { title: "Learn", text: "Bootcamps and short courses, from Python basics to sequencing and generative AI.", href: "/courses", link: "Browse courses", tone: "bg-primary text-white" },
  { title: "Intern", text: "Guided project work, remote or on-site, with a team that reviews what you build.", href: "/internships", link: "See internships", tone: "bg-gold text-ink" },
  { title: "Take part", text: "Webinars, seminars and online conferences with people working in the field.", href: "/events", link: "See events", tone: "bg-sand text-ink" },
  { title: "Belong", text: "Meet learners near you through chapters in four cities.", href: "/chapters", link: "Find a chapter", tone: "bg-ink text-white" },
];

export function PathwaysSection() {
  return (
    <section className="bg-white">
      <div className="container-wide pt-20 pb-10">
        <h2 className="text-3xl md:text-5xl max-w-2xl">Start where you are</h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4">
        {paths.map(({ title, text, href, link, tone }) => (
          <Link key={href} href={href} className={cn("group flex flex-col px-[clamp(1.25rem,2.6vw,2.5rem)] py-10 lg:min-h-[21rem]", tone)}>
            <h3 className="text-3xl">{title}</h3>
            <p className="mt-3 text-lg">{text}</p>
            <span className="mt-auto pt-8 inline-flex items-center gap-2 font-bold underline-offset-4 group-hover:underline">
              {link} <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
