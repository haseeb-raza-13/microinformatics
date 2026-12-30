import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { siteConfig } from "@/constants/site";

export const metadata: Metadata = { title: "Reset Password" };

// Self-service reset arrives with the accounts stage. Until then, say so plainly
// instead of pretending an email was sent.
export default function ForgotPasswordPage() {
  return (
    <Card className="border-line shadow-none">
      <CardHeader className="text-center pb-4">
        <CardTitle as="h1" className="text-2xl">Reset Password</CardTitle>
        <CardDescription>
          Contact us from your registered email address and our team will help you regain access.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-center">
        <a href={`mailto:${siteConfig.email}`} className="block text-base text-primary hover:underline">
          {siteConfig.email}
        </a>
        <Link href="/login" className="inline-flex items-center gap-2 text-base text-muted hover:text-ink">
          <ArrowLeft className="w-4 h-4" /> Back to login
        </Link>
      </CardContent>
    </Card>
  );
}
