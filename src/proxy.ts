import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function proxy(req) {
    const { token } = req.nextauth;
    const { pathname } = req.nextUrl;

    // Admin-only routes
    if (pathname.startsWith("/admin")) {
      if (token?.role !== "ADMIN") {
        return NextResponse.redirect(
          new URL("/dashboard?error=unauthorized", req.url)
        );
      }
    }

    return NextResponse.next();
  },
  {
    // Without this the visitor goes through another address that turns the return link into a full URL, which the sign-in page refuses.
    pages: { signIn: "/login" },
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl;

        // Public routes — always allowed
        if (
          pathname === "/" ||
          pathname.startsWith("/about") ||
          pathname.startsWith("/team") ||
          pathname.startsWith("/startup") ||
          pathname.startsWith("/services") ||
          pathname.startsWith("/contact") ||
          pathname.startsWith("/partners") ||
          pathname.startsWith("/blog") ||
          pathname.startsWith("/categories") ||
          pathname.startsWith("/login") ||
          pathname.startsWith("/register") ||
          pathname.startsWith("/forgot-password") ||
          pathname.startsWith("/verify-email") ||
          pathname.startsWith("/api/auth") ||
          pathname.startsWith("/api/courses") ||
          pathname.startsWith("/api/blog") ||
          pathname.startsWith("/api/services") ||
          pathname.startsWith("/api/team") ||
          pathname.startsWith("/api/contact") ||
          pathname.startsWith("/_next") ||
          pathname.startsWith("/favicon") ||
          pathname.startsWith("/public")
        ) {
          return true;
        }

        // Protected routes: must be authenticated
        if (
          pathname.startsWith("/dashboard") ||
          pathname.startsWith("/admin") ||
          pathname.includes("/learn")
        ) {
          return !!token;
        }

        return true;
      },
    },
  }
);

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
