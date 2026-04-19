import { NextRequest, NextResponse } from "next/server";

const COOKIE = "noodles_admin_token";

export function middleware(req: NextRequest) {
  const token = req.cookies.get(COOKIE)?.value;
  const { pathname } = req.nextUrl;

  const isLogin = pathname === "/login";

  if (!token && !isLogin) {
    return NextResponse.redirect(new URL("/login", req.url));
  }
  if (token && isLogin) {
    return NextResponse.redirect(new URL("/", req.url));
  }
  return NextResponse.next();
}

export const config = {
  // Run on all routes except Next.js internals, api routes, and static files.
  matcher: ["/((?!api|_next|favicon|.*\\.png$|.*\\.svg$|.*\\.jpg$).*)"],
};
