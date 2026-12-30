"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SectionLink { href: string; label: string; icon: LucideIcon; exact?: boolean }

/** Replaces the sidebar on small screens: one row of links that scrolls sideways. */
export function MobileSectionNav({ links, label, className }: { links: SectionLink[]; label: string; className?: string }) {
  const pathname = usePathname();
  return (
    <nav aria-label={label} className={cn("md:hidden sticky z-30 flex gap-1 overflow-x-auto bg-white border-b border-[#e2e8f0] px-3 py-2", className)}>
      {links.map(({ href, label, icon: Icon, exact }) => {
        const active = exact ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex shrink-0 items-center gap-2 px-3 min-h-11 rounded-lg text-sm font-medium",
              active ? "bg-[#D44500]/10 text-[#D44500]" : "text-[#64748b]"
            )}
          >
            <Icon className="w-4 h-4" /> {label}
          </Link>
        );
      })}
    </nav>
  );
}
