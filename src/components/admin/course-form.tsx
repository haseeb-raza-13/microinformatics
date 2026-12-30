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
import { toast } from "@/components/ui/toaster";
import { slugify } from "@/lib/utils";

const schema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  description: z.string().min(20, "Description must be at least 20 characters"),
  longDescription: z.string().optional(),
  thumbnailUrl: z.string().optional(),
  previewVideoUrl: z.string().url("Enter a valid URL").optional().or(z.literal("")),
  materialsUrl: z.string().url("Enter a valid URL").optional().or(z.literal("")),
  category: z.enum(["DATA_SCIENCE", "AI", "BIOINFORMATICS", "RESEARCH"]),
  level: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED"]),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).default("DRAFT"),
  price: z.coerce.number().int("Use whole rupees").min(0),
  durationHours: z.coerce.number().min(0).optional(),
  language: z.string().default("English"),
  prerequisites: z.string().optional(),
  whatYouLearn: z.string().optional(),
  tags: z.string().optional(),
  featured: z.boolean().default(false),
});

type FormInput = z.infer<typeof schema>;

type Course = {
  id: string;
  title: string;
  slug: string;
  description: string;
  longDescription: string | null;
  thumbnailUrl: string | null;
  previewVideoUrl: string | null;
  materialsUrl: string | null;
  category: "DATA_SCIENCE" | "AI" | "BIOINFORMATICS" | "RESEARCH";
  level: "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  price: number;
  durationHours: number | null;
  language: string;
  prerequisites: string | null;
  whatYouLearn: string[];
  tags: string[];
  featured: boolean;
};

export function CourseForm({ course }: { course?: Course }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, watch, formState: { errors } } = useForm<z.input<typeof schema>, unknown, FormInput>({
    resolver: zodResolver(schema),
    defaultValues: course
      ? {
          title: course.title,
          description: course.description,
          longDescription: course.longDescription ?? "",
          thumbnailUrl: course.thumbnailUrl ?? "",
          previewVideoUrl: course.previewVideoUrl ?? "",
          materialsUrl: course.materialsUrl ?? "",
          category: course.category,
          level: course.level,
          status: course.status,
          price: course.price,
          durationHours: course.durationHours ?? undefined,
          language: course.language,
          prerequisites: course.prerequisites ?? "",
          whatYouLearn: course.whatYouLearn.join("\n"),
          tags: course.tags.join(", "),
          featured: course.featured,
        }
      : { category: "DATA_SCIENCE", level: "BEGINNER", status: "DRAFT", price: 0, language: "English", featured: false },
  });

  const title = watch("title");

  const onSubmit = async (data: FormInput) => {
    setLoading(true);
    try {
      const payload = {
        ...data,
        slug: course?.slug ?? slugify(data.title),
        whatYouLearn: data.whatYouLearn
          ? data.whatYouLearn.split("\n").map((s) => s.trim()).filter(Boolean)
          : [],
        tags: data.tags ? data.tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
        thumbnailUrl: data.thumbnailUrl || undefined,
        previewVideoUrl: data.previewVideoUrl || undefined,
        longDescription: data.longDescription || undefined,
        prerequisites: data.prerequisites || undefined,
      };

      const url = course ? `/api/courses/${course.id}` : "/api/courses";
      const method = course ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        toast({ title: course ? "Course updated" : "Course created", variant: "success" });
        router.push("/admin/courses");
        router.refresh();
      } else {
        const body = await res.json();
        toast({ title: "Error", description: body.error ?? "Something went wrong", variant: "error" });
      }
    } finally {
      setLoading(false);
    }
  };

  const deleteCourse = async () => {
    if (!course || !confirm("Delete this course? This cannot be undone.")) return;
    const res = await fetch(`/api/courses/${course.id}`, { method: "DELETE" });
    if (res.ok) {
      toast({ title: "Course deleted", variant: "success" });
      router.push("/admin/courses");
      router.refresh();
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-3xl mx-auto space-y-6 [&_label]:text-[#d1d5db]">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-2xl font-bold text-ink">{course ? "Edit Course" : "New Course"}</h1>
        <div className="flex gap-3">
          {course && (
            <Button type="button" variant="outline" onClick={deleteCourse} className="text-[#ef4444] border-[#ef4444]/30 hover:bg-[#ef4444]/10">
              Delete
            </Button>
          )}
          <Button type="submit" variant="gradient" disabled={loading}>
            {loading ? "Saving…" : course ? "Update Course" : "Create Course"}
          </Button>
        </div>
      </div>

      {/* Core Info */}
      <div className="rounded-xl border border-[#1f2937] bg-[#111827] p-6 space-y-5">
        <h2 className="text-sm font-semibold text-[#9ca3af] uppercase tracking-wider">Course Info</h2>

        <div className="space-y-1.5">
          <Label>Title *</Label>
          <Input placeholder="Course title" error={!!errors.title} {...register("title")} />
          {errors.title && <p className="text-xs text-[#ef4444]">{errors.title.message}</p>}
          {title && !course && (
            <p className="text-xs text-[#6b7280]">Slug: <span className="text-[#9ca3af]">{slugify(title)}</span></p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label>Short Description *</Label>
          <Textarea placeholder="2-3 sentence summary shown in course listings..." className="min-h-[80px]" error={!!errors.description} {...register("description")} />
          {errors.description && <p className="text-xs text-[#ef4444]">{errors.description.message}</p>}
        </div>

        <div className="space-y-1.5">
          <Label>Long Description <span className="text-[#6b7280] font-normal">(HTML supported)</span></Label>
          <Textarea placeholder="Full course description with HTML formatting..." className="min-h-[200px] font-mono text-xs" {...register("longDescription")} />
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <Label>Thumbnail URL</Label>
            <Input placeholder="https://..." error={!!errors.thumbnailUrl} {...register("thumbnailUrl")} />
            {errors.thumbnailUrl && <p className="text-xs text-[#ef4444]">{errors.thumbnailUrl.message}</p>}
          </div>
          <div className="space-y-1.5">
            <Label>Preview Video URL</Label>
            <Input placeholder="https://..." error={!!errors.previewVideoUrl} {...register("previewVideoUrl")} />
            {errors.previewVideoUrl && <p className="text-xs text-[#ef4444]">{errors.previewVideoUrl.message}</p>}
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="materialsUrl">Course materials link</Label>
          <Input id="materialsUrl" placeholder="https://drive.google.com/drive/folders/..." error={!!errors.materialsUrl} {...register("materialsUrl")} />
          {errors.materialsUrl && <p className="text-xs text-[#ef4444]">{errors.materialsUrl.message}</p>}
          <p className="text-xs text-[#9ca3af]">Google Drive folder or GitHub repository. Shown only to enrolled students.</p>
        </div>
      </div>

      {/* Classification */}
      <div className="rounded-xl border border-[#1f2937] bg-[#111827] p-6 space-y-5">
        <h2 className="text-sm font-semibold text-[#9ca3af] uppercase tracking-wider">Classification</h2>

        <div className="grid sm:grid-cols-3 gap-5">
          <div className="space-y-1.5">
            <Label>Category *</Label>
            <select
              {...register("category")}
              className="w-full rounded-lg bg-[#0a0f1e] border border-[#1f2937] text-white text-sm px-3 py-2 focus:outline-none focus:border-[#D44500]"
            >
              <option value="DATA_SCIENCE">Data Science</option>
              <option value="AI">Artificial Intelligence</option>
              <option value="BIOINFORMATICS">Bioinformatics</option>
              <option value="RESEARCH">Research</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <Label>Level *</Label>
            <select
              {...register("level")}
              className="w-full rounded-lg bg-[#0a0f1e] border border-[#1f2937] text-white text-sm px-3 py-2 focus:outline-none focus:border-[#D44500]"
            >
              <option value="BEGINNER">Beginner</option>
              <option value="INTERMEDIATE">Intermediate</option>
              <option value="ADVANCED">Advanced</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <Label>Status *</Label>
            <select
              {...register("status")}
              className="w-full rounded-lg bg-[#0a0f1e] border border-[#1f2937] text-white text-sm px-3 py-2 focus:outline-none focus:border-[#D44500]"
            >
              <option value="DRAFT">Draft</option>
              <option value="PUBLISHED">Published</option>
              <option value="ARCHIVED">Archived</option>
            </select>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-5">
          <div className="space-y-1.5">
            <Label>Price (PKR, whole rupees)</Label>
            <Input type="number" min="0" step="1" placeholder="0" {...register("price")} />
          </div>

          <div className="space-y-1.5">
            <Label>Duration (hours)</Label>
            <Input type="number" min="0" step="0.5" placeholder="e.g. 12.5" {...register("durationHours")} />
          </div>

          <div className="space-y-1.5">
            <Label>Language</Label>
            <Input placeholder="English" {...register("language")} />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <input id="featured" type="checkbox" {...register("featured")} className="w-4 h-4 accent-[#D44500]" />
          <label htmlFor="featured" className="text-sm text-[#9ca3af]">Featured course</label>
        </div>
      </div>

      {/* Curriculum Metadata */}
      <div className="rounded-xl border border-[#1f2937] bg-[#111827] p-6 space-y-5">
        <h2 className="text-sm font-semibold text-[#9ca3af] uppercase tracking-wider">Curriculum Metadata</h2>

        <div className="space-y-1.5">
          <Label>Prerequisites</Label>
          <Textarea placeholder="What students should know before taking this course..." className="min-h-[80px]" {...register("prerequisites")} />
        </div>

        <div className="space-y-1.5">
          <Label>What You&apos;ll Learn <span className="text-[#6b7280] font-normal">(one item per line)</span></Label>
          <Textarea
            placeholder={"Build ML models from scratch\nUnderstand neural networks\nApply Python for data analysis"}
            className="min-h-[120px]"
            {...register("whatYouLearn")}
          />
        </div>

        <div className="space-y-1.5">
          <Label>Tags <span className="text-[#6b7280] font-normal">(comma separated)</span></Label>
          <Input placeholder="python, machine-learning, genomics" {...register("tags")} />
        </div>
      </div>
    </form>
  );
}
