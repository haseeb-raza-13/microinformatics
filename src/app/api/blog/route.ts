import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { blogPostSchema } from "@/lib/validations";
import { slugFromTitle } from "@/lib/utils";
import { forbidden, getAdminSession, getPagination, invalid, readJson } from "@/lib/api";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const { page, limit, skip } = getPagination(searchParams);
  const category = searchParams.get("category");
  const search = searchParams.get("search");

  const where = {
    status: "PUBLISHED" as const,
    ...(category ? { category } : {}),
    ...(search ? { title: { contains: search } } : {}),
  };

  const [posts, total] = await Promise.all([
    prisma.blogPost.findMany({
      where,
      orderBy: { publishedAt: "desc" },
      skip,
      take: limit,
      include: { author: { select: { name: true, image: true } } },
    }),
    prisma.blogPost.count({ where }),
  ]);

  return NextResponse.json({ posts, total, page, limit, pages: Math.ceil(total / limit) });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return forbidden();

  const body = await readJson(req);
  const parsed = blogPostSchema.partial({ slug: true }).safeParse(body);
  if (!parsed.success) {
    return invalid(parsed.error);
  }

  const { title, excerpt, content, coverImageUrl, status, featured, tags, category } = parsed.data;
  const slug = parsed.data.slug ?? slugFromTitle(title, "post");

  // Ensure slug is unique
  const existing = await prisma.blogPost.findUnique({ where: { slug } });
  const finalSlug = existing ? `${slug}-${Date.now()}` : slug;

  const post = await prisma.blogPost.create({
    data: {
      title,
      slug: finalSlug,
      excerpt,
      content,
      coverImageUrl,
      status: status ?? "DRAFT",
      featured: featured ?? false,
      tags: tags ?? [],
      category,
      authorId: session.user.id,
      publishedAt: status === "PUBLISHED" ? new Date() : null,
    },
  });

  return NextResponse.json(post, { status: 201 });
}
