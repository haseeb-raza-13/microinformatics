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
  Clock, Users, BookOpen, CheckCircle2, Globe,
  BarChart2, ExternalLink, Play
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
  let materialsUrl: string | null = null;
  if (session) {
    const enrollment = await prisma.enrollment.findUnique({
      where: { userId_courseId: { userId: session.user.id, courseId: course.id } },
    });
    isEnrolled = hasCourseAccess(enrollment);
    if (isEnrolled) {
      const materials = await prisma.course.findUnique({
        where: { id: course.id },
        select: { materialsUrl: true },
      });
      materialsUrl = materials?.materialsUrl || null;
    }
  }

  return (
    <div className="min-h-screen bg-paper">
      {/* Hero */}
      <div className="bg-gradient-to-br from-sand to-paper border-b border-line">
        <div className="container-wide py-12">
          <div className="grid md:grid-cols-3 gap-10">
            <div className="md:col-span-2">
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="data_science">{getCategoryLabel(course.category)}</Badge>
                <Badge variant={course.level.toLowerCase() as "beginner" | "intermediate" | "advanced"}>
                  {course.level.charAt(0) + course.level.slice(1).toLowerCase()}
                </Badge>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-ink mb-4">{course.title}</h1>
              <p className="text-lg text-muted mb-6">{course.description}</p>

              <div className="flex flex-wrap items-center gap-5 text-base text-muted">
                {course._count.enrollments > 0 && (
                <span className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-primary" />
                  {course._count.enrollments} students
                </span>
                )}
                {course.durationHours && (
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-primary" />
                    {formatDuration(course.durationHours)}
                  </span>
                )}
                {totalLessons > 0 && (
                <span className="flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-primary" />
                  {totalLessons} lessons
                </span>
                )}
                <span className="flex items-center gap-1.5">
                  <Globe className="w-4 h-4 text-primary" />
                  {course.language}
                </span>
                <span className="flex items-center gap-1.5">
                  <BarChart2 className="w-4 h-4 text-primary" />
                  {course.level.charAt(0) + course.level.slice(1).toLowerCase()}
                </span>
              </div>

              <div className="mt-4 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-sm font-bold">
                  {course.instructor.name.charAt(0)}
                </div>
                <span className="text-base text-body">
                  Instructor: <span className="text-ink font-medium">{course.instructor.name}</span>
                </span>
              </div>
            </div>

            {/* Enroll Card */}
            <div className="md:col-span-1">
              <div className="sticky top-24 rounded-3xl border border-line bg-white p-6">
                <div className="text-3xl font-bold text-ink mb-1">
                  {formatCurrency(course.price, course.currency)}
                </div>
                {course.price === 0 && (
                  <p className="text-base text-[#10b981] mb-4">No fee</p>
                )}

                <EnrollButton
                  courseId={course.id}
                  courseSlug={course.slug}
                  courseTitle={course.title}
                  price={course.price}
                  isEnrolled={isEnrolled}
                  isLoggedIn={!!session}
                />
                {materialsUrl && (
                  <Button variant="outline" size="lg" className="w-full mt-3" asChild>
                    <a href={materialsUrl} target="_blank" rel="noopener noreferrer">
                      Open course materials <ExternalLink className="w-4 h-4" />
                    </a>
                  </Button>
                )}

                {course.previewVideoUrl && (
                  <Button variant="outline" size="lg" className="w-full mt-3" asChild>
                    <a href={course.previewVideoUrl} target="_blank" rel="noopener noreferrer">
                      <Play className="w-4 h-4" /> Watch the preview
                    </a>
                  </Button>
                )}

                <Separator className="my-4" />

                <div className="space-y-2 text-base text-muted">
                  {[
                    ...(totalLessons > 0 ? [{ icon: BookOpen, text: `${totalLessons} lessons` }] : []),
                    { icon: Clock, text: course.durationHours ? formatDuration(course.durationHours) : "Self-paced" },
                  ].map(({ icon: Icon, text }) => (
                    <div key={text} className="flex items-center gap-2">
                      <Icon className="w-4 h-4 text-primary" />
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
            {course.longDescription && (
              <div>
                <h2 className="text-xl font-bold text-ink mb-4">About this course</h2>
                <div className="prose-content" dangerouslySetInnerHTML={{ __html: course.longDescription }} />
              </div>
            )}

            {/* What you'll learn */}
            {whatYouLearn.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-ink mb-4">What you&apos;ll learn</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {whatYouLearn.map((item: string) => (
                    <div key={item} className="flex items-start gap-2 text-base text-body">
                      <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Curriculum */}
            {totalLessons > 0 && (
              <div>
                <h2 className="text-xl font-bold text-ink mb-4">Course Curriculum</h2>
                <CurriculumAccordion sections={course.sections} isEnrolled={isEnrolled} />
              </div>
            )}

            {/* About instructor */}
            <div>
              <h2 className="text-xl font-bold text-ink mb-4">About the Instructor</h2>
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white text-xl font-bold shrink-0">
                  {course.instructor.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-ink">{course.instructor.name}</h3>
                  {course.instructor.bio && (
                    <p className="text-base text-muted mt-1 leading-relaxed">{course.instructor.bio}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar (prerequisites + tags) */}
          <div className="md:col-span-1 space-y-6">
            {course.prerequisites && (
              <div className="rounded-3xl border border-line bg-white p-5">
                <h3 className="font-semibold text-ink mb-3">Prerequisites</h3>
                <p className="text-base text-muted leading-relaxed">{course.prerequisites}</p>
              </div>
            )}
            {tags.length > 0 && (
              <div className="rounded-3xl border border-line bg-white p-5">
                <h3 className="font-semibold text-ink mb-3">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag: string) => (
                    <span key={tag} className="px-2.5 py-1 rounded-full text-sm bg-line text-muted border border-line">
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
