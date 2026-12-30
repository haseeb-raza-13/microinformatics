import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { hasCourseAccess } from "@/lib/access";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { formatCurrency, formatDuration, toStringArray } from "@/lib/utils";
import { getCategoryLabel } from "@/constants/courses";
import { EnrollButton } from "@/components/courses/enroll-button";
import { CurriculumAccordion } from "@/components/courses/curriculum-accordion";
import {
  Clock, Users, BookOpen, Star, CheckCircle2, Globe,
  BarChart2, Award
} from "lucide-react";

interface PageProps { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = await prisma.course.findFirst({
    where: { slug, status: "PUBLISHED" },
    select: { title: true, description: true },
  });
  return { title: course?.title ?? "Course", description: course?.description };
}

export default async function CourseDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const session = await getServerSession(authOptions);

  const course = await prisma.course.findFirst({
    where: { slug, status: "PUBLISHED" },
    include: {
      instructor: { select: { id: true, name: true, image: true, bio: true } },
      sections: {
        orderBy: { order: "asc" },
        include: {
          lessons: {
            orderBy: { order: "asc" },
            select: { id: true, title: true, slug: true, type: true, duration: true, isFree: true },
          },
        },
      },
      _count: { select: { enrollments: true, reviews: true } },
    },
  });

  if (!course) notFound();

  const totalLessons = course.sections.reduce((acc, s) => acc + s.lessons.length, 0);

  const whatYouLearn = toStringArray(course.whatYouLearn);
  const tags = toStringArray(course.tags);

  let isEnrolled = false;
  if (session) {
    const enrollment = await prisma.enrollment.findUnique({
      where: { userId_courseId: { userId: session.user.id, courseId: course.id } },
    });
    isEnrolled = hasCourseAccess(enrollment);
  }

  return (
    <div className="min-h-screen bg-[#0a0f1e]">
      {/* Hero */}
      <div className="bg-gradient-to-br from-[#060b16] to-[#0a0f1e] border-b border-[#1f2937]">
        <div className="container-wide py-12">
          <div className="grid md:grid-cols-3 gap-10">
            <div className="md:col-span-2">
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="data_science">{getCategoryLabel(course.category)}</Badge>
                <Badge variant={course.level.toLowerCase() as "beginner" | "intermediate" | "advanced"}>
                  {course.level.charAt(0) + course.level.slice(1).toLowerCase()}
                </Badge>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{course.title}</h1>
              <p className="text-lg text-[#9ca3af] mb-6">{course.description}</p>

              <div className="flex flex-wrap items-center gap-5 text-sm text-[#9ca3af]">
                <span className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-[#D44500]" />
                  {course._count.enrollments} students
                </span>
                {course.durationHours && (
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#D44500]" />
                    {formatDuration(course.durationHours)}
                  </span>
                )}
                <span className="flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-[#D44500]" />
                  {totalLessons} lessons
                </span>
                <span className="flex items-center gap-1.5">
                  <Globe className="w-4 h-4 text-[#D44500]" />
                  {course.language}
                </span>
                <span className="flex items-center gap-1.5">
                  <BarChart2 className="w-4 h-4 text-[#D44500]" />
                  {course.level.charAt(0) + course.level.slice(1).toLowerCase()}
                </span>
              </div>

              <div className="mt-4 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#D44500] to-[#F07000] flex items-center justify-center text-white text-xs font-bold">
                  {course.instructor.name.charAt(0)}
                </div>
                <span className="text-sm text-[#d1d5db]">
                  Instructor: <span className="text-white font-medium">{course.instructor.name}</span>
                </span>
              </div>
            </div>

            {/* Enroll Card */}
            <div className="md:col-span-1">
              <div className="sticky top-24 rounded-2xl border border-[#1f2937] bg-[#111827] p-6">
                <div className="text-3xl font-bold text-white mb-1">
                  {formatCurrency(course.price, course.currency)}
                </div>
                {course.price === 0 && (
                  <p className="text-sm text-[#10b981] mb-4">Free forever</p>
                )}

                <EnrollButton
                  courseId={course.id}
                  courseSlug={course.slug}
                  price={course.price}
                  isEnrolled={isEnrolled}
                  isLoggedIn={!!session}
                />

                <Separator className="my-4" />

                <div className="space-y-2 text-sm text-[#9ca3af]">
                  {[
                    { icon: BookOpen, text: `${totalLessons} lessons` },
                    { icon: Clock, text: course.durationHours ? formatDuration(course.durationHours) : "Self-paced" },
                    { icon: Award, text: "Certificate of completion" },
                    { icon: Globe, text: "Full lifetime access" },
                  ].map(({ icon: Icon, text }) => (
                    <div key={text} className="flex items-center gap-2">
                      <Icon className="w-4 h-4 text-[#D44500]" />
                      {text}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="container-wide py-12">
        <div className="grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2 space-y-10">
            {/* What you'll learn */}
            {whatYouLearn.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-white mb-4">What you&apos;ll learn</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {whatYouLearn.map((item: string) => (
                    <div key={item} className="flex items-start gap-2 text-sm text-[#d1d5db]">
                      <CheckCircle2 className="w-4 h-4 text-[#F07000] mt-0.5 shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Curriculum */}
            <div>
              <h2 className="text-xl font-bold text-white mb-4">Course Curriculum</h2>
              <CurriculumAccordion sections={course.sections} isEnrolled={isEnrolled} />
            </div>

            {/* About instructor */}
            <div>
              <h2 className="text-xl font-bold text-white mb-4">About the Instructor</h2>
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#D44500] to-[#F07000] flex items-center justify-center text-white text-xl font-bold shrink-0">
                  {course.instructor.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-white">{course.instructor.name}</h3>
                  {course.instructor.bio && (
                    <p className="text-sm text-[#9ca3af] mt-1 leading-relaxed">{course.instructor.bio}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar (prerequisites + tags) */}
          <div className="md:col-span-1 space-y-6">
            {course.prerequisites && (
              <div className="rounded-xl border border-[#1f2937] bg-[#111827] p-5">
                <h3 className="font-semibold text-white mb-3">Prerequisites</h3>
                <p className="text-sm text-[#9ca3af] leading-relaxed">{course.prerequisites}</p>
              </div>
            )}
            {tags.length > 0 && (
              <div className="rounded-xl border border-[#1f2937] bg-[#111827] p-5">
                <h3 className="font-semibold text-white mb-3">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag: string) => (
                    <span key={tag} className="px-2.5 py-1 rounded-full text-xs bg-[#1f2937] text-[#9ca3af] border border-[#374151]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
