import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { forbidden, getAdminSession, invalid, notFoundResponse, readJson, writeError } from "@/lib/api";
import { blogPostUpdateSchema } from "@/lib/validations";

interface Params { params: Promise<{ id: string }> }

export async function GET(_req: NextRequest, { params }: Params) {
  const { id } = await params;
  const post = await prisma.blogPost.findFirst({
    where: { id, status: "PUBLISHED" },
    include: { author: { select: { name: true, image: true, bio: true } } },
  });
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(post);
}

export async function PUT(req: NextRequest, { params }: Params) {
  if (!(await getAdminSession())) return forbidden();

  const { id } = await params;
  const parsed = blogPostUpdateSchema.safeParse(await readJson(req));
  if (!parsed.success) return invalid(parsed.error);

  try {
    const existing = await prisma.blogPost.findUnique({ where: { id }, select: { publishedAt: true } });
    if (!existing) return notFoundResponse();
    // Keep the original publication date if the post was published before.
    const publishedAt =
      existing.publishedAt ?? (parsed.data.status === "PUBLISHED" ? new Date() : null);

    const blogPost = await prisma.blogPost.update({ where: { id }, data: { ...parsed.data, publishedAt } });
    return NextResponse.json(blogPost);
  } catch (error) {
    return writeError(error);
  }
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  if (!(await getAdminSession())) return forbidden();

  const { id } = await params;
  try {
    await prisma.blogPost.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    return writeError(error);
  }
}
