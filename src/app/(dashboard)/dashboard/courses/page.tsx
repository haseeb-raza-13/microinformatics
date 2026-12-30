import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, BookOpen, CheckCircle2 } from "lucide-react";
import { formatDateShort } from "@/lib/utils";

export default async function DashboardCoursesPage() {
  const session = await getServerSession(authOptions);
  if (!session) return null;

  const enrollments = await prisma.enrollment.findMany({
    where: { userId: session.user.id },
    include: {
      course: {
        select: {
          id: true,
          title: true,
          slug: true,
          thumbnailUrl: true,
          category: true,
          level: true,
          sections: { include: { lessons: { select: { id: true } } } },
        },
      },
    },
    orderBy: { enrolledAt: "desc" },
  });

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

  const categoryLabels: Record<string, string> = {
    DATA_SCIENCE: "Data Science",
    AI: "AI",
    BIOINFORMATICS: "Bioinformatics",
    RESEARCH: "Research",
  };

  const levelLabels: Record<string, string> = {
    BEGINNER: "Beginner",
    INTERMEDIATE: "Intermediate",
    ADVANCED: "Advanced",
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">My Courses</h1>
          <p className="text-[#9ca3af] mt-1">{enrollments.length} enrolled course{enrollments.length !== 1 ? "s" : ""}</p>
        </div>
        <Link
          href="/courses"
          className="text-sm text-[#D44500] hover:text-[#60a5fa] flex items-center gap-1"
        >
          Browse more <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {enrollmentData.length === 0 ? (
        <div className="rounded-xl border border-[#1f2937] bg-[#111827] py-16 text-center">
          <BookOpen className="w-12 h-12 text-[#374151] mx-auto mb-4" />
          <h3 className="text-white font-semibold mb-2">No courses yet</h3>
          <p className="text-sm text-[#9ca3af] mb-6">Enroll in a course to start learning</p>
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#D44500] text-white text-sm font-medium hover:bg-[#B83C00] transition-colors"
          >
            Explore Courses
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {enrollmentData.map((e) => (
            <div key={e.id} className="rounded-xl border border-[#1f2937] bg-[#111827] p-5">
              <div className="flex items-start gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <Badge variant={e.course.category.toLowerCase() as "data_science" | "ai" | "bioinformatics" | "research"}>{categoryLabels[e.course.category] ?? e.course.category}</Badge>
                    <Badge variant={e.course.level.toLowerCase() as "beginner" | "intermediate" | "advanced"}>{levelLabels[e.course.level] ?? e.course.level}</Badge>
                    {e.pct === 100 && (
                      <span className="inline-flex items-center gap-1 text-xs text-[#F07000] font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Completed
                      </span>
                    )}
                  </div>
                  <h3 className="font-semibold text-white mt-2 mb-3">{e.course.title}</h3>
                  <div className="flex items-center gap-3 mb-1">
                    <Progress value={e.pct} className="flex-1 h-2" />
                    <span className="text-xs text-[#9ca3af] shrink-0 w-10 text-right">{e.pct}%</span>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-xs text-[#6b7280]">
                      {e.completedLessons}/{e.totalLessons} lessons · Enrolled {formatDateShort(e.enrolledAt)}
                    </p>
                    <Link
                      href={`/courses/${e.course.slug}/learn`}
                      className="inline-flex items-center gap-1 text-xs text-[#D44500] hover:text-[#60a5fa] font-medium"
                    >
                      {e.pct === 0 ? "Start" : e.pct === 100 ? "Review" : "Continue"}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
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
