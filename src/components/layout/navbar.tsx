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
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white border-b border-line",
        scrolled ? "shadow-sm" : ""
      )}
    >
      <nav className="container-wide flex items-center justify-between h-18">
        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src="/micro-final.png"
            alt="Microinformatics"
            width={461}
            height={158}
            className="h-12 w-auto"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {mainNav.map((item) => (
            <div key={item.label} className="relative group">
              <Link
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={cn(
                  "flex items-center gap-1 px-3.5 h-11 rounded-full text-[15px] font-bold transition-colors",
                  pathname.startsWith(item.href)
                    ? "text-primary bg-sand"
                    : "text-body hover:text-ink hover:bg-sand"
                )}
              >
                {item.label}
                {item.children && (
                  <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
                )}
              </Link>

              {item.children && (
                <div className="absolute top-full left-0 pt-2 w-52 invisible opacity-0 transition-opacity group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="bg-white border border-line rounded-3xl shadow-lg p-2">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="flex items-center px-4 h-11 rounded-2xl text-[15px] font-semibold text-body hover:text-ink hover:bg-sand transition-colors"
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
        <div className="hidden lg:flex items-center gap-2">
          {session ? (
            <div className="relative group">
              <button className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-sand transition-colors">
                <Avatar className="w-7 h-7">
                  <AvatarImage src={session.user.image ?? ""} />
                  <AvatarFallback className="text-xs bg-primary/10 text-primary">
                    {getInitials(session.user.name ?? "U")}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm text-body max-w-[100px] truncate">
                  {session.user.name?.split(" ")[0]}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-muted" />
              </button>

              <div className="absolute top-full right-0 pt-2 w-48 hidden group-hover:block group-focus-within:block">
                <div className="bg-white border border-line rounded-3xl shadow-lg overflow-hidden">
                  <div className="px-4 py-3 border-b border-line">
                    <p className="text-sm font-medium text-ink truncate">{session.user.name}</p>
                    <p className="text-xs text-muted truncate">{session.user.email}</p>
                  </div>
                  <Link
                    href="/dashboard"
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-muted hover:text-ink hover:bg-sand transition-colors"
                  >
                    <LayoutDashboard className="w-4 h-4" /> Dashboard
                  </Link>
                  {session.user.role === "ADMIN" && (
                    <Link
                      href="/admin"
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-muted hover:text-ink hover:bg-sand transition-colors"
                    >
                      <Shield className="w-4 h-4" /> Admin panel
                    </Link>
                  )}
                  <button
                    onClick={() => signOut({ callbackUrl: "/" })}
                    className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-error hover:bg-sand transition-colors"
                  >
                    <LogOut className="w-4 h-4" /> Sign out
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/login">Sign in</Link>
              </Button>
              <Button variant="gradient" size="sm" asChild>
                <Link href="/register">Join free</Link>
              </Button>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="lg:hidden p-2.5 text-muted hover:text-ink transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden max-h-[calc(100dvh-4.5rem)] overflow-y-auto bg-white border-t border-line px-4 py-4 space-y-1">
          {mainNav.map((item) => (
            <div key={item.label}>
              <Link
                href={item.href}
                className="flex items-center px-3 py-2.5 rounded-2xl text-base font-medium text-body hover:text-ink hover:bg-sand transition-colors"
              >
                {item.label}
              </Link>
              {item.children && (
                <div className="ml-4 space-y-1 mt-1">
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      className="flex items-center px-3 py-2 rounded-2xl text-base text-muted hover:text-ink hover:bg-sand transition-colors"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="pt-3 border-t border-line flex flex-col gap-2">
            {session ? (
              <>
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 px-3 py-2.5 rounded-2xl text-base text-body hover:text-ink hover:bg-sand"
                >
                  <LayoutDashboard className="w-4 h-4" /> Dashboard
                </Link>
                {session.user.role === "ADMIN" && (
                  <Link
                    href="/admin"
                    className="flex items-center gap-2 px-3 py-2.5 rounded-2xl text-base text-body hover:text-ink hover:bg-sand"
                  >
                    <Shield className="w-4 h-4" /> Admin panel
                  </Link>
                )}
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-2xl text-base text-error hover:bg-sand w-full text-left"
                >
                  <LogOut className="w-4 h-4" /> Sign out
                </button>
              </>
            ) : (
              <>
                <Button variant="outline" size="sm" asChild className="w-full">
                  <Link href="/login">Sign in</Link>
                </Button>
                <Button variant="gradient" size="sm" asChild className="w-full">
                  <Link href="/register">Join free</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
