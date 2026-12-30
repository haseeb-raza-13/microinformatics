import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { forbidden, getAdminSession, getPagination } from "@/lib/api";

export async function GET(req: NextRequest) {
  if (!(await getAdminSession())) return forbidden();

  const { searchParams } = new URL(req.url);
  const { page, limit, skip } = getPagination(searchParams, 20);
  const status = searchParams.get("status");

  const where =
    status === "NEW" || status === "IN_PROGRESS" || status === "RESOLVED" ? { status: status as "NEW" | "IN_PROGRESS" | "RESOLVED" } : {};

  const [inquiries, total] = await Promise.all([
    prisma.inquiry.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip,
      take: limit,
    }),
    prisma.inquiry.count({ where }),
  ]);

  return NextResponse.json({ inquiries, total, page, limit, pages: Math.ceil(total / limit) });
}
