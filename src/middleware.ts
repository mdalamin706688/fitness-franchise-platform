import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  for (const key of UTM_KEYS) {
    const value = request.nextUrl.searchParams.get(key);
    if (value) {
      response.cookies.set(key, value, {
        path: "/",
        maxAge: 60 * 60 * 24 * 30,
        sameSite: "lax",
      });
    }
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all paths except Next internals and static files.
     */
    "/((?!_next/static|_next/image|favicon.svg|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
