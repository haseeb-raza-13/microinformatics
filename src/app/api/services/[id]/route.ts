import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { forbidden, getAdminSession, invalid, readJson, writeError } from "@/lib/api";
import { serviceUpdateSchema } from "@/lib/validations";

interface Params { params: Promise<{ id: string }> }

export async function GET(_req: NextRequest, { params }: Params) {
  const { id } = await params;
  const service = await prisma.service.findUnique({ where: { id } });
  if (!service) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(service);
}

export async function PUT(req: NextRequest, { params }: Params) {
  if (!(await getAdminSession())) return forbidden();

  const { id } = await params;
  const parsed = serviceUpdateSchema.safeParse(await readJson(req));
  if (!parsed.success) return invalid(parsed.error);

  try {
    const service = await prisma.service.update({ where: { id }, data: parsed.data });
    return NextResponse.json(service);
  } catch (error) {
    return writeError(error);
  }
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  if (!(await getAdminSession())) return forbidden();

  const { id } = await params;
  try {
    await prisma.service.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    return writeError(error);
  }
}
