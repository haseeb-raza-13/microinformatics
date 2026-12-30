import { notFound } from "next/navigation";
import { toStringArray } from "@/lib/utils";
import { prisma } from "@/lib/prisma";
import { BlogForm } from "@/components/admin/blog-form";

interface PageProps { params: Promise<{ id: string }> }

export default async function EditBlogPostPage({ params }: PageProps) {
  const { id } = await params;
  const post = await prisma.blogPost.findUnique({ where: { id } });
  if (!post) notFound();

  return (
    <BlogForm
      post={{
        id: post.id,
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        content: post.content,
        coverImageUrl: post.coverImageUrl,
        category: post.category,
        tags: toStringArray(post.tags),
        featured: post.featured,
        status: post.status,
      }}
    />
  );
}
