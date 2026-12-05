import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const LOCALES = ["en", "id"];

function getLocale(request: NextRequest) {
  const header = request.headers.get("accept-language") ?? "";
  const preferred = header
    .split(",")
    .map((part) => part.trim().split(";")[0].toLowerCase().split("-")[0]);
  return preferred.find((l) => LOCALES.includes(l)) ?? "en";
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = LOCALES.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );
  if (hasLocale) return;

  request.nextUrl.pathname = `/${getLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: [
    "/((?!_next|api|images|robots.txt|sitemap.xml|manifest.webmanifest|icon|apple-icon|.*\\..*).*)",
  ],
};
