"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, BookOpen, FileText, Briefcase, Users2,
  MessageSquare, GraduationCap, Users, ChevronRight, Home, Award
} from "lucide-react";
import { cn } from "@/lib/utils";
import { MobileSectionNav } from "@/components/layout/mobile-section-nav";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/courses", label: "Courses", icon: BookOpen },
  { href: "/admin/blog", label: "Blog", icon: FileText },
  { href: "/admin/services", label: "Services", icon: Briefcase },
  { href: "/admin/team", label: "Team", icon: Users2 },
  { href: "/admin/inquiries", label: "Inquiries", icon: MessageSquare },
  { href: "/admin/certificates", label: "Certificates", icon: Award },
  { href: "/admin/enrollments", label: "Enrollments", icon: GraduationCap },
  { href: "/admin/users", label: "Users", icon: Users },
];

export function AdminSidebar() {
  const pathname = usePathname();
  return (
    <>
    <MobileSectionNav label="Admin" className="top-0" links={[...links, { href: "/", label: "Back to Site", icon: Home, exact: true }]} />
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-[#e2e8f0] hidden md:flex flex-col">
      {/* Logo */}
      <div className="p-5 border-b border-[#e2e8f0]">
        <Link href="/admin" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#D44500] to-[#F07000] flex items-center justify-center">
            <span className="text-white text-sm font-bold">M</span>
          </div>
          <div>
            <p className="text-[#0f172a] font-bold text-sm leading-tight">Microinformatics</p>
            <p className="text-[#94a3b8] text-xs">Admin Panel</p>
          </div>
        </Link>
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {links.map(({ href, label, icon: Icon, exact }) => {
          const active = exact ? pathname === href : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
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

      <div className="p-3 border-t border-[#e2e8f0]">
        <Link
          href="/"
          className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-[#64748b] hover:text-[#0f172a] hover:bg-[#f1f5f9] transition-colors"
        >
          <Home className="w-4 h-4" /> Back to Site
        </Link>
      </div>
    </aside>
    </>
  );
}
