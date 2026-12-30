import type { EnrollmentStatus } from "@/generated/prisma/client";

/** Refunded students keep their enrolment record but lose access. */
export function hasCourseAccess(
  enrollment: { status: EnrollmentStatus } | null | undefined
): boolean {
  return enrollment?.status === "ACTIVE" || enrollment?.status === "COMPLETED";
}
