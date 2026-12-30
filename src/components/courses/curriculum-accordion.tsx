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
    <div className="rounded-xl border border-[#1f2937] overflow-hidden">
      {sections.map((section, i) => (
        <div key={section.id} className={cn(i > 0 && "border-t border-[#1f2937]")}>
          <button
            onClick={() => setOpen(open === section.id ? null : section.id)}
            className="flex items-center justify-between w-full px-5 py-4 bg-[#111827] hover:bg-[#1f2937] transition-colors"
          >
            <div className="text-left">
              <span className="font-semibold text-white text-sm">{section.title}</span>
              <span className="ml-2 text-xs text-[#6b7280]">
                {section.lessons.length} lessons
              </span>
            </div>
            <ChevronDown
              className={cn(
                "w-4 h-4 text-[#6b7280] transition-transform shrink-0",
                open === section.id && "rotate-180"
              )}
            />
          </button>

          {open === section.id && (
            <div className="bg-[#0a0f1e]">
              {section.lessons.map((lesson) => {
                const canAccess = isEnrolled || lesson.isFree;
                const Icon = lesson.type === "VIDEO" ? Play : FileText;
                return (
                  <div
                    key={lesson.id}
                    className="flex items-center justify-between px-5 py-3 border-t border-[#1f2937] hover:bg-[#111827] transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-4 h-4 text-[#6b7280] shrink-0" />
                      <span className={cn("text-sm", canAccess ? "text-[#d1d5db]" : "text-[#6b7280]")}>
                        {lesson.title}
                      </span>
                      {lesson.isFree && !isEnrolled && (
                        <span className="px-2 py-0.5 rounded-full text-xs bg-[#F07000]/20 text-[#2dd4bf] border border-[#F07000]/30">
                          Preview
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[#6b7280]">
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
