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

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  role: z.string().min(2, "Role is required"),
  bio: z.string().optional(),
  imageUrl: z.string().url("Enter a valid URL").optional().or(z.literal("")),
  linkedinUrl: z.string().url("Enter a valid URL").optional().or(z.literal("")),
  twitterUrl: z.string().url("Enter a valid URL").optional().or(z.literal("")),
  githubUrl: z.string().url("Enter a valid URL").optional().or(z.literal("")),
  order: z.coerce.number().default(0),
  isActive: z.boolean().default(true),
});

type FormInput = z.infer<typeof schema>;

type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string | null;
  imageUrl: string | null;
  linkedinUrl: string | null;
  twitterUrl: string | null;
  githubUrl: string | null;
  order: number;
  isActive: boolean;
};

export function TeamForm({ member }: { member?: TeamMember }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<z.input<typeof schema>, unknown, FormInput>({
    resolver: zodResolver(schema),
    defaultValues: member
      ? {
          name: member.name,
          role: member.role,
          bio: member.bio ?? "",
          imageUrl: member.imageUrl ?? "",
          linkedinUrl: member.linkedinUrl ?? "",
          twitterUrl: member.twitterUrl ?? "",
          githubUrl: member.githubUrl ?? "",
          order: member.order,
          isActive: member.isActive,
        }
      : { order: 0, isActive: true },
  });

  const onSubmit = async (data: FormInput) => {
    setLoading(true);
    try {
      const payload = {
        ...data,
        imageUrl: data.imageUrl || undefined,
        linkedinUrl: data.linkedinUrl || undefined,
        twitterUrl: data.twitterUrl || undefined,
        githubUrl: data.githubUrl || undefined,
        bio: data.bio || undefined,
      };

      const url = member ? `/api/team/${member.id}` : "/api/team";
      const method = member ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        toast({ title: member ? "Member updated" : "Member added", variant: "success" });
        router.push("/admin/team");
        router.refresh();
      } else {
        const body = await res.json();
        toast({ title: "Error", description: body.error ?? "Something went wrong", variant: "error" });
      }
    } finally {
      setLoading(false);
    }
  };

  const deleteMember = async () => {
    if (!member || !confirm("Remove this team member?")) return;
    const res = await fetch(`/api/team/${member.id}`, { method: "DELETE" });
    if (res.ok) {
      toast({ title: "Member removed", variant: "success" });
      router.push("/admin/team");
      router.refresh();
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl mx-auto space-y-6 [&_label]:text-[#d1d5db]">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-2xl font-bold text-ink">{member ? "Edit Team Member" : "Add Team Member"}</h1>
        <div className="flex gap-3">
          {member && (
            <Button type="button" variant="outline" onClick={deleteMember} className="text-[#ef4444] border-[#ef4444]/30 hover:bg-[#ef4444]/10">
              Remove
            </Button>
          )}
          <Button type="submit" variant="gradient" disabled={loading}>
            {loading ? "Saving…" : member ? "Update" : "Add Member"}
          </Button>
        </div>
      </div>

      <div className="rounded-xl border border-[#1f2937] bg-[#111827] p-6 space-y-5">
        <div className="grid sm:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <Label>Name *</Label>
            <Input placeholder="Full name" error={!!errors.name} {...register("name")} />
            {errors.name && <p className="text-xs text-[#ef4444]">{errors.name.message}</p>}
          </div>

          <div className="space-y-1.5">
            <Label>Role / Title *</Label>
            <Input placeholder="e.g. Lead Data Scientist" error={!!errors.role} {...register("role")} />
            {errors.role && <p className="text-xs text-[#ef4444]">{errors.role.message}</p>}
          </div>
        </div>

        <div className="space-y-1.5">
          <Label>Bio</Label>
          <Textarea placeholder="Short bio shown on the team page..." className="min-h-[100px]" {...register("bio")} />
        </div>

        <div className="space-y-1.5">
          <Label>Profile Image URL</Label>
          <Input placeholder="https://..." error={!!errors.imageUrl} {...register("imageUrl")} />
          {errors.imageUrl && <p className="text-xs text-[#ef4444]">{errors.imageUrl.message}</p>}
        </div>
      </div>

      <div className="rounded-xl border border-[#1f2937] bg-[#111827] p-6 space-y-5">
        <h2 className="text-sm font-semibold text-[#9ca3af] uppercase tracking-wider">Social Links</h2>

        <div className="space-y-1.5">
          <Label>LinkedIn URL</Label>
          <Input placeholder="https://linkedin.com/in/..." error={!!errors.linkedinUrl} {...register("linkedinUrl")} />
          {errors.linkedinUrl && <p className="text-xs text-[#ef4444]">{errors.linkedinUrl.message}</p>}
        </div>

        <div className="space-y-1.5">
          <Label>GitHub URL</Label>
          <Input placeholder="https://github.com/..." error={!!errors.githubUrl} {...register("githubUrl")} />
          {errors.githubUrl && <p className="text-xs text-[#ef4444]">{errors.githubUrl.message}</p>}
        </div>

        <div className="space-y-1.5">
          <Label>Twitter URL</Label>
          <Input placeholder="https://twitter.com/..." error={!!errors.twitterUrl} {...register("twitterUrl")} />
          {errors.twitterUrl && <p className="text-xs text-[#ef4444]">{errors.twitterUrl.message}</p>}
        </div>
      </div>

      <div className="rounded-xl border border-[#1f2937] bg-[#111827] p-6 space-y-5">
        <h2 className="text-sm font-semibold text-[#9ca3af] uppercase tracking-wider">Display Settings</h2>

        <div className="grid sm:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <Label>Display Order</Label>
            <Input type="number" min="0" {...register("order")} />
          </div>

          <div className="flex items-center gap-2 pt-5">
            <input id="isActive" type="checkbox" {...register("isActive")} className="w-4 h-4 accent-[#D44500]" />
            <label htmlFor="isActive" className="text-sm text-[#9ca3af]">Active (shown on team page)</label>
          </div>
        </div>
      </div>
    </form>
  );
}
