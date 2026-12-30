"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Award, CheckCircle2, Circle, ExternalLink, Play, FileText, ChevronLeft, ChevronRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { toast, toastError } from "@/components/ui/toaster";
import { cn } from "@/lib/utils";

interface Lesson { id: string; title: string; type: string; videoUrl?: string | null; content?: string | null; order: number; isFree: boolean; }
interface Section { id: string; title: string; lessons: Lesson[]; }
interface Course { id: string; slug: string; title: string; sections: Section[]; }

interface Props {
  course: Course;
  currentLesson: Lesson | null;
  completedLessonIds: Set<string>;
  userId: string;
  materialsUrl: string | null;
  offersCertificate: boolean;
}

export function LessonPlayer({ course, currentLesson, completedLessonIds, materialsUrl, offersCertificate }: Props) {
  const router = useRouter();
  const [completed, setCompleted] = useState(new Set(completedLessonIds));
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [marking, setMarking] = useState(false);

  const allLessons = course.sections.flatMap((s) => s.lessons);
  const totalLessons = allLessons.length;
  const completedCount = completed.size;
  const progressPct = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  const currentIdx = allLessons.findIndex((l) => l.id === currentLesson?.id);
  const prevLesson = allLessons[currentIdx - 1];
  const nextLesson = allLessons[currentIdx + 1];

  const markComplete = async () => {
    if (!currentLesson || completed.has(currentLesson.id)) return;
    setMarking(true);
    try {
      const res = await fetch(`/api/courses/${course.id}/progress`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonId: currentLesson.id }),
      }).catch(() => null);
      if (res?.ok) {
        setCompleted(new Set([...completed, currentLesson.id]));
        toast({ title: "Lesson completed!", variant: "success" });
        if (nextLesson) {
          router.push(`/courses/${course.slug}/learn?lesson=${nextLesson.id}`);
        }
      } else {
        await toastError(res);
      }
    } finally {
      setMarking(false);
    }
  };

  return (
    <div className="flex h-screen bg-[#0a0f1e] overflow-hidden pt-16">
      {/* Sidebar */}
      <aside className={cn(
        "fixed md:relative z-40 top-16 md:top-0 h-[calc(100vh-4rem)] md:h-screen w-72 bg-[#060b16] border-r border-[#1f2937] flex flex-col transition-transform duration-300",
        sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      )}>
        {/* Progress */}
        <div className="p-4 border-b border-[#1f2937]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-white">{course.title}</span>
            <button className="md:hidden text-[#6b7280]" onClick={() => setSidebarOpen(false)}>
              <X className="w-4 h-4" />
            </button>
          </div>
          <Progress value={progressPct} className="h-1.5" />
          <p className="text-xs text-[#6b7280] mt-1">{completedCount}/{totalLessons} lessons complete</p>
        </div>

        {/* Lesson list */}
        <nav className="flex-1 overflow-y-auto p-2">
          {course.sections.map((section) => (
            <div key={section.id} className="mb-2">
              <p className="px-3 py-1.5 text-xs font-semibold text-[#6b7280] uppercase tracking-wider">{section.title}</p>
              {section.lessons.map((lesson) => {
                const isActive = lesson.id === currentLesson?.id;
                const isDone = completed.has(lesson.id);
                return (
                  <Link
                    key={lesson.id}
                    href={`/courses/${course.slug}/learn?lesson=${lesson.id}`}
                    className={cn(
                      "flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm transition-colors mb-0.5",
                      isActive ? "bg-[#D44500]/10 text-[#60a5fa] border border-[#D44500]/20" : "text-[#9ca3af] hover:text-white hover:bg-[#111827]"
                    )}
                  >
                    {isDone
                      ? <CheckCircle2 className="w-4 h-4 text-[#F07000] shrink-0" />
                      : isActive
                        ? <Play className="w-4 h-4 text-[#D44500] shrink-0" />
                        : <Circle className="w-4 h-4 shrink-0" />
                    }
                    <span className="line-clamp-2">{lesson.title}</span>
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        {/* Top bar */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#1f2937] bg-[#060b16] sticky top-0 z-10">
          <button className="md:hidden p-1 text-[#6b7280]" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3 ml-auto">
            {prevLesson && (
              <Button variant="ghost" size="sm" asChild>
                <Link href={`/courses/${course.slug}/learn?lesson=${prevLesson.id}`}>
                  <ChevronLeft className="w-4 h-4" /> Prev
                </Link>
              </Button>
            )}
            {currentLesson && !completed.has(currentLesson.id) && (
              <Button variant="accent" size="sm" onClick={markComplete} disabled={marking}>
                {marking ? "Saving..." : "Mark Complete"}
              </Button>
            )}
            {nextLesson && (
              <Button variant="default" size="sm" asChild>
                <Link href={`/courses/${course.slug}/learn?lesson=${nextLesson.id}`}>
                  Next <ChevronRight className="w-4 h-4" />
                </Link>
              </Button>
            )}
          </div>
        </div>

        <div className="max-w-3xl mx-auto p-6">
          {offersCertificate && totalLessons > 0 && completedCount >= totalLessons && (
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-gold p-5 text-ink">
              <div>
                <p className="text-lg font-bold">You finished this course</p>
                <p>Your certificate is ready.</p>
              </div>
              <Button variant="gradient" asChild>
                <Link href="/dashboard/certificates"><Award className="w-4 h-4" /> Get your certificate</Link>
              </Button>
            </div>
          )}
          {materialsUrl && (
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#1f2937] bg-[#111827] p-5">
              <div>
                <p className="font-bold text-white">Course materials</p>
                <p className="text-sm text-[#9ca3af]">Files for this course open in a new tab.</p>
              </div>
              <Button variant="gradient" asChild>
                <a href={materialsUrl} target="_blank" rel="noopener noreferrer">
                  Open course materials <ExternalLink className="w-4 h-4" />
                </a>
              </Button>
            </div>
          )}
          {currentLesson ? (
            <>
              <h1 className="text-2xl font-bold text-white mb-6">{currentLesson.title}</h1>
              {currentLesson.type === "VIDEO" && currentLesson.videoUrl ? (
                <div className="relative aspect-video bg-black rounded-xl overflow-hidden mb-6">
                  <iframe
                    src={currentLesson.videoUrl}
                    className="w-full h-full"
                    allowFullScreen
                    title={currentLesson.title}
                  />
                </div>
              ) : currentLesson.content ? (
                <div className="prose-dark" dangerouslySetInnerHTML={{ __html: currentLesson.content }} />
              ) : (
                <div className="text-[#9ca3af]">{materialsUrl ? "This lesson has no recording yet. Use the course materials above." : "This lesson has no recording yet."}</div>
              )}
            </>
          ) : (
            <div className="text-center py-20 text-[#9ca3af]">Select a lesson to get started.</div>
          )}
        </div>
      </main>
    </div>
  );
}
