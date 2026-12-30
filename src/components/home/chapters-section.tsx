import Link from "next/link";
import { ChapterMap } from "@/components/shared/chapter-map";
import { Button } from "@/components/ui/button";

export function ChaptersSection() {
  return (
    <section className="bg-ink text-white">
      <div className="container-wide py-20 grid gap-12 md:grid-cols-2 md:items-center">
        <div>
          <h2 className="text-3xl md:text-5xl">Four cities, one community</h2>
          <p className="mt-5 text-lg text-white/80 max-w-md">
            Chapters bring courses, seminars and project work closer to home, starting with
            Faisalabad, Lahore, Islamabad and Karachi. More cities will follow.
          </p>
          <Button size="lg" className="mt-8" asChild>
            <Link href="/chapters">Find your chapter</Link>
          </Button>
        </div>
        <ChapterMap className="w-full max-w-md mx-auto" />
      </div>
    </section>
  );
}
