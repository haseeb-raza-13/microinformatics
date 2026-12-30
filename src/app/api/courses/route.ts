import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { courseSchema } from "@/lib/validations";
import { COURSE_CATEGORIES, COURSE_LEVELS } from "@/constants/courses";
import type { CourseCategory, CourseLevel } from "@/generated/prisma/client";
import { forbidden, getAdminSession, getPagination, invalid, readJson, writeError } from "@/lib/api";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const level = searchParams.get("level");
  const search = searchParams.get("search");
  const { page, limit, skip } = getPagination(searchParams);
  const featured = searchParams.get("featured");

  const where = {
    status: "PUBLISHED" as const,
    ...(COURSE_CATEGORIES.some((c) => c.value === category) && { category: category as CourseCategory }),
    ...(COURSE_LEVELS.some((l) => l.value === level) && { level: level as CourseLevel }),
    ...(featured === "true" && { featured: true }),
    ...(search && {
      OR: [
        { title: { contains: search } },
        { description: { contains: search } },
        { tags: { array_contains: search } },
      ],
    }),
  };

  const [courses, total] = await Promise.all([
    prisma.course.findMany({
      where,
      skip,
      take: limit,
      include: {
        instructor: { select: { id: true, name: true, image: true } },
        _count: { select: { enrollments: true, reviews: true } },
      },
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
    }),
    prisma.course.count({ where }),
  ]);

  return NextResponse.json({
    courses,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return forbidden();

  const parsed = courseSchema.safeParse(await readJson(req));
  if (!parsed.success) return invalid(parsed.error);
  const { whatYouLearn = [], tags = [], ...data } = parsed.data;

  try {
    const course = await prisma.course.create({
      data: { ...data, whatYouLearn, tags, instructorId: session.user.id },
    });
    return NextResponse.json(course, { status: 201 });
  } catch (error) {
    return writeError(error);
  }
}
