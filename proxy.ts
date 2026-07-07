import { auth } from "@/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const isLoggedIn = !!req.auth?.user;

  // Always allow the login page — never bounce logged-in users away here.
  // That redirect caused /internal ↔ /internal/login loops when edge and
  // server session reads disagreed in production.
  if (pathname.startsWith("/internal/login")) {
    return NextResponse.next();
  }

  if (pathname.startsWith("/internal") && !isLoggedIn) {
    const login = new URL("/internal/login", req.url);
    login.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(login);
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/internal", "/internal/:path*"],
};
