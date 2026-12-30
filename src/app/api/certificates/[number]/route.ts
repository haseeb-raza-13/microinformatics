import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { notFoundResponse } from "@/lib/api";
import { renderCertificate } from "@/lib/certificate-pdf";
import { normaliseCertificateNumber } from "@/lib/certificates";
import { prisma } from "@/lib/prisma";

/** The PDF, for its owner or an administrator. */
export async function GET(_req: NextRequest, { params }: { params: Promise<{ number: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Please sign in" }, { status: 401 });

  const number = normaliseCertificateNumber((await params).number);
  const cert = await prisma.certificate.findUnique({ where: { number } });
  if (!cert || (cert.userId !== session.user.id && session.user.role !== "ADMIN")) return notFoundResponse();
  if (cert.revokedAt) return NextResponse.json({ error: "This certificate has been withdrawn." }, { status: 410 });

  const pdf = await renderCertificate(cert);
  return new NextResponse(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${cert.number}.pdf"`,
      "Cache-Control": "private, no-store",
    },
  });
}
