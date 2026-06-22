import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const locales = ["en", "am", "ar"];

function getLocale(request: NextRequest) {
  // Try to get from cookie first if we implemented it
  // Default to English
  return "en";
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Check if there is any supported locale in the pathname
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) return;

  // Redirect if there is no locale
  const locale = getLocale(request);
  request.nextUrl.pathname = `/${locale}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: [
    // Skip all internal paths (_next, public files)
    "/((?!_next|favicon.ico|logo.jpg|.*\\..*).*)"
  ],
};
