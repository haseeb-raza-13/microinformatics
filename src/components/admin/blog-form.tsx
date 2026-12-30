"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast, toastError } from "@/components/ui/toaster";
import { slugFromTitle, slugify } from "@/lib/utils";

const schema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  excerpt: z.string().min(20, "Excerpt must be at least 20 characters"),
  content: z.string().min(50, "Content is required"),
  coverImageUrl: z.string().url("Enter a valid URL").optional().or(z.literal("")),
  category: z.string().optional(),
  tags: z.string().optional(),
  featured: z.boolean().default(false),
  status: z.enum(["DRAFT", "PUBLISHED"]).default("DRAFT"),
});

type FormInput = z.infer<typeof schema>;

type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImageUrl: string | null;
  category: string | null;
  tags: string[];
  featured: boolean;
  status: "DRAFT" | "PUBLISHED";
};

export function BlogForm({ post }: { post?: BlogPost }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, watch, formState: { errors } } = useForm<z.input<typeof schema>, unknown, FormInput>({
    resolver: zodResolver(schema),
    defaultValues: post
      ? {
          title: post.title,
          excerpt: post.excerpt,
          content: post.content,
          coverImageUrl: post.coverImageUrl ?? "",
          category: post.category ?? "",
          tags: post.tags.join(", "),
          featured: post.featured,
          status: post.status,
        }
      : { status: "DRAFT", featured: false },
  });

  const title = watch("title");

  const onSubmit = async (data: FormInput) => {
    setLoading(true);
    try {
      const payload = {
        ...data,
        slug: post?.slug ?? slugFromTitle(data.title, "post"),
        tags: data.tags ? data.tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
      };

      const url = post ? `/api/blog/${post.id}` : "/api/blog";
      const method = post ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        toast({ title: post ? "Post updated" : "Post created", variant: "success" });
        router.push("/admin/blog");
        router.refresh();
      } else {
        const body = await res.json();
        toast({ title: "Error", description: body.error ?? "Something went wrong", variant: "error" });
      }
    } finally {
      setLoading(false);
    }
  };

  const deletePost = async () => {
    if (!post || !confirm("Delete this post? This cannot be undone.")) return;
    const res = await fetch(`/api/blog/${post.id}`, { method: "DELETE" }).catch(() => null);
    if (res?.ok) {
      toast({ title: "Post deleted", variant: "success" });
      router.push("/admin/blog");
      router.refresh();
    } else {
      await toastError(res);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-3xl mx-auto space-y-6 [&_label]:text-[#d1d5db]">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-2xl font-bold text-ink">{post ? "Edit Post" : "New Blog Post"}</h1>
        <div className="flex gap-3">
          {post && (
            <Button type="button" variant="outline" onClick={deletePost} className="text-[#ef4444] border-[#ef4444]/30 hover:bg-[#ef4444]/10">
              Delete
            </Button>
          )}
          <Button type="submit" variant="gradient" disabled={loading}>
            {loading ? "Saving…" : post ? "Update Post" : "Create Post"}
          </Button>
        </div>
      </div>

      <div className="rounded-xl border border-[#1f2937] bg-[#111827] p-6 space-y-5">
        <div className="space-y-1.5">
          <Label>Title *</Label>
          <Input placeholder="Post title" error={!!errors.title} {...register("title")} />
          {errors.title && <p className="text-xs text-[#ef4444]">{errors.title.message}</p>}
          {title && !post && (
            <p className="text-xs text-[#6b7280]">Slug: <span className="text-[#9ca3af]">{slugify(title).length >= 3 ? slugify(title) : "created automatically"}</span></p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label>Excerpt * <span className="text-[#6b7280] font-normal">(shown in listings)</span></Label>
          <Textarea placeholder="Short description of the post..." className="min-h-[80px]" error={!!errors.excerpt} {...register("excerpt")} />
          {errors.excerpt && <p className="text-xs text-[#ef4444]">{errors.excerpt.message}</p>}
        </div>

        <div className="space-y-1.5">
          <Label>Content * <span className="text-[#6b7280] font-normal">(HTML supported)</span></Label>
          <Textarea placeholder="Full article content (HTML)..." className="min-h-[300px] font-mono text-xs" error={!!errors.content} {...register("content")} />
          {errors.content && <p className="text-xs text-[#ef4444]">{errors.content.message}</p>}
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <Label>Cover Image URL</Label>
            <Input placeholder="https://..." error={!!errors.coverImageUrl} {...register("coverImageUrl")} />
            {errors.coverImageUrl && <p className="text-xs text-[#ef4444]">{errors.coverImageUrl.message}</p>}
          </div>

          <div className="space-y-1.5">
            <Label>Category</Label>
            <Input placeholder="e.g. Bioinformatics, AI" {...register("category")} />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label>Tags <span className="text-[#6b7280] font-normal">(comma separated)</span></Label>
          <Input placeholder="python, machine-learning, genomics" {...register("tags")} />
        </div>

        <div className="flex items-center gap-6">
          <div className="space-y-1.5">
            <Label>Status</Label>
            <select
              {...register("status")}
              className="block rounded-lg bg-[#0a0f1e] border border-[#1f2937] text-white text-sm px-3 py-2 focus:outline-none focus:border-[#D44500]"
            >
              <option value="DRAFT">Draft</option>
              <option value="PUBLISHED">Published</option>
            </select>
          </div>

          <div className="flex items-center gap-2 pt-5">
            <input id="featured" type="checkbox" {...register("featured")} className="w-4 h-4 accent-[#D44500]" />
            <label htmlFor="featured" className="text-sm text-[#9ca3af]">Featured post</label>
          </div>
        </div>
      </div>
    </form>
  );
}
