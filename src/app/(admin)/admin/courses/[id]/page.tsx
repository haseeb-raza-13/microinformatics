import { notFound } from "next/navigation";
import { toStringArray } from "@/lib/utils";
import { prisma } from "@/lib/prisma";
import { CourseForm } from "@/components/admin/course-form";

interface PageProps { params: Promise<{ id: string }> }

export default async function EditCoursePage({ params }: PageProps) {
  const { id } = await params;
  const course = await prisma.course.findUnique({ where: { id }, omit: { materialsUrl: false } });
  if (!course) notFound();

  return (
    <CourseForm
      course={{
        id: course.id,
        title: course.title,
        slug: course.slug,
        description: course.description,
        longDescription: course.longDescription,
        thumbnailUrl: course.thumbnailUrl,
        previewVideoUrl: course.previewVideoUrl,
        materialsUrl: course.materialsUrl,
        category: course.category,
        level: course.level,
        status: course.status,
        price: course.price,
        durationHours: course.durationHours,
        language: course.language,
        prerequisites: course.prerequisites,
        whatYouLearn: toStringArray(course.whatYouLearn),
        tags: toStringArray(course.tags),
        featured: course.featured,
      }}
    />
  );
}
