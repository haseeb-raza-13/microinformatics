import Link from "next/link";
import { contactLink, programs } from "@/constants/programs";

export function ProgramList() {
  return (
    <ul className="border-t-2 border-ink">
      {programs.map((p) => (
        <li key={p.title} className="reveal grid gap-x-8 gap-y-2 border-b border-line py-7 md:grid-cols-[1.2fr_1.6fr_auto] md:items-center">
          <div>
            <h3 className="text-2xl">{p.title}</h3>
            <p className="mt-1 font-bold text-primary">{p.field}, {p.length.toLowerCase()}</p>
          </div>
          <p className="text-body">{p.summary}</p>
          <Link
            href={contactLink(`Next intake: ${p.title}`)}
            className="justify-self-start inline-flex items-center h-11 px-5 rounded-full border-2 border-ink font-bold hover:bg-ink hover:text-white transition-colors"
          >
            Ask about the next intake
          </Link>
        </li>
      ))}
    </ul>
  );
}
