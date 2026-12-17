import { NextResponse, type NextRequest } from "next/server";
import { DEMO_SESSION_COOKIE } from "@/lib/demo-session";

/**
 * Pengunjung yang membuka "/" tanpa pernah masuk diarahkan ke halaman masuk dulu (B-01).
 * Halaman lain sengaja tidak dijaga selama database belum ada, jadi masih bisa dibuka lewat URL.
 * Diganti pengecekan sesi Supabase begitu Auth tersambung.
 */
export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname !== "/" || request.cookies.has(DEMO_SESSION_COOKIE)) {
    return NextResponse.next();
  }
  return NextResponse.redirect(new URL("/login", request.url));
}

export const config = { matcher: "/" };
