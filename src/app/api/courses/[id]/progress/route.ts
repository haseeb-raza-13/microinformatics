import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";
import { hasCourseAccess } from "@/lib/access";
import { invalid, readJson } from "@/lib/api";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id: courseId } = await params;
  const parsed = z.object({ lessonId: z.string().min(1).max(190) }).safeParse(await readJson(req));
  if (!parsed.success) return invalid(parsed.error);
  const { lessonId } = parsed.data;

  // Verify enrollment
  const enrollment = await prisma.enrollment.findUnique({
    where: { userId_courseId: { userId: session.user.id, courseId } },
  });
  if (!hasCourseAccess(enrollment)) return NextResponse.json({ error: "Not enrolled" }, { status: 403 });

  const lesson = await prisma.lesson.findFirst({
    where: { id: lessonId, section: { courseId } },
    select: { id: true },
  });
  if (!lesson) return NextResponse.json({ error: "Lesson not found" }, { status: 404 });

  // Mark lesson complete
  await prisma.lessonProgress.upsert({
    where: { userId_lessonId: { userId: session.user.id, lessonId } },
    create: { userId: session.user.id, lessonId, completed: true, completedAt: new Date() },
    update: { completed: true, completedAt: new Date() },
  });

  // Check if all lessons complete → finish the course
  const [totalLessons, completedLessons] = await Promise.all([
    prisma.lesson.count({ where: { section: { courseId } } }),
    prisma.lessonProgress.count({
      where: {
        userId: session.user.id,
        completed: true,
        lesson: { section: { courseId } },
      },
    }),
  ]);

  // Finishing the lessons does not issue a certificate by itself. Certificates
  // need the course requirements to be checked and are issued separately.
  const finished = completedLessons >= totalLessons;
  if (finished && enrollment?.status === "ACTIVE") {
    await prisma.enrollment.update({
      where: { userId_courseId: { userId: session.user.id, courseId } },
      data: { status: "COMPLETED", completedAt: new Date() },
    });
  }

  return NextResponse.json({
    success: true,
    finished,
    progress: Math.round((completedLessons / totalLessons) * 100),
  });
}
