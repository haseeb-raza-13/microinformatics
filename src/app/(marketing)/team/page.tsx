import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { PageHero } from "@/components/shared/page-hero";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getInitials } from "@/lib/utils";
import { ExternalLink } from "lucide-react";

// Reads the database, which is not available while building.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Our Team",
  description: "Meet the passionate team behind Microinformatics.",
};

export default async function TeamPage() {
  const team = await prisma.teamMember.findMany({
    where: { isActive: true },
    orderBy: { order: "asc" },
  });

  return (
    <>
      <PageHero
        badge="Our Team"
        title="The People Behind"
        titleHighlight="Microinformatics"
        description="A passionate team of scientists, engineers, and educators dedicated to advancing data science and bioinformatics."
      />

      <section className="py-16 bg-white">
        <div className="container-wide">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div key={member.id} className="rounded-xl border border-[#e2e8f0] bg-white shadow-sm p-6 text-center group hover:border-[#D44500]/40 transition-all duration-300 hover:-translate-y-1">
                <Avatar className="w-20 h-20 mx-auto mb-4">
                  <AvatarImage src={member.imageUrl ?? ""} />
                  <AvatarFallback className="text-xl">{getInitials(member.name)}</AvatarFallback>
                </Avatar>
                <h3 className="font-bold text-[#0f172a]">{member.name}</h3>
                <p className="text-sm text-[#D44500] mt-1">{member.role}</p>
                {member.bio && <p className="text-xs text-[#64748b] mt-3 leading-relaxed line-clamp-3">{member.bio}</p>}
                <div className="flex items-center justify-center gap-2 mt-4">
                  {member.linkedinUrl && (
                    <a href={member.linkedinUrl} target="_blank" rel="noopener noreferrer"
                      className="text-[#94a3b8] hover:text-[#0f172a] text-xs flex items-center gap-1">
                      <ExternalLink className="w-3 h-3" /> LinkedIn
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
