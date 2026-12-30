"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { contactLink } from "@/constants/programs";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toaster";
import { CheckCircle2, ArrowRight } from "lucide-react";

interface EnrollButtonProps {
  courseId: string;
  courseSlug: string;
  courseTitle: string;
  price: number;
  isEnrolled: boolean;
  isLoggedIn: boolean;
}

export function EnrollButton({ courseId, courseSlug, courseTitle, price, isEnrolled, isLoggedIn }: EnrollButtonProps) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  if (isEnrolled) {
    return (
      <Button variant="accent" size="lg" className="w-full" asChild>
        <Link href={`/courses/${courseSlug}/learn`}>
          <CheckCircle2 className="w-4 h-4" /> Continue Learning
          <ArrowRight className="w-4 h-4 ml-auto" />
        </Link>
      </Button>
    );
  }

  if (price > 0) {
    return (
      <Button variant="gradient" size="lg" className="w-full" asChild>
        <Link href={contactLink(`Enrol: ${courseTitle}`)}>Contact us to enroll</Link>
      </Button>
    );
  }

  if (!isLoggedIn) {
    return (
      <Button variant="gradient" size="lg" className="w-full" asChild>
        <Link href={`/login?callbackUrl=/courses/${courseSlug}`}>
          Sign in to Enroll
        </Link>
      </Button>
    );
  }

  const handleEnroll = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/courses/${courseId}/enroll`, { method: "POST" });
      const data = await res.json();

      if (!res.ok) {
        if (res.status === 409) {
          router.push(`/courses/${courseSlug}/learn`);
          return;
        }
        toast({ title: "Enrollment failed", description: data.error, variant: "error" });
        return;
      }

      toast({ title: "Enrolled!", description: "You can now access the course.", variant: "success" });
      router.push(`/courses/${courseSlug}/learn`);
      router.refresh();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      variant="gradient"
      size="lg"
      className="w-full"
      onClick={handleEnroll}
      disabled={loading}
    >
      {loading ? "Processing..." : "Enroll for Free"}
    </Button>
  );
}
