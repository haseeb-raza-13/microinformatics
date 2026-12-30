import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatDate, calculateReadTime, toStringArray } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getInitials } from "@/lib/utils";
import { Clock, ArrowLeft } from "lucide-react";

interface PageProps { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.blogPost.findFirst({
    where: { slug, status: "PUBLISHED" },
    select: { title: true, excerpt: true },
  });
  return { title: post?.title ?? "Article", description: post?.excerpt };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await prisma.blogPost.findFirst({
    where: { slug, status: "PUBLISHED" },
    include: { author: { select: { name: true, image: true, bio: true } } },
  });

  if (!post) notFound();

  const related = await prisma.blogPost.findMany({
    where: { status: "PUBLISHED", id: { not: post.id }, category: post.category ?? undefined },
    take: 3,
    orderBy: { publishedAt: "desc" },
    include: { author: { select: { name: true } } },
  });

  return (
    <div className="min-h-screen bg-[#0a0f1e]">
      {/* Cover image */}
      {post.coverImageUrl && (
        <div className="relative h-72 md:h-96 w-full">
          <Image src={post.coverImageUrl} alt={post.title} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e] via-transparent to-transparent" />
        </div>
      )}

      <div className="container-narrow py-12">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-[#D44500] hover:text-[#60a5fa] mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to Blog
        </Link>

        {/* Header */}
        <div className="mb-8">
          {post.category && (
            <span className="text-sm text-[#F07000] font-medium">{post.category}</span>
          )}
          <h1 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-4">{post.title}</h1>
          <p className="text-lg text-[#9ca3af] mb-6">{post.excerpt}</p>

          <div className="flex items-center gap-4">
            <Avatar className="w-10 h-10">
              <AvatarImage src={post.author.image ?? ""} />
              <AvatarFallback>{getInitials(post.author.name)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-medium text-white">{post.author.name}</p>
              <div className="flex items-center gap-3 text-xs text-[#6b7280]">
                {post.publishedAt && <span>{formatDate(post.publishedAt)}</span>}
                <span>·</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />{calculateReadTime(post.content)} min read
                </span>
              </div>
            </div>
          </div>

          {toStringArray(post.tags).length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {toStringArray(post.tags).map((tag: string) => (
                <span key={tag} className="px-2.5 py-1 rounded-full text-xs bg-[#111827] text-[#9ca3af] border border-[#1f2937]">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        <article className="prose-dark" dangerouslySetInnerHTML={{ __html: post.content }} />

        {/* Related posts */}
        {related.length > 0 && (
          <div className="mt-16 pt-8 border-t border-[#1f2937]">
            <h2 className="text-xl font-bold text-white mb-6">Related Articles</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {related.map((p) => (
                <Link key={p.id} href={`/blog/${p.slug}`} className="group block">
                  <div className="rounded-xl border border-[#1f2937] bg-[#111827] p-4 hover:border-[#D44500]/40 transition-all">
                    {p.category && <span className="text-xs text-[#F07000]">{p.category}</span>}
                    <h3 className="font-semibold text-white text-sm mt-1 group-hover:text-[#60a5fa] transition-colors line-clamp-2">
                      {p.title}
                    </h3>
                    <p className="text-xs text-[#6b7280] mt-2">{p.author.name}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
