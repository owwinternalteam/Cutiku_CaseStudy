import { NextResponse, type NextRequest } from "next/server";
import { getAccessRedirect, parseSessionRole, SESSION_COOKIE } from "@/features/auth";

/** Penjaga halaman (B-02): belum masuk ke login, role yang salah ke beranda role-nya. */
export function proxy(request: NextRequest) {
  const role = parseSessionRole(request.cookies.get(SESSION_COOKIE)?.value);
  const target = getAccessRedirect(request.nextUrl.pathname, role);
  return target ? NextResponse.redirect(new URL(target, request.url)) : NextResponse.next();
}

export const config = {
  // Lewati aset Next dan file statis (logo, avatar contoh) supaya halaman login tetap tampil
  matcher: ["/((?!_next/static|_next/image|.*\\..*).*)"],
};
