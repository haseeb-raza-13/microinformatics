"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/constants/site";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-screen bg-paper grid place-items-center px-6 py-20 text-center">
      <div>
        <h1 className="text-4xl font-bold text-ink">This page did not load</h1>
        <p className="mt-4 text-lg text-muted">
          Try again in a moment. If it keeps happening, email{" "}
          <a href={`mailto:${siteConfig.email}`} className="text-primary underline underline-offset-4">{siteConfig.email}</a>.
        </p>
        <Button variant="gradient" size="lg" className="mt-8" onClick={() => retry()}>Try again</Button>
      </div>
    </main>
  );
}
