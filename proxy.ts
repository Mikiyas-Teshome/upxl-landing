import { auth } from "@/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const isLoggedIn = !!req.auth;

  if (pathname.startsWith("/internal/login")) {
    if (isLoggedIn) {
      return NextResponse.redirect(new URL("/internal", req.url));
    }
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
  matcher: ["/internal/:path*"],
};
