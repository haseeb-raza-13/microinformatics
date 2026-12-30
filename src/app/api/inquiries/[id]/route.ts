import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { forbidden, getAdminSession, invalid, readJson, writeError } from "@/lib/api";
import { inquiryUpdateSchema } from "@/lib/validations";

interface Params { params: Promise<{ id: string }> }

export async function GET(_req: NextRequest, { params }: Params) {
  if (!(await getAdminSession())) return forbidden();

  const { id } = await params;
  const inquiry = await prisma.inquiry.findUnique({ where: { id } });
  if (!inquiry) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(inquiry);
}

export async function PUT(req: NextRequest, { params }: Params) {
  if (!(await getAdminSession())) return forbidden();

  const { id } = await params;
  const parsed = inquiryUpdateSchema.safeParse(await readJson(req));
  if (!parsed.success) return invalid(parsed.error);

  try {
    const inquiry = await prisma.inquiry.update({ where: { id }, data: parsed.data });
    return NextResponse.json(inquiry);
  } catch (error) {
    return writeError(error);
  }
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  if (!(await getAdminSession())) return forbidden();

  const { id } = await params;
  try {
    await prisma.inquiry.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    return writeError(error);
  }
}
