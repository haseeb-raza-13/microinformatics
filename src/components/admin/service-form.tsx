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

const schema = z.object({
  title: z.string().min(3, "Title required"),
  description: z.string().min(20, "Description must be at least 20 characters"),
  longDescription: z.string().optional(),
  category: z.enum(["AI_AUTOMATION", "WEB_DEVELOPMENT", "APP_DEVELOPMENT", "CONSULTING", "OTHER"]),
  featured: z.boolean().default(false),
  order: z.coerce.number().default(0),
});

type FormInput = z.infer<typeof schema>;

type Service = {
  id: string;
  title: string;
  description: string;
  longDescription: string | null;
  category: "AI_AUTOMATION" | "WEB_DEVELOPMENT" | "APP_DEVELOPMENT" | "CONSULTING" | "OTHER";
  featured: boolean;
  order: number;
};

export function ServiceForm({ service }: { service?: Service }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<z.input<typeof schema>, unknown, FormInput>({
    resolver: zodResolver(schema),
    defaultValues: service ? { ...service, longDescription: service.longDescription ?? "" } : { category: "OTHER", featured: false, order: 0 },
  });

  const onSubmit = async (data: FormInput) => {
    setLoading(true);
    try {
      const url = service ? `/api/services/${service.id}` : "/api/services";
      const method = service ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        toast({ title: service ? "Service updated" : "Service created", variant: "success" });
        router.push("/admin/services");
        router.refresh();
      } else {
        const body = await res.json();
        toast({ title: "Error", description: body.error ?? "Something went wrong", variant: "error" });
      }
    } finally {
      setLoading(false);
    }
  };

  const deleteService = async () => {
    if (!service || !confirm("Delete this service?")) return;
    const res = await fetch(`/api/services/${service.id}`, { method: "DELETE" }).catch(() => null);
    if (res?.ok) {
      toast({ title: "Service deleted", variant: "success" });
      router.push("/admin/services");
      router.refresh();
    } else {
      await toastError(res);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl mx-auto space-y-6 [&_label]:text-[#d1d5db]">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-2xl font-bold text-ink">{service ? "Edit Service" : "New Service"}</h1>
        <div className="flex gap-3">
          {service && (
            <Button type="button" variant="outline" onClick={deleteService} className="text-[#ef4444] border-[#ef4444]/30 hover:bg-[#ef4444]/10">
              Delete
            </Button>
          )}
          <Button type="submit" variant="gradient" disabled={loading}>
            {loading ? "Saving…" : service ? "Update" : "Create"}
          </Button>
        </div>
      </div>

      <div className="rounded-xl border border-[#1f2937] bg-[#111827] p-6 space-y-5">
        <div className="space-y-1.5">
          <Label>Title *</Label>
          <Input placeholder="Service title" error={!!errors.title} {...register("title")} />
          {errors.title && <p className="text-xs text-[#ef4444]">{errors.title.message}</p>}
        </div>

        <div className="space-y-1.5">
          <Label>Short Description *</Label>
          <Textarea placeholder="2-3 sentence summary shown in listings..." className="min-h-[80px]" error={!!errors.description} {...register("description")} />
          {errors.description && <p className="text-xs text-[#ef4444]">{errors.description.message}</p>}
        </div>

        <div className="space-y-1.5">
          <Label>Long Description <span className="text-[#6b7280] font-normal">(HTML, shown on detail page)</span></Label>
          <Textarea placeholder="Full service description with HTML formatting..." className="min-h-[200px] font-mono text-xs" {...register("longDescription")} />
        </div>

        <div className="grid sm:grid-cols-3 gap-5">
          <div className="space-y-1.5">
            <Label>Category *</Label>
            <select
              {...register("category")}
              className="w-full rounded-lg bg-[#0a0f1e] border border-[#1f2937] text-white text-sm px-3 py-2 focus:outline-none focus:border-[#D44500]"
            >
              <option value="AI_AUTOMATION">AI Automation</option>
              <option value="WEB_DEVELOPMENT">Web Development</option>
              <option value="APP_DEVELOPMENT">App Development</option>
              <option value="CONSULTING">Consulting</option>
              <option value="OTHER">Other</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <Label>Display Order</Label>
            <Input type="number" min="0" {...register("order")} />
          </div>

          <div className="flex items-center gap-2 pt-5">
            <input id="featured" type="checkbox" {...register("featured")} className="w-4 h-4 accent-[#D44500]" />
            <label htmlFor="featured" className="text-sm text-[#9ca3af]">Featured</label>
          </div>
        </div>
      </div>
    </form>
  );
}
