import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { sendEnrollmentConfirmation } from "@/lib/mail";
import { hasCourseAccess } from "@/lib/access";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Please sign in to enroll" }, { status: 401 });
  }

  const { id } = await params;
  const course = await prisma.course.findUnique({
    where: { id },
    include: { instructor: { select: { name: true } } },
  });

  if (!course || course.status !== "PUBLISHED") {
    return NextResponse.json({ error: "Course not found" }, { status: 404 });
  }

  // Check if already enrolled
  const existing = await prisma.enrollment.findUnique({
    where: { userId_courseId: { userId: session.user.id, courseId: id } },
  });
  if (existing && !hasCourseAccess(existing)) {
    return NextResponse.json(
      { error: "Your access to this course has ended. Please contact us." },
      { status: 403 }
    );
  }
  if (existing) {
    return NextResponse.json({ error: "Already enrolled", enrolled: true }, { status: 409 });
  }

  // Free course — enroll immediately
  if (course.price === 0) {
    const enrollment = await prisma.enrollment.create({
      data: { userId: session.user.id, courseId: id, paidAmount: 0, status: "ACTIVE" },
    });

    await sendEnrollmentConfirmation({
      name: session.user.name ?? "Student",
      email: session.user.email ?? "",
      courseName: course.title,
    }).catch(console.error);

    return NextResponse.json({ enrolled: true, enrollment });
  }

  // Online payment is not open yet; an admin enrols paying students for now.
  return NextResponse.json(
    { error: "Online payment is not available yet. Please contact us to enrol." },
    { status: 402 }
  );
}
