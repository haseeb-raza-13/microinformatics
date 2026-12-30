import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { SectionHeader } from "@/components/shared/section-header";
import { CourseCard } from "@/components/courses/course-card";

async function getFeaturedCourses() {
  return prisma.course.findMany({
    where: { status: "PUBLISHED", featured: true },
    take: 6,
    include: {
      instructor: { select: { name: true, image: true } },
      _count: { select: { enrollments: true } },
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function FeaturedCoursesSection() {
  const courses = await getFeaturedCourses();
  if (!courses.length) return null;

  return (
    <section className="py-24 bg-white">
      <div className="container-wide">
        <div className="flex items-end justify-between mb-12">
          <SectionHeader
            badge="Featured Courses"
            title="Start Learning"
            titleHighlight="Today"
            description="Expert-led courses in Data Science, AI, and Bioinformatics"
          />
          <Link
            href="/courses"
            className="hidden md:flex items-center gap-2 text-sm text-[#D44500] hover:text-[#B83C00] transition-colors font-medium shrink-0 mb-12"
          >
            View all courses <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course: (typeof courses)[0]) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

        <div className="text-center mt-10 md:hidden">
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 text-sm text-[#D44500] hover:text-[#B83C00] transition-colors font-medium"
          >
            View all courses <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
