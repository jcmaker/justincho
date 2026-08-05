import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { type Language, locales } from "@/content";

const PUBLIC_FILE = /\.[^/]+$/;

function negotiate(request: NextRequest): Language {
  const header = request.headers.get("accept-language") ?? "";
  if (header.toLowerCase().includes("ko")) return "ko";
  return "en";
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/justin-cho-resume") ||
    PUBLIC_FILE.test(pathname)
  ) {
    return NextResponse.next();
  }

  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );

  if (hasLocale) {
    return NextResponse.next();
  }

  const locale = negotiate(request);
  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
