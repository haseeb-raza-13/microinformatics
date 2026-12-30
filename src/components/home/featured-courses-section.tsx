import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { publicQuery } from "@/lib/public-query";
import { CourseCard } from "@/components/courses/course-card";
import { ProgramList } from "@/components/shared/program-list";
import { SectionHeader } from "@/components/shared/section-header";

export async function FeaturedCoursesSection() {
  const courses = await publicQuery(() =>
    prisma.course.findMany({
      where: { status: "PUBLISHED", featured: true },
      take: 3,
      include: {
        instructor: { select: { name: true, image: true } },
        _count: { select: { enrollments: true } },
      },
      orderBy: { createdAt: "desc" },
    })
  );

  return (
    <section className="bg-paper">
      <div className="container-wide py-20 md:py-24">
        <SectionHeader
          title="Programmes with real projects"
          description="Taught online and on-site. Dates are announced for each intake."
        />
        <ProgramList />
        {courses && courses.length > 0 && (
          <>
            <div className="mt-20 mb-8 flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="text-3xl">Featured courses</h2>
              <Link href="/courses" className="font-bold text-primary underline underline-offset-4">View all courses</Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course) => <CourseCard key={course.id} course={course} />)}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
