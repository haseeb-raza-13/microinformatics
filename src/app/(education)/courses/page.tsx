import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { PageHero } from "@/components/shared/page-hero";
import { CourseCard } from "@/components/courses/course-card";
import { CourseFilters } from "@/components/courses/course-filters";
import { EmptyState } from "@/components/shared/empty-state";
import { BookOpen } from "lucide-react";
import { COURSE_CATEGORIES, COURSE_LEVELS } from "@/constants/courses";

export const metadata: Metadata = {
  title: "Courses",
  description: "Browse our courses in Data Science, AI, Bioinformatics, and Research.",
};

interface PageProps {
  searchParams: Promise<{ category?: string; level?: string; search?: string; page?: string }>;
}

export default async function CoursesPage({ searchParams }: PageProps) {
  const { category, level, search, page: pageStr } = await searchParams;
  const page = Math.max(1, Number.parseInt(pageStr ?? "1", 10) || 1);
  const limit = 12;

  const where = {
    status: "PUBLISHED" as const,
    ...(category && COURSE_CATEGORIES.some((c) => c.value === category) && {
      category: category as import("@/generated/prisma/client").CourseCategory,
    }),
    ...(level && COURSE_LEVELS.some((l) => l.value === level) && {
      level: level as import("@/generated/prisma/client").CourseLevel,
    }),
    ...(search && {
      OR: [
        { title: { contains: search } },
        { description: { contains: search } },
      ],
    }),
  };

  const [courses, total] = await Promise.all([
    prisma.course.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      include: {
        instructor: { select: { name: true, image: true } },
        _count: { select: { enrollments: true } },
      },
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
    }),
    prisma.course.count({ where }),
  ]);

  return (
    <>
      <PageHero
        badge="Our Courses"
        title="Learn from"
        titleHighlight="Industry Experts"
        description="Master Data Science, Artificial Intelligence, Bioinformatics, and Research with hands-on, project-based courses."
      />

      <section className="py-12 bg-white min-h-[60vh]">
        <div className="container-wide">
          <CourseFilters
            activeCategory={category}
            activeLevel={level}
            search={search}
            total={total}
          />

          {courses.length === 0 ? (
            <EmptyState
              icon={BookOpen}
              title="No courses found"
              description="Try adjusting your filters or search term."
            />
          ) : (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-8">
                {courses.map((course: (typeof courses)[0]) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>

              {/* Pagination */}
              {total > limit && (
                <div className="flex items-center justify-center gap-2 mt-10">
                  <span className="text-sm text-[#64748b]">
                    Showing {(page - 1) * limit + 1}–{Math.min(page * limit, total)} of {total} courses
                  </span>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
