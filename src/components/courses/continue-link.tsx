import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CourseStatus, EnrollmentStatus } from "@/generated/prisma/client";
import { hasCourseAccess } from "@/lib/access";

interface ContinueLinkProps {
  enrollment: { status: EnrollmentStatus; pct: number; course: { slug: string; status: CourseStatus } };
}

/** Link into a course from the dashboard, or the reason it cannot be opened. */
export function ContinueLink({ enrollment }: ContinueLinkProps) {
  if (!hasCourseAccess(enrollment)) return <span className="shrink-0 text-xs text-[#9ca3af]">Access ended</span>;
  if (enrollment.course.status !== "PUBLISHED") return <span className="shrink-0 text-xs text-[#9ca3af]">No longer available</span>;
  return (
    <Link
      href={`/courses/${enrollment.course.slug}/learn`}
      className="shrink-0 inline-flex items-center gap-1 text-xs text-[#D44500] hover:text-[#60a5fa] font-medium"
    >
      {enrollment.pct === 0 ? "Start" : enrollment.pct === 100 ? "Review" : "Continue"}
      <ArrowRight className="w-3.5 h-3.5" />
    </Link>
  );
}
