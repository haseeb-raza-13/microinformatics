"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toaster";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getInitials } from "@/lib/utils";

const profileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  bio: z.string().optional(),
});
type ProfileInput = z.infer<typeof profileSchema>;

interface ProfileFormProps {
  user: { name: string; email: string; image: string | null; bio: string | null };
}

export function ProfileForm({ user }: ProfileFormProps) {
  const router = useRouter();
  const { update } = useSession();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<ProfileInput>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: user.name, bio: user.bio ?? "" },
  });

  const onSubmit = async (data: ProfileInput) => {
    setLoading(true);
    try {
      const res = await fetch("/api/user/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        await update({ name: data.name });
        router.refresh();
        toast({ title: "Profile updated", variant: "success" });
      } else {
        toast({ title: "Update failed", variant: "error" });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-ink">My Profile</h1>
        <p className="text-muted mt-1">Update your personal information</p>
      </div>

      {/* Avatar */}
      <div className="flex items-center gap-4">
        <Avatar className="w-20 h-20">
          <AvatarImage src={user.image ?? ""} />
          <AvatarFallback className="text-2xl">{getInitials(user.name)}</AvatarFallback>
        </Avatar>
        <div>
          <p className="font-semibold text-ink">{user.name}</p>
          <p className="text-sm text-muted">{user.email}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 [&_label]:text-[#d1d5db] rounded-xl border border-[#1f2937] bg-[#111827] p-6">
        <div className="space-y-1.5">
          <Label>Full Name</Label>
          <Input error={!!errors.name} {...register("name")} />
          {errors.name && <p className="text-xs text-[#ef4444]">{errors.name.message}</p>}
        </div>
        <div className="space-y-1.5">
          <Label>Bio (optional)</Label>
          <Textarea placeholder="Tell us about yourself..." {...register("bio")} />
        </div>
        <Button type="submit" variant="gradient" disabled={loading}>
          {loading ? "Saving..." : "Save Changes"}
        </Button>
      </form>
    </div>
  );
}
