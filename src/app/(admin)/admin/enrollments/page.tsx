import { GraduationCap } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatCurrency, formatDateShort } from "@/lib/utils";

// shortcut: only the newest 200 are listed, add page links when there are more enrollments than that.
const LIMIT = 200;

export default async function AdminEnrollmentsPage() {
  const [total, enrollments] = await Promise.all([
    prisma.enrollment.count(),
    prisma.enrollment.findMany({
      take: LIMIT,
      orderBy: { enrolledAt: "desc" },
      include: {
        user: { select: { name: true, email: true } },
        course: { select: { title: true } },
      },
    }),
  ]);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">Enrollments</h1>
        <p className="text-muted mt-1">
          {total} total enrollments{total > enrollments.length && `, showing the newest ${enrollments.length}`}
        </p>
      </div>

      {enrollments.length === 0 ? (
        <div className="rounded-xl border border-[#1f2937] bg-[#111827] py-16 text-center">
          <GraduationCap className="w-12 h-12 text-[#374151] mx-auto mb-4" />
          <h2 className="text-white font-semibold">No enrollments yet</h2>
        </div>
      ) : (
        <div className="rounded-xl border border-[#1f2937] bg-[#111827] overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#1f2937] text-[#9ca3af] text-xs uppercase tracking-wider">
                <th className="text-left px-5 py-3">Student</th>
                <th className="text-left px-4 py-3">Course</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-right px-4 py-3">Paid</th>
                <th className="text-right px-5 py-3">Enrolled</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1f2937]">
              {enrollments.map((enrollment) => (
                <tr key={enrollment.id}>
                  <td className="px-5 py-4">
                    <p className="font-medium text-white">{enrollment.user.name}</p>
                    <p className="text-xs text-[#9ca3af] mt-0.5">{enrollment.user.email}</p>
                  </td>
                  <td className="px-4 py-4 text-white">{enrollment.course.title}</td>
                  <td className="px-4 py-4 text-[#9ca3af]">{enrollment.status}</td>
                  <td className="px-4 py-4 text-right text-white whitespace-nowrap">{formatCurrency(enrollment.paidAmount)}</td>
                  <td className="px-5 py-4 text-right text-xs text-[#9ca3af] whitespace-nowrap">{formatDateShort(enrollment.enrolledAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
