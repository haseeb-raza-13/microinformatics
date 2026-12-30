import Link from "next/link";
import Image from "next/image";
import { Clock, Users, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatCurrency, formatDuration } from "@/lib/utils";
import { getCategoryLabel } from "@/constants/courses";

interface CourseCardProps {
  course: {
    id: string;
    slug: string;
    title: string;
    description: string;
    thumbnailUrl?: string | null;
    category: string;
    level: string;
    price: number;
    currency?: string;
    durationHours?: number | null;
    instructor: { name: string; image?: string | null };
    _count?: { enrollments?: number };
  };
}

const levelVariants: Record<string, "beginner" | "intermediate" | "advanced"> = {
  BEGINNER: "beginner",
  INTERMEDIATE: "intermediate",
  ADVANCED: "advanced",
};

const categoryVariants: Record<string, "data_science" | "ai" | "bioinformatics" | "research"> = {
  DATA_SCIENCE: "data_science",
  AI: "ai",
  BIOINFORMATICS: "bioinformatics",
  RESEARCH: "research",
};

export function CourseCard({ course }: CourseCardProps) {
  return (
    <Link href={`/courses/${course.slug}`} className="group block">
      <div className="rounded-xl border border-[#e2e8f0] bg-white overflow-hidden transition-all duration-300 group-hover:border-[#D44500]/40 group-hover:shadow-md group-hover:-translate-y-1">
        {/* Thumbnail */}
        <div className="relative aspect-video bg-[#f8fafc] overflow-hidden">
          {course.thumbnailUrl ? (
            <Image src={course.thumbnailUrl} alt={course.title} fill className="object-cover" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#f1f5f9] to-[#f8fafc]">
              <BookOpen className="w-12 h-12 text-[#cbd5e1]" />
            </div>
          )}
          {/* Price badge */}
          <div className="absolute top-3 right-3">
            <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${course.price === 0 ? "bg-[#10b981]/20 text-[#059669] border border-[#10b981]/30" : "bg-white/90 text-[#0f172a] border border-[#cbd5e1]"}`}>
              {formatCurrency(course.price, course.currency)}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Badges */}
          <div className="flex items-center gap-2 mb-3">
            <Badge variant={categoryVariants[course.category] ?? "default"}>
              {getCategoryLabel(course.category)}
            </Badge>
            <Badge variant={levelVariants[course.level] ?? "secondary"}>
              {course.level.charAt(0) + course.level.slice(1).toLowerCase()}
            </Badge>
          </div>

          {/* Title */}
          <h3 className="font-bold text-[#0f172a] text-base leading-snug mb-2 line-clamp-2 group-hover:text-[#D44500] transition-colors">
            {course.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-[#64748b] line-clamp-2 mb-4 leading-relaxed">
            {course.description}
          </p>

          {/* Instructor */}
          <div className="flex items-center justify-between text-xs text-[#94a3b8] pt-3 border-t border-[#e2e8f0]">
            <span className="text-[#64748b]">{course.instructor.name}</span>
            <div className="flex items-center gap-3">
              {course.durationHours && (
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {formatDuration(course.durationHours)}
                </span>
              )}
              {course._count?.enrollments !== undefined && (
                <span className="flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  {course._count.enrollments}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
