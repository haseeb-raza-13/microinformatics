import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Award, Download, ExternalLink } from "lucide-react";
import { issueEarnedCertificates } from "@/lib/certificates";
import { formatDate } from "@/lib/utils";

export default async function DashboardCertificatesPage() {
  const session = await getServerSession(authOptions);
  if (!session) return null;

  // Also covers courses finished before certificates were available.
  const { needsLatinName } = await issueEarnedCertificates(session.user.id);

  const certificates = await prisma.certificate.findMany({
    where: { userId: session.user.id },
    include: {
      course: { select: { title: true, slug: true, category: true } },
    },
    orderBy: { issuedAt: "desc" },
  });

  const categoryLabels: Record<string, string> = {
    DATA_SCIENCE: "Data Science",
    AI: "AI",
    BIOINFORMATICS: "Bioinformatics",
    RESEARCH: "Research",
  };

  const categoryColors: Record<string, string> = {
    DATA_SCIENCE: "#D44500",
    AI: "#7c3aed",
    BIOINFORMATICS: "#F07000",
    RESEARCH: "#f59e0b",
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">My Certificates</h1>
        <p className="text-[#9ca3af] mt-1">
          {certificates.length} certificate{certificates.length !== 1 ? "s" : ""} earned
        </p>
      </div>

      {needsLatinName ? (
        <div className="rounded-xl bg-gold p-5 text-ink">
          <p className="font-bold">Your certificate is waiting for your name</p>
          <p className="mt-1">Write your name in English letters in <Link href="/dashboard/profile" className="font-bold underline underline-offset-4">your profile</Link>, then come back here.</p>
        </div>
      ) : (
        <p className="text-sm text-[#9ca3af]">
          New certificates use the name in <Link href="/dashboard/profile" className="text-white underline underline-offset-4">your profile</Link>. To correct one you already have, contact us.
        </p>
      )}

      {certificates.length === 0 ? (
        <div className="rounded-xl border border-[#1f2937] bg-[#111827] py-16 text-center">
          <Award className="w-12 h-12 text-[#374151] mx-auto mb-4" />
          <h3 className="text-white font-semibold mb-2">No certificates yet</h3>
          <p className="text-sm text-[#9ca3af] mb-6">
            Finish every lesson of a course to get its certificate
          </p>
          <Link
            href="/dashboard/courses"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#D44500] text-white text-sm font-medium hover:bg-[#B83C00] transition-colors"
          >
            My Courses
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {certificates.map((cert) => {
            const color = categoryColors[cert.course.category] ?? "#D44500";
            return (
              <div
                key={cert.id}
                className="rounded-xl border bg-[#111827] p-6 relative overflow-hidden"
                style={{ borderColor: `${color}30` }}
              >
                {/* Decorative background */}
                <div
                  className="absolute top-0 right-0 w-24 h-24 rounded-full -translate-y-8 translate-x-8 opacity-10"
                  style={{ background: color }}
                />

                <div className="relative">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: `${color}15`, border: `1px solid ${color}30` }}
                  >
                    <Award className="w-6 h-6" style={{ color }} />
                  </div>

                  <span
                    className="text-xs font-medium px-2 py-0.5 rounded-full"
                    style={{ background: `${color}15`, color }}
                  >
                    {categoryLabels[cert.course.category] ?? cert.course.category}
                  </span>

                  <h3 className="font-bold text-white mt-3 mb-1">{cert.courseTitle}</h3>
                  <p className="text-xs text-[#6b7280]">Issued {formatDate(cert.issuedAt)}</p>
                  <p className="text-xs text-[#9ca3af] mt-1">{cert.recipientName} · {cert.number}</p>

                  <div className="flex items-center gap-3 mt-4">
                    {!cert.revokedAt ? (
                      <a
                        href={`/api/certificates/${cert.number}`}
                        className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-colors"
                        style={{ background: `${color}15`, color }}
                      >
                        <Download className="w-3.5 h-3.5" /> Download PDF
                      </a>
                    ) : (
                      <span className="text-xs text-[#fca5a5]">Withdrawn. Contact us for details.</span>
                    )}
                    <Link
                      href={`/verify?id=${cert.number}`}
                      className="inline-flex items-center gap-1.5 text-xs text-[#9ca3af] hover:text-white transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" /> Public page
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
