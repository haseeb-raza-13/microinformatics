import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { publicQuery } from "@/lib/public-query";

export const dynamic = "force-dynamic";

/** For uptime checks: 200 when the site can reach its database. */
export async function GET() {
  const ok = (await publicQuery(() => prisma.$queryRaw`SELECT 1`)) !== null;
  return NextResponse.json({ ok }, { status: ok ? 200 : 503 });
}
