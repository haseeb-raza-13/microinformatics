import { notFound, redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { LessonPlayer } from "@/components/courses/lesson-player";
import { offersCertificate } from "@/lib/certificates";
import { hasCourseAccess } from "@/lib/access";

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lesson?: string }>;
}

export default async function LearnPage({ params, searchParams }: PageProps) {
  const session = await getServerSession(authOptions);
  if (!session) redirect(`/login?callbackUrl=/courses/${(await params).slug}/learn`);

  const { slug } = await params;
  const { lesson: lessonId } = await searchParams;

  const course = await prisma.course.findFirst({
    where: { slug, status: "PUBLISHED" },
    include: {
      sections: {
        orderBy: { order: "asc" },
        include: { lessons: { orderBy: { order: "asc" } } },
      },
    },
  });

  if (!course) notFound();

  // Check enrollment
  const enrollment = await prisma.enrollment.findUnique({
    where: { userId_courseId: { userId: session.user.id, courseId: course.id } },
  });
  if (!hasCourseAccess(enrollment)) redirect(`/courses/${slug}`);

  // Read only now that access is confirmed.
  const { materialsUrl } = await prisma.course.findUniqueOrThrow({
    where: { id: course.id },
    select: { materialsUrl: true },
  });

  // Get first lesson if none selected
  const firstLesson = course.sections[0]?.lessons[0];
  const currentLessonId = lessonId ?? firstLesson?.id;

  const currentLesson = await prisma.lesson.findFirst({
    where: {
      id: currentLessonId ?? "",
      section: { courseId: course.id },
    },
  });

  // Get progress
  const progressItems = await prisma.lessonProgress.findMany({
    where: { userId: session.user.id, lesson: { section: { courseId: course.id } } },
  });
  const completedLessonIds = new Set(progressItems.filter(p => p.completed).map(p => p.lessonId));

  return (
    <LessonPlayer
      course={course}
      currentLesson={currentLesson}
      completedLessonIds={completedLessonIds}
      userId={session.user.id}
      materialsUrl={materialsUrl || null}
      offersCertificate={offersCertificate(course.sections.flatMap((s) => s.lessons))}
    />
  );
}
