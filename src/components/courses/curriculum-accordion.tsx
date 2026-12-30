"use client";

import { useState } from "react";
import { ChevronDown, Play, FileText, Lock } from "lucide-react";
import { cn, formatDuration } from "@/lib/utils";

interface Lesson {
  id: string;
  title: string;
  slug: string;
  type: string;
  duration?: number | null;
  isFree: boolean;
}

interface Section {
  id: string;
  title: string;
  lessons: Lesson[];
}

interface CurriculumAccordionProps {
  sections: Section[];
  isEnrolled: boolean;
}

export function CurriculumAccordion({ sections, isEnrolled }: CurriculumAccordionProps) {
  const [open, setOpen] = useState<string | null>(sections[0]?.id ?? null);

  return (
    <div className="rounded-3xl border border-line overflow-hidden">
      {sections.map((section, i) => (
        <div key={section.id} className={cn(i > 0 && "border-t border-line")}>
          <button
            onClick={() => setOpen(open === section.id ? null : section.id)}
            className="flex items-center justify-between w-full px-5 py-4 bg-white hover:bg-line transition-colors"
          >
            <div className="text-left">
              <span className="font-semibold text-ink text-base">{section.title}</span>
              <span className="ml-2 text-sm text-muted">
                {section.lessons.length} lessons
              </span>
            </div>
            <ChevronDown
              className={cn(
                "w-4 h-4 text-muted transition-transform shrink-0",
                open === section.id && "rotate-180"
              )}
            />
          </button>

          {open === section.id && (
            <div className="bg-paper">
              {section.lessons.map((lesson) => {
                const canAccess = isEnrolled || lesson.isFree;
                const Icon = lesson.type === "VIDEO" ? Play : FileText;
                return (
                  <div
                    key={lesson.id}
                    className="flex items-center justify-between px-5 py-3 border-t border-line hover:bg-white transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-4 h-4 text-muted shrink-0" />
                      <span className={cn("text-base", canAccess ? "text-body" : "text-muted")}>
                        {lesson.title}
                      </span>
                      {lesson.isFree && !isEnrolled && (
                        <span className="px-2 py-0.5 rounded-full text-sm bg-ember/20 text-primary border border-ember/30">
                          Preview
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted">
                      {lesson.duration && <span>{formatDuration(lesson.duration / 3600)}</span>}
                      {!canAccess && <Lock className="w-3.5 h-3.5" />}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
