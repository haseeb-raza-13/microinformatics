"use client";

import { useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Mail, Lock, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { registerSchema, type RegisterInput } from "@/lib/validations";
import { toast } from "@/components/ui/toaster";

export default function RegisterPage() {
  const router = useRouter();
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterInput) => {
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: data.name, email: data.email, password: data.password }),
      });
      const body = await res.json();
      if (!res.ok) {
        toast({ title: "Registration failed", description: body.error, variant: "error" });
        return;
      }
      // Auto sign-in
      await signIn("credentials", { email: data.email, password: data.password, redirect: false });
      toast({ title: "Account created!", description: "Welcome to Microinformatics.", variant: "success" });
      router.push("/dashboard");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-[#e2e8f0] shadow-2xl">
      <CardHeader className="text-center pb-4">
        <CardTitle className="text-2xl">Create an account</CardTitle>
        <CardDescription>Start your learning journey with Microinformatics</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button variant="outline" className="w-full" onClick={() => signIn("google", { callbackUrl: "/dashboard" })}>
          <span className="text-base font-bold">G</span> Continue with Google
        </Button>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[#e2e8f0]" />
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="bg-white px-3 text-[#94a3b8]">or register with email</span>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="name">Full Name</Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]" />
              <Input id="name" placeholder="John Doe" className="pl-9" error={!!errors.name} {...register("name")} />
            </div>
            {errors.name && <p className="text-xs text-[#ef4444]">{errors.name.message}</p>}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]" />
              <Input id="email" type="email" placeholder="you@example.com" className="pl-9" error={!!errors.email} {...register("email")} />
            </div>
            {errors.email && <p className="text-xs text-[#ef4444]">{errors.email.message}</p>}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]" />
              <Input
                id="password"
                type={showPass ? "text" : "password"}
                placeholder="Min. 8 characters"
                className="pl-9 pr-9"
                error={!!errors.password}
                {...register("password")}
              />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94a3b8] hover:text-[#0f172a]">
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && <p className="text-xs text-[#ef4444]">{errors.password.message}</p>}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]" />
              <Input id="confirmPassword" type="password" placeholder="Repeat password" className="pl-9" error={!!errors.confirmPassword} {...register("confirmPassword")} />
            </div>
            {errors.confirmPassword && <p className="text-xs text-[#ef4444]">{errors.confirmPassword.message}</p>}
          </div>

          <Button type="submit" variant="gradient" className="w-full" disabled={loading}>
            {loading ? "Creating account..." : "Create Account"}
          </Button>
        </form>

        <p className="text-center text-sm text-[#64748b]">
          Already have an account?{" "}
          <Link href="/login" className="text-[#D44500] hover:underline font-medium">Sign in</Link>
        </p>
      </CardContent>
    </Card>
  );
}
