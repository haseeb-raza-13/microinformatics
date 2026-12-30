import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { TeamForm } from "@/components/admin/team-form";

interface PageProps { params: Promise<{ id: string }> }

export default async function EditTeamMemberPage({ params }: PageProps) {
  const { id } = await params;
  const member = await prisma.teamMember.findUnique({ where: { id } });
  if (!member) notFound();

  return (
    <TeamForm
      member={{
        id: member.id,
        name: member.name,
        role: member.role,
        bio: member.bio,
        imageUrl: member.imageUrl,
        linkedinUrl: member.linkedinUrl,
        twitterUrl: member.twitterUrl,
        githubUrl: member.githubUrl,
        order: member.order,
        isActive: member.isActive,
      }}
    />
  );
}
