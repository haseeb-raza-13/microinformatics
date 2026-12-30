"use client";

import Link from "next/link";
import Image from "next/image";
import { useSession, signOut } from "next-auth/react";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  Menu, X, ChevronDown, LayoutDashboard,
  LogOut, Shield
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { mainNav } from "@/constants/navigation";
import { getInitials, cn } from "@/lib/utils";

export function Navbar() {
  const { data: session } = useSession();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close the mobile menu after moving to another page.
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMobileOpen(false);
  }

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white border-b border-[#e2e8f0]",
        scrolled ? "shadow-sm" : ""
      )}
    >
      <nav className="container-wide flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src="/micro-final.png"
            alt="Microinformatics"
            width={180}
            height={48}
            className="h-9 w-auto rounded-lg px-2 py-0.5"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {mainNav.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => item.children && setActiveDropdown(item.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                href={item.href}
                className={cn(
                  "flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                  pathname.startsWith(item.href) && item.href !== "/"
                    ? "text-[#D44500] bg-[#fdf4ef]"
                    : "text-[#64748b] hover:text-[#0f172a] hover:bg-[#f1f5f9]"
                )}
              >
                {item.label}
                {item.children && (
                  <ChevronDown
                    className={cn(
                      "w-3.5 h-3.5 transition-transform",
                      activeDropdown === item.label && "rotate-180"
                    )}
                  />
                )}
              </Link>

              {item.children && activeDropdown === item.label && (
                <div className="absolute top-full left-0 pt-2 w-56">
                  <div className="bg-white border border-[#e2e8f0] rounded-xl shadow-lg overflow-hidden">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className="flex items-center px-4 py-2.5 text-sm text-[#64748b] hover:text-[#0f172a] hover:bg-[#f1f5f9] transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Auth Area */}
        <div className="hidden md:flex items-center gap-2">
          {session ? (
            <div className="relative group">
              <button className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-[#f1f5f9] transition-colors">
                <Avatar className="w-7 h-7">
                  <AvatarImage src={session.user.image ?? ""} />
                  <AvatarFallback className="text-xs bg-[#D44500]/10 text-[#D44500]">
                    {getInitials(session.user.name ?? "U")}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm text-[#334155] max-w-[100px] truncate">
                  {session.user.name?.split(" ")[0]}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-[#94a3b8]" />
              </button>

              <div className="absolute top-full right-0 pt-2 w-48 hidden group-hover:block">
                <div className="bg-white border border-[#e2e8f0] rounded-xl shadow-lg overflow-hidden">
                  <div className="px-4 py-3 border-b border-[#e2e8f0]">
                    <p className="text-sm font-medium text-[#0f172a] truncate">{session.user.name}</p>
                    <p className="text-xs text-[#94a3b8] truncate">{session.user.email}</p>
                  </div>
                  <Link
                    href="/dashboard"
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-[#64748b] hover:text-[#0f172a] hover:bg-[#f1f5f9] transition-colors"
                  >
                    <LayoutDashboard className="w-4 h-4" /> Dashboard
                  </Link>
                  {session.user.role === "ADMIN" && (
                    <Link
                      href="/admin"
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-[#64748b] hover:text-[#0f172a] hover:bg-[#f1f5f9] transition-colors"
                    >
                      <Shield className="w-4 h-4" /> Admin Panel
                    </Link>
                  )}
                  <button
                    onClick={() => signOut({ callbackUrl: "/" })}
                    className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-[#ef4444] hover:bg-[#f1f5f9] transition-colors"
                  >
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/login">Sign In</Link>
              </Button>
              <Button variant="gradient" size="sm" asChild>
                <Link href="/register">Get Started</Link>
              </Button>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-[#64748b] hover:text-[#0f172a] transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-[#e2e8f0] px-4 py-4 space-y-1">
          {mainNav.map((item) => (
            <div key={item.label}>
              <Link
                href={item.href}
                className="flex items-center px-3 py-2.5 rounded-lg text-sm font-medium text-[#334155] hover:text-[#0f172a] hover:bg-[#f1f5f9] transition-colors"
              >
                {item.label}
              </Link>
              {item.children && (
                <div className="ml-4 space-y-1 mt-1">
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      className="flex items-center px-3 py-2 rounded-lg text-sm text-[#94a3b8] hover:text-[#0f172a] hover:bg-[#f1f5f9] transition-colors"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="pt-3 border-t border-[#e2e8f0] flex flex-col gap-2">
            {session ? (
              <>
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm text-[#334155] hover:text-[#0f172a] hover:bg-[#f1f5f9]"
                >
                  <LayoutDashboard className="w-4 h-4" /> Dashboard
                </Link>
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm text-[#ef4444] hover:bg-[#f1f5f9] w-full text-left"
                >
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </>
            ) : (
              <>
                <Button variant="outline" size="sm" asChild className="w-full">
                  <Link href="/login">Sign In</Link>
                </Button>
                <Button variant="gradient" size="sm" asChild className="w-full">
                  <Link href="/register">Get Started</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
