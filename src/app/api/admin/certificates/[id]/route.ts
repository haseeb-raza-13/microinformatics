import { NextRequest, NextResponse } from "next/server";
import { forbidden, getAdminSession, invalid, readJson, writeError } from "@/lib/api";
import { prisma } from "@/lib/prisma";
import { certificateUpdateSchema } from "@/lib/validations";

/** Correct the printed name, withdraw a certificate, or restore it. */
export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return forbidden();

  const parsed = certificateUpdateSchema.safeParse(await readJson(req));
  if (!parsed.success) return invalid(parsed.error);
  const { recipientName, revoked, reason } = parsed.data;

  try {
    const certificate = await prisma.certificate.update({
      where: { id: (await params).id },
      data: {
        changedById: session.user.id,
        ...(recipientName !== undefined && { recipientName }),
        ...(revoked !== undefined && {
          revokedAt: revoked ? new Date() : null,
          revokedReason: revoked ? reason || null : null,
        }),
      },
    });
    return NextResponse.json(certificate);
  } catch (error) {
    return writeError(error);
  }
}
