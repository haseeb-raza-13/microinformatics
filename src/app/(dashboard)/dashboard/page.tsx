import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { BookOpen, Award, Clock, ArrowRight } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { formatDateShort } from "@/lib/utils";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session) return null;

  const [enrollments, certificates] = await Promise.all([
    prisma.enrollment.findMany({
      where: { userId: session.user.id },
      include: {
        course: {
          select: { id: true, title: true, slug: true, thumbnailUrl: true, sections: { include: { lessons: { select: { id: true } } } } },
        },
      },
      orderBy: { enrolledAt: "desc" },
      take: 5,
    }),
    prisma.certificate.count({ where: { userId: session.user.id } }),
  ]);

  // Compute per-course progress
  const enrollmentData = await Promise.all(
    enrollments.map(async (e) => {
      const totalLessons = e.course.sections.reduce((a, s) => a + s.lessons.length, 0);
      const completedLessons = await prisma.lessonProgress.count({
        where: { userId: session.user.id, completed: true, lesson: { section: { courseId: e.courseId } } },
      });
      const pct = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
      return { ...e, pct, totalLessons, completedLessons };
    })
  );

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">
          Welcome back, {session.user.name?.split(" ")[0]}
        </h1>
        <p className="text-[#9ca3af] mt-1">Here&apos;s your learning overview</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { icon: BookOpen, value: enrollments.length, label: "Enrolled Courses", color: "#D44500" },
          { icon: Award, value: certificates, label: "Certificates", color: "#F07000" },
          { icon: Clock, value: enrollmentData.filter(e => e.pct > 0 && e.pct < 100).length, label: "In Progress", color: "#f59e0b" },
        ].map(({ icon: Icon, value, label, color }) => (
          <div key={label} className="rounded-xl border border-[#1f2937] bg-[#111827] p-5 text-center">
            <div className="w-10 h-10 rounded-xl mx-auto mb-3 flex items-center justify-center"
              style={{ background: `${color}20`, border: `1px solid ${color}30` }}>
              <Icon className="w-5 h-5" style={{ color }} />
            </div>
            <div className="text-2xl font-bold text-white">{value}</div>
            <div className="text-xs text-[#6b7280] mt-1">{label}</div>
          </div>
        ))}
      </div>

      {/* Recent Courses */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-white">My Courses</h2>
          <Link href="/dashboard/courses" className="text-sm text-[#D44500] hover:text-[#60a5fa]">
            View all
          </Link>
        </div>
        <div className="space-y-3">
          {enrollmentData.length === 0 ? (
            <div className="text-center py-10 text-[#9ca3af]">
              No courses yet.{" "}
              <Link href="/courses" className="text-[#D44500] hover:underline">Browse courses</Link>
            </div>
          ) : (
            enrollmentData.map((e) => (
              <div key={e.id} className="rounded-xl border border-[#1f2937] bg-[#111827] p-4 flex items-center gap-4">
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-white text-sm truncate">{e.course.title}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <Progress value={e.pct} className="flex-1 h-1.5" />
                    <span className="text-xs text-[#6b7280] shrink-0">{e.pct}%</span>
                  </div>
                  <p className="text-xs text-[#6b7280] mt-1">
                    {e.completedLessons}/{e.totalLessons} lessons · Enrolled {formatDateShort(e.enrolledAt)}
                  </p>
                </div>
                <Link
                  href={`/courses/${e.course.slug}/learn`}
                  className="shrink-0 flex items-center gap-1 text-xs text-[#D44500] hover:text-[#60a5fa] font-medium"
                >
                  {e.pct === 0 ? "Start" : e.pct === 100 ? "Review" : "Continue"}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
