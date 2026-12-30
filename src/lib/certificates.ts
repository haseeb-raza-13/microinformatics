import { randomInt } from "node:crypto";
import { isPrintableName } from "@/lib/certificate-name";
import { prisma } from "@/lib/prisma";

// No 0/O or 1/I/L, so a number can be typed from paper.
const ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";

export function newCertificateNumber(date = new Date()): string {
  const code = Array.from({ length: 6 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("");
  return `MI-${date.getFullYear()}-${code}`;
}

export const normaliseCertificateNumber = (value: string) => value.trim().toUpperCase().slice(0, 40);

/** Every lesson must have something to study. */
export function offersCertificate(lessons: { videoUrl: string | null; content: string | null }[]): boolean {
  return lessons.length > 0 && lessons.every((l) => l.videoUrl || l.content);
}

/**
 * Issues any certificate this student has earned but not received. Safe to
 * call repeatedly: there is at most one per student and course, and a revoked
 * one is not replaced.
 */
export async function issueEarnedCertificates(userId: string): Promise<{ needsLatinName: boolean }> {
  const [user, enrollments] = await Promise.all([
    prisma.user.findUniqueOrThrow({
      where: { id: userId },
      select: { name: true, certificates: { select: { courseId: true } } },
    }),
    prisma.enrollment.findMany({
      where: { userId, status: "COMPLETED" },
      select: {
        course: {
          select: {
            id: true,
            title: true,
            sections: { select: { lessons: { select: { videoUrl: true, content: true } } } },
          },
        },
      },
    }),
  ]);
  const has = new Set(user.certificates.map((c) => c.courseId));
  const due = enrollments
    .map((e) => e.course)
    .filter((c) => !has.has(c.id) && offersCertificate(c.sections.flatMap((s) => s.lessons)));

  if (due.length === 0) return { needsLatinName: false };
  if (!isPrintableName(user.name)) return { needsLatinName: true };

  await prisma.certificate.createMany({
    data: due.map((course) => ({
      userId,
      courseId: course.id,
      number: newCertificateNumber(),
      recipientName: user.name.trim(),
      courseTitle: course.title,
    })),
    skipDuplicates: true, // two requests at the same moment
  });
  return { needsLatinName: false };
}
