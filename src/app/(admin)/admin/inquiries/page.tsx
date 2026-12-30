import { prisma } from "@/lib/prisma";
import { InquiriesTable } from "@/components/admin/inquiries-table";
import { MessageSquare } from "lucide-react";

export default async function AdminInquiriesPage() {
  const inquiries = await prisma.inquiry.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Inquiries</h1>
        <p className="text-[#9ca3af] mt-1">
          {inquiries.filter((i) => i.status === "NEW").length} new ·{" "}
          {inquiries.length} total
        </p>
      </div>

      {inquiries.length === 0 ? (
        <div className="rounded-xl border border-[#1f2937] bg-[#111827] py-16 text-center">
          <MessageSquare className="w-12 h-12 text-[#374151] mx-auto mb-4" />
          <h3 className="text-white font-semibold">No inquiries yet</h3>
        </div>
      ) : (
        <InquiriesTable initialInquiries={inquiries} />
      )}
    </div>
  );
}
