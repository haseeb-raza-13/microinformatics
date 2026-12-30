import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="min-h-screen bg-paper grid place-items-center px-6 py-20 text-center">
      <div>
        <h1 className="text-4xl font-bold text-ink">We can&apos;t find that page</h1>
        <p className="mt-4 text-lg text-muted">The link may be old, or the page may have moved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button variant="gradient" size="lg" asChild><Link href="/courses">See courses</Link></Button>
          <Button variant="outline" size="lg" asChild><Link href="/">Go to the home page</Link></Button>
        </div>
      </div>
    </main>
  );
}
