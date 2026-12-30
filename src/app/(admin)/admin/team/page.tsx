import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus, Edit, Users2 } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getInitials } from "@/lib/utils";

export default async function AdminTeamPage() {
  const members = await prisma.teamMember.findMany({
    orderBy: { order: "asc" },
  });

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Team Members</h1>
          <p className="text-[#9ca3af] mt-1">{members.length} members</p>
        </div>
        <Link
          href="/admin/team/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D44500] text-white text-sm font-semibold hover:bg-[#B83C00] transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Member
        </Link>
      </div>

      {members.length === 0 ? (
        <div className="rounded-xl border border-[#1f2937] bg-[#111827] py-16 text-center">
          <Users2 className="w-12 h-12 text-[#374151] mx-auto mb-4" />
          <h3 className="text-white font-semibold mb-2">No team members yet</h3>
          <Link href="/admin/team/new" className="text-sm text-[#D44500] hover:underline">
            Add your first team member
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {members.map((member) => (
            <div key={member.id} className="rounded-xl border border-[#1f2937] bg-[#111827] p-5">
              <div className="flex items-start gap-4">
                <Avatar className="w-12 h-12 shrink-0">
                  <AvatarImage src={member.imageUrl ?? ""} />
                  <AvatarFallback>{getInitials(member.name)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="font-semibold text-white truncate">{member.name}</h3>
                      <p className="text-xs text-[#D44500] mt-0.5">{member.role}</p>
                    </div>
                    <Link
                      href={`/admin/team/${member.id}`}
                      className="p-1.5 rounded-lg text-[#6b7280] hover:text-[#60a5fa] hover:bg-[#1f2937] transition-colors shrink-0"
                    >
                      <Edit className="w-4 h-4" />
                    </Link>
                  </div>
                  {member.bio && (
                    <p className="text-xs text-[#9ca3af] mt-2 line-clamp-2">{member.bio}</p>
                  )}
                  <div className="flex items-center gap-2 mt-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${member.isActive ? "bg-[#F07000]/15 text-[#F07000]" : "bg-[#ef4444]/15 text-[#ef4444]"}`}>
                      {member.isActive ? "Active" : "Inactive"}
                    </span>
                    <span className="text-xs text-[#6b7280]">Order: {member.order}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
