"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { Search, X } from "lucide-react";
import { COURSE_CATEGORIES, COURSE_LEVELS } from "@/constants/courses";
import { cn } from "@/lib/utils";

interface CourseFiltersProps {
  activeCategory?: string;
  activeLevel?: string;
  search?: string;
  total: number;
}

export function CourseFilters({ activeCategory, activeLevel, search, total }: CourseFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const updateFilter = useCallback((key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) { params.set(key, value); } else { params.delete(key); }
    params.delete("page");
    router.push(`/courses?${params.toString()}`);
  }, [router, searchParams]);

  const hasFilters = activeCategory || activeLevel || search;

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]" />
        <input
          type="text"
          placeholder="Search courses..."
          defaultValue={search ?? ""}
          onChange={(e) => {
            const val = e.target.value;
            if (val.length === 0 || val.length >= 3) updateFilter("search", val || null);
          }}
          className="w-full pl-9 pr-4 h-10 rounded-lg border border-[#e2e8f0] bg-white text-sm text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#D44500] focus:border-transparent"
        />
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => updateFilter("category", null)}
          className={cn(
            "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
            !activeCategory
              ? "bg-[#D44500] text-white"
              : "bg-white border border-[#e2e8f0] text-[#64748b] hover:text-[#0f172a] hover:border-[#cbd5e1]"
          )}
        >
          All Courses
          {!activeCategory && <span className="ml-2 text-xs opacity-70">({total})</span>}
        </button>
        {COURSE_CATEGORIES.map((cat) => (
          <button
            key={cat.value}
            onClick={() => updateFilter("category", activeCategory === cat.value ? null : cat.value)}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
              activeCategory === cat.value
                ? "bg-[#D44500] text-white"
                : "bg-white border border-[#e2e8f0] text-[#64748b] hover:text-[#0f172a] hover:border-[#cbd5e1]"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Level & Active Filters */}
      <div className="flex flex-wrap items-center gap-2">
        {COURSE_LEVELS.map((lev) => (
          <button
            key={lev.value}
            onClick={() => updateFilter("level", activeLevel === lev.value ? null : lev.value)}
            className={cn(
              "px-3 py-1 rounded-full text-xs font-medium border transition-colors",
              activeLevel === lev.value
                ? "bg-[#F07000]/20 text-[#F07000] border-[#F07000]/30"
                : "border-[#e2e8f0] text-[#64748b] hover:text-[#0f172a] hover:border-[#cbd5e1]"
            )}
          >
            {lev.label}
          </button>
        ))}

        {hasFilters && (
          <button
            onClick={() => router.push("/courses")}
            className="flex items-center gap-1 px-3 py-1 rounded-full text-xs text-[#ef4444] border border-[#ef4444]/30 hover:bg-[#ef4444]/10 transition-colors"
          >
            <X className="w-3 h-3" /> Clear filters
          </button>
        )}

        <span className="ml-auto text-sm text-[#64748b]">{total} courses</span>
      </div>
    </div>
  );
}
