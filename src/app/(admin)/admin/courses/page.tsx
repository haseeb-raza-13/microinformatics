import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus, Edit, Eye, BookOpen } from "lucide-react";
import { formatCurrency, formatDateShort } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export default async function AdminCoursesPage() {
  const courses = await prisma.course.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      instructor: { select: { name: true } },
      _count: { select: { enrollments: true, sections: true } },
    },
  });

  const statusColors: Record<string, string> = {
    PUBLISHED: "#F07000",
    DRAFT: "#6b7280",
    ARCHIVED: "#ef4444",
  };

  const categoryLabels: Record<string, string> = {
    DATA_SCIENCE: "Data Science",
    AI: "AI",
    BIOINFORMATICS: "Bioinformatics",
    RESEARCH: "Research",
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Courses</h1>
          <p className="text-[#9ca3af] mt-1">{courses.length} total courses</p>
        </div>
        <Link
          href="/admin/courses/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D44500] text-white text-sm font-semibold hover:bg-[#B83C00] transition-colors"
        >
          <Plus className="w-4 h-4" /> New Course
        </Link>
      </div>

      {courses.length === 0 ? (
        <div className="rounded-xl border border-[#1f2937] bg-[#111827] py-16 text-center">
          <BookOpen className="w-12 h-12 text-[#374151] mx-auto mb-4" />
          <h3 className="text-white font-semibold mb-2">No courses yet</h3>
          <Link href="/admin/courses/new" className="text-sm text-[#D44500] hover:underline">
            Create your first course
          </Link>
        </div>
      ) : (
        <div className="rounded-xl border border-[#1f2937] bg-[#111827] overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#1f2937] text-[#6b7280] text-xs uppercase tracking-wider">
                <th className="text-left px-5 py-3">Course</th>
                <th className="text-left px-4 py-3">Category</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-right px-4 py-3">Price</th>
                <th className="text-right px-4 py-3">Enrolled</th>
                <th className="text-right px-4 py-3">Created</th>
                <th className="text-right px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1f2937]">
              {courses.map((course) => (
                <tr key={course.id} className="hover:bg-[#0a0f1e]/50 transition-colors">
                  <td className="px-5 py-4">
                    <div>
                      <p className="font-medium text-white line-clamp-1">{course.title}</p>
                      <p className="text-xs text-[#6b7280] mt-0.5">by {course.instructor.name}</p>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <Badge variant={course.category.toLowerCase() as "data_science" | "ai" | "bioinformatics" | "research"}>{categoryLabels[course.category] ?? course.category}</Badge>
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                      style={{
                        background: `${statusColors[course.status]}20`,
                        color: statusColors[course.status],
                      }}
                    >
                      {course.status}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-right text-white">
                    {course.price === 0 ? (
                      <span className="text-[#F07000] font-medium">Free</span>
                    ) : (
                      formatCurrency(course.price)
                    )}
                  </td>
                  <td className="px-4 py-4 text-right text-[#9ca3af]">
                    {course._count.enrollments}
                  </td>
                  <td className="px-4 py-4 text-right text-[#6b7280] text-xs">
                    {formatDateShort(course.createdAt)}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/courses/${course.slug}`}
                        target="_blank"
                        className="p-1.5 rounded-lg text-[#6b7280] hover:text-white hover:bg-[#1f2937] transition-colors"
                        title="View"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>
                      <Link
                        href={`/admin/courses/${course.id}`}
                        className="p-1.5 rounded-lg text-[#6b7280] hover:text-[#60a5fa] hover:bg-[#1f2937] transition-colors"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
