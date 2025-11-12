import { getSessionCookie } from "better-auth/cookies";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export function proxy(req: NextRequest) {
  const hasSessionCookie = !!getSessionCookie(req);
  const { pathname } = req.nextUrl;

  // if logged in, redirect to /dashboard
  if (
    hasSessionCookie &&
    (pathname === "/sign-in" || pathname === "/sign-up")
  ) {
    const url = new URL("/dashboard", req.url);
    return NextResponse.redirect(url);
  }

  // if not logged in, redirect to /sign-in
  if (!hasSessionCookie && pathname.startsWith("/dashboard")) {
    const url = new URL("/sign-in", req.url);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/sign-in", "/sign-up", "/dashboard/:path*"],
};
