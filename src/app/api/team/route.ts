import { NextRequest, NextResponse } from "next/server";
import { siteConfig } from "@/constants/site";
import { prisma } from "@/lib/prisma";
import { teamMemberSchema } from "@/lib/validations";
import { forbidden, getAdminSession, invalid, readJson } from "@/lib/api";

export async function GET() {
  if (!siteConfig.showTeam) return NextResponse.json([]);

  const members = await prisma.teamMember.findMany({
    where: { isActive: true },
    orderBy: { order: "asc" },
  });
  return NextResponse.json(members);
}

export async function POST(req: NextRequest) {
  if (!(await getAdminSession())) return forbidden();

  const body = await readJson(req);
  const parsed = teamMemberSchema.safeParse(body);
  if (!parsed.success) {
    return invalid(parsed.error);
  }

  const member = await prisma.teamMember.create({ data: parsed.data });
  return NextResponse.json(member, { status: 201 });
}
