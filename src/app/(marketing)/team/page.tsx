import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { publicQuery } from "@/lib/public-query";
import { PageHero } from "@/components/shared/page-hero";
import { CtaBand } from "@/components/shared/cta-band";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { contactLink } from "@/constants/programs";
import { siteConfig } from "@/constants/site";
import { getInitials } from "@/lib/utils";

// Reads the database, which is not available while building.
export const dynamic = "force-dynamic";

export const metadata: Metadata = siteConfig.showTeam
  ? { title: "Our team", description: "Meet the leadership of Microinformatics." }
  : { title: "Page not found" };

export default async function TeamPage() {
  if (!siteConfig.showTeam) notFound();

  const saved = await publicQuery(() =>
    prisma.teamMember.findMany({ where: { isActive: true }, orderBy: { order: "asc" } })
  );
  const team = saved?.length
    ? saved
    : siteConfig.leadership.map((m) => ({ ...m, id: m.name, imageUrl: null, bio: null, linkedinUrl: null }));

  return (
    <>
      <PageHero title="The people behind Microinformatics" description="Our leadership team works across science, technology, education and people." />
      <section className="bg-white">
        <ul className="container-wide py-20 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <li key={member.id}>
              <Avatar className="w-full h-auto aspect-square rounded-[2rem]">
                <AvatarImage src={member.imageUrl ?? ""} alt="" className="object-cover" />
                <AvatarFallback className="rounded-[2rem] bg-sand text-primary font-display text-7xl">{getInitials(member.name.replace(/^Dr\.\s*/, ""))}</AvatarFallback>
              </Avatar>
              <h2 className="mt-5 text-2xl">{member.name}</h2>
              <p className="mt-1 text-lg text-body">{member.role}</p>
              {member.bio && <p className="mt-3 text-muted">{member.bio}</p>}
              {member.linkedinUrl && (
                <a href={member.linkedinUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block font-bold text-primary underline underline-offset-4">LinkedIn</a>
              )}
            </li>
          ))}
        </ul>
      </section>
      <CtaBand title="Want to teach or work with us?" description="We would like to hear from instructors, researchers and engineers." href={contactLink("Working with Microinformatics")} label="Get in touch" />
    </>
  );
}
