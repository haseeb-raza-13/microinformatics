import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus, Edit, Eye, FileText } from "lucide-react";
import { formatDateShort } from "@/lib/utils";

export default async function AdminBlogPage() {
  const posts = await prisma.blogPost.findMany({
    orderBy: { createdAt: "desc" },
    include: { author: { select: { name: true } } },
  });

  const statusColors: Record<string, string> = {
    PUBLISHED: "#F07000",
    DRAFT: "#6b7280",
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Blog Posts</h1>
          <p className="text-[#9ca3af] mt-1">{posts.length} total posts</p>
        </div>
        <Link
          href="/admin/blog/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D44500] text-white text-sm font-semibold hover:bg-[#B83C00] transition-colors"
        >
          <Plus className="w-4 h-4" /> New Post
        </Link>
      </div>

      {posts.length === 0 ? (
        <div className="rounded-xl border border-[#1f2937] bg-[#111827] py-16 text-center">
          <FileText className="w-12 h-12 text-[#374151] mx-auto mb-4" />
          <h3 className="text-white font-semibold mb-2">No posts yet</h3>
          <Link href="/admin/blog/new" className="text-sm text-[#D44500] hover:underline">
            Write your first post
          </Link>
        </div>
      ) : (
        <div className="rounded-xl border border-[#1f2937] bg-[#111827] overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#1f2937] text-[#6b7280] text-xs uppercase tracking-wider">
                <th className="text-left px-5 py-3">Title</th>
                <th className="text-left px-4 py-3">Author</th>
                <th className="text-left px-4 py-3">Category</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-right px-4 py-3">Date</th>
                <th className="text-right px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1f2937]">
              {posts.map((post) => (
                <tr key={post.id} className="hover:bg-[#0a0f1e]/50 transition-colors">
                  <td className="px-5 py-4">
                    <div>
                      <p className="font-medium text-white line-clamp-1">{post.title}</p>
                      <p className="text-xs text-[#6b7280] mt-0.5 line-clamp-1">{post.excerpt}</p>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-[#9ca3af]">{post.author.name}</td>
                  <td className="px-4 py-4 text-[#9ca3af]">{post.category ?? "—"}</td>
                  <td className="px-4 py-4">
                    <span
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                      style={{
                        background: `${statusColors[post.status]}20`,
                        color: statusColors[post.status],
                      }}
                    >
                      {post.status}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-right text-[#6b7280] text-xs">
                    {post.publishedAt ? formatDateShort(post.publishedAt) : formatDateShort(post.createdAt)}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-2">
                      {post.status === "PUBLISHED" && (
                        <Link
                          href={`/blog/${post.slug}`}
                          target="_blank"
                          className="p-1.5 rounded-lg text-[#6b7280] hover:text-white hover:bg-[#1f2937] transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                      )}
                      <Link
                        href={`/admin/blog/${post.id}`}
                        className="p-1.5 rounded-lg text-[#6b7280] hover:text-[#60a5fa] hover:bg-[#1f2937] transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
