import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { forbidden, getAdminSession } from "@/lib/api";

export async function GET() {
  if (!(await getAdminSession())) return forbidden();

  const [
    totalUsers,
    totalCourses,
    totalEnrollments,
    totalRevenue,
    totalInquiries,
    newInquiries,
    publishedCourses,
    publishedPosts,
    recentEnrollments,
  ] = await Promise.all([
    prisma.user.count(),
    prisma.course.count(),
    prisma.enrollment.count(),
    prisma.enrollment.aggregate({ _sum: { paidAmount: true }, where: { status: { not: "REFUNDED" } } }),
    prisma.inquiry.count(),
    prisma.inquiry.count({ where: { status: "NEW" } }),
    prisma.course.count({ where: { status: "PUBLISHED" } }),
    prisma.blogPost.count({ where: { status: "PUBLISHED" } }),
    prisma.enrollment.findMany({
      take: 5,
      orderBy: { enrolledAt: "desc" },
      include: {
        user: { select: { name: true, email: true } },
        course: { select: { title: true } },
      },
    }),
  ]);

  return NextResponse.json({
    totalUsers,
    totalCourses,
    publishedCourses,
    totalEnrollments,
    totalRevenue: totalRevenue._sum.paidAmount ?? 0,
    totalInquiries,
    newInquiries,
    publishedPosts,
    recentEnrollments,
  });
}
