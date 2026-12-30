import { NextRequest, NextResponse } from "next/server";
import { siteConfig } from "@/constants/site";
import { prisma } from "@/lib/prisma";
import { forbidden, getAdminSession, invalid, readJson, writeError } from "@/lib/api";
import { teamMemberUpdateSchema } from "@/lib/validations";

interface Params { params: Promise<{ id: string }> }

export async function GET(_req: NextRequest, { params }: Params) {
  const { id } = await params;
  if (!siteConfig.showTeam) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const member = await prisma.teamMember.findFirst({ where: { id, isActive: true } });
  if (!member) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(member);
}

export async function PUT(req: NextRequest, { params }: Params) {
  if (!(await getAdminSession())) return forbidden();

  const { id } = await params;
  const parsed = teamMemberUpdateSchema.safeParse(await readJson(req));
  if (!parsed.success) return invalid(parsed.error);

  try {
    const teamMember = await prisma.teamMember.update({ where: { id }, data: parsed.data });
    return NextResponse.json(teamMember);
  } catch (error) {
    return writeError(error);
  }
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  if (!(await getAdminSession())) return forbidden();

  const { id } = await params;
  try {
    await prisma.teamMember.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    return writeError(error);
  }
}
