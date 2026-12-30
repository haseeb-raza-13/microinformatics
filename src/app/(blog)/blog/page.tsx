import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { isExternalImage } from "@/constants/images";
import { prisma } from "@/lib/prisma";
import { publicQuery } from "@/lib/public-query";
import { PageHero } from "@/components/shared/page-hero";
import { formatDateShort, calculateReadTime } from "@/lib/utils";
import { Clock } from "lucide-react";

// Reads the database, which is not available while building.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blog",
  description: "Research updates, tutorials, and insights from the Microinformatics team.",
};

export default async function BlogPage() {
  const found = await publicQuery(() => prisma.blogPost.findMany({
    where: { status: "PUBLISHED" },
    orderBy: [{ featured: "desc" }, { publishedAt: "desc" }],
    include: { author: { select: { name: true, image: true } } },
  }));
  const posts = found ?? [];

  const [featured, ...rest] = posts;

  return (
    <>
      <PageHero
        badge="Blog & Research"
        title="Insights from"
        titleHighlight="our team"
        description="Research updates and tutorials in data science, AI and bioinformatics."
      />

      <section className="py-12 bg-paper min-h-[60vh]">
        <div className="container-wide">
          {posts.length === 0 ? (
            <p className="text-center text-muted py-20">{found ? "No posts yet. Check back soon." : "Posts cannot be loaded right now. Please try again shortly."}</p>
          ) : (
            <div className="space-y-8">
              {/* Featured post */}
              {featured && (
                <Link href={`/blog/${featured.slug}`} className="group block">
                  <div className="rounded-3xl border border-line bg-white overflow-hidden hover:border-primary/40 transition-all duration-300 hover:shadow-[0_8px_30px_rgba(37,99,235,0.1)]">
                    <div className="grid md:grid-cols-2">
                      {featured.coverImageUrl ? (
                        <div className="relative aspect-video md:aspect-auto">
                          <Image src={featured.coverImageUrl} unoptimized={isExternalImage(featured.coverImageUrl)} alt={featured.title} fill className="object-cover" />
                        </div>
                      ) : (
                        <div className="aspect-video md:aspect-auto bg-gradient-to-br from-sand to-white flex items-center justify-center">
                          <span className="text-6xl font-bold gradient-text opacity-20">{featured.title.charAt(0)}</span>
                        </div>
                      )}
                      <div className="p-8 flex flex-col justify-center">
                        {featured.featured && (
                          <span className="inline-block mb-3 px-2.5 py-1 rounded-full text-sm font-semibold bg-primary/10 text-primary-hover border border-primary/20">
                            Featured
                          </span>
                        )}
                        {featured.category && (
                          <span className="text-sm text-primary font-medium mb-2">{featured.category}</span>
                        )}
                        <h2 className="text-2xl font-bold text-ink mb-3 group-hover:text-primary-hover transition-colors">
                          {featured.title}
                        </h2>
                        <p className="text-muted leading-relaxed mb-4">{featured.excerpt}</p>
                        <div className="flex items-center gap-3 text-sm text-muted">
                          <span>{featured.author.name}</span>
                          <span>·</span>
                          <span>{featured.publishedAt ? formatDateShort(featured.publishedAt) : "Draft"}</span>
                          <span>·</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {calculateReadTime(featured.content)} min read
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              )}

              {/* Post grid */}
              {rest.length > 0 && (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {rest.map((post) => (
                    <Link key={post.id} href={`/blog/${post.slug}`} className="group block">
                      <div className="rounded-3xl border border-line bg-white overflow-hidden hover:border-primary/40 transition-all duration-300 hover:-translate-y-1">
                        <div className="aspect-video relative bg-paper">
                          {post.coverImageUrl ? (
                            <Image src={post.coverImageUrl} unoptimized={isExternalImage(post.coverImageUrl)} alt={post.title} fill className="object-cover" />
                          ) : (
                            <div className="absolute inset-0 flex items-center justify-center">
                              <span className="text-4xl font-bold gradient-text opacity-20">{post.title.charAt(0)}</span>
                            </div>
                          )}
                        </div>
                        <div className="p-5">
                          {post.category && <span className="text-sm text-primary font-medium">{post.category}</span>}
                          <h3 className="font-bold text-ink mt-1 mb-2 group-hover:text-primary-hover transition-colors line-clamp-2">
                            {post.title}
                          </h3>
                          <p className="text-base text-muted line-clamp-2 mb-3">{post.excerpt}</p>
                          <div className="flex items-center gap-2 text-sm text-muted">
                            <span>{post.author.name}</span>
                            <span>·</span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />{calculateReadTime(post.content)} min
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
