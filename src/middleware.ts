import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const path = req.nextUrl.pathname;

    if (!token) return;

    if (path.startsWith("/patient") && token.role !== "PATIENT") {
      return NextResponse.redirect(new URL("/", req.url));
    }
    if (path.startsWith("/provider") && token.role !== "PROVIDER") {
      return NextResponse.redirect(new URL("/", req.url));
    }
    if (path.startsWith("/admin") && token.role !== "ADMIN") {
      return NextResponse.redirect(new URL("/", req.url));
    }
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

export const config = {
  matcher: ["/patient/:path*", "/provider/:path*", "/admin/:path*"],
};
