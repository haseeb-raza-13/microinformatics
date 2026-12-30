import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { serviceSchema } from "@/lib/validations";
import { slugFromTitle } from "@/lib/utils";
import { forbidden, getAdminSession, invalid, readJson } from "@/lib/api";

export async function GET() {
  const services = await prisma.service.findMany({
    orderBy: [{ featured: "desc" }, { order: "asc" }],
  });
  return NextResponse.json(services);
}

export async function POST(req: NextRequest) {
  if (!(await getAdminSession())) return forbidden();

  const body = await readJson(req);
  const parsed = serviceSchema.partial({ slug: true }).safeParse(body);
  if (!parsed.success) {
    return invalid(parsed.error);
  }

  const { title, description, longDescription, category, featured, order } = parsed.data;
  const slug = parsed.data.slug ?? slugFromTitle(title, "service");
  const existing = await prisma.service.findUnique({ where: { slug } });
  const finalSlug = existing ? `${slug}-${Date.now()}` : slug;

  const service = await prisma.service.create({
    data: { title, slug: finalSlug, description, longDescription, category, featured: featured ?? false, order: order ?? 0 },
  });

  return NextResponse.json(service, { status: 201 });
}
