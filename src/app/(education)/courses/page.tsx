import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { publicQuery } from "@/lib/public-query";
import { ProgramList } from "@/components/shared/program-list";
import { SectionHeader } from "@/components/shared/section-header";
import { PageHero } from "@/components/shared/page-hero";
import { CourseCard } from "@/components/courses/course-card";
import { CourseFilters } from "@/components/courses/course-filters";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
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

  const found = await publicQuery(() => Promise.all([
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
  ]));
  const [courses, total] = found ?? [[], 0];
  const pageLink = (to: number) =>
    `/courses?${new URLSearchParams({ ...(category && { category }), ...(level && { level }), ...(search && { search }), page: String(to) })}`;

  return (
    <>
      <PageHero
        badge="Our Courses"
        title="Courses in biology,"
        titleHighlight="data and AI"
        description="Start with the basics or go deeper. You learn by working on projects."
      />

      <section className="py-12 bg-white min-h-[60vh]">
        <div className="container-wide">
          {found && <CourseFilters
            activeCategory={category}
            activeLevel={level}
            search={search}
            total={total}
          />}

          {courses.length === 0 ? (
            <EmptyState
              icon={BookOpen}
              title={found ? "No courses match" : "The course list cannot be loaded right now"}
              description={found ? "Try another filter or search word." : "Please try again shortly. You can still ask about the programmes below."}
            />
          ) : (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                {courses.map((course: (typeof courses)[0]) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>

              {/* Pagination */}
              {total > limit && (
                <nav aria-label="Course pages" className="flex flex-wrap items-center justify-center gap-4 mt-10">
                  {page > 1 && (
                    <Button variant="outline" size="sm" asChild><Link href={pageLink(page - 1)}>Previous</Link></Button>
                  )}
                  <span className="text-sm text-muted">
                    Showing {(page - 1) * limit + 1}–{Math.min(page * limit, total)} of {total} courses
                  </span>
                  {page * limit < total && (
                    <Button variant="outline" size="sm" asChild><Link href={pageLink(page + 1)}>Next</Link></Button>
                  )}
                </nav>
              )}
            </>
          )}
        </div>
      </section>

      <section className="bg-paper">
        <div className="container-wide py-20">
          <SectionHeader title="Longer programmes" description="Taught online and on-site. Dates are announced for each intake." />
          <ProgramList />
        </div>
      </section>
    </>
  );
}
