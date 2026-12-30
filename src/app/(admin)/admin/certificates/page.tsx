import { CertificatesTable } from "@/components/admin/certificates-table";
import { prisma } from "@/lib/prisma";

interface PageProps { searchParams: Promise<{ q?: string | string[] }> }

export default async function AdminCertificatesPage({ searchParams }: PageProps) {
  const { q } = await searchParams;
  const search = typeof q === "string" ? q.trim().slice(0, 100) : "";
  const where = search
    ? { OR: [{ number: { contains: search } }, { recipientName: { contains: search } }, { courseTitle: { contains: search } }, { user: { email: { contains: search } } }] }
    : {};
  const [certificates, total] = await Promise.all([
    prisma.certificate.findMany({ where, orderBy: { issuedAt: "desc" }, take: 100, include: { user: { select: { email: true } } } }),
    prisma.certificate.count({ where }),
  ]);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">Certificates</h1>
        <p className="text-muted mt-1">
          {total} {search ? "found" : "issued"}{total > certificates.length && `, showing the latest ${certificates.length}`}
        </p>
      </div>
      <form className="flex gap-3">
        <input name="q" defaultValue={search} aria-label="Search certificates" placeholder="Name, email, course or number"
          className="flex-1 rounded-lg bg-white border border-control text-ink text-sm px-3 py-2" />
        <button className="rounded-xl bg-[#D44500] px-5 py-2 text-sm font-semibold text-white hover:bg-[#B83C00]">Search</button>
      </form>
      <CertificatesTable
        certificates={certificates.map((c) => ({
          id: c.id, number: c.number, recipientName: c.recipientName, courseTitle: c.courseTitle,
          email: c.user.email, issuedAt: c.issuedAt.toISOString(), revoked: !!c.revokedAt, revokedReason: c.revokedReason,
        }))}
      />
    </div>
  );
}
