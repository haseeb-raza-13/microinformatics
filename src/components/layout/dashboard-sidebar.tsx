"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, BookOpen, Award, User, ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";
import { MobileSectionNav } from "@/components/layout/mobile-section-nav";

const links = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/dashboard/courses", label: "My Courses", icon: BookOpen },
  { href: "/dashboard/certificates", label: "Certificates", icon: Award },
  { href: "/dashboard/profile", label: "Profile", icon: User },
];

export function DashboardSidebar() {
  const pathname = usePathname();
  return (
    <>
    <MobileSectionNav label="Student portal" className="top-18" links={links} />
    <aside className="fixed left-0 top-18 h-[calc(100vh-4.5rem)] w-64 bg-white border-r border-[#e2e8f0] hidden md:flex flex-col">
      <div className="p-4 border-b border-[#e2e8f0]">
        <p className="text-xs font-semibold text-[#94a3b8] uppercase tracking-wider">Student Portal</p>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {links.map(({ href, label, icon: Icon, exact }) => {
          const active = exact ? pathname === href : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors group",
                active
                  ? "bg-[#D44500]/10 text-[#D44500] border border-[#D44500]/20"
                  : "text-[#64748b] hover:text-[#0f172a] hover:bg-[#f1f5f9]"
              )}
            >
              <span className="flex items-center gap-2.5">
                <Icon className={cn("w-4 h-4", active ? "text-[#D44500]" : "")} />
                {label}
              </span>
              {active && <ChevronRight className="w-3.5 h-3.5 opacity-60" />}
            </Link>
          );
        })}
      </nav>
    </aside>
    </>
  );
}
