import type { AppRole } from "@/components/shared/app-shell";
import { getRoleHomePath } from "./role-home";

// SESI CONTOH sampai Supabase Auth tersambung: cookie hanya menyimpan role akun contoh.
// Diganti sesi Supabase (cookie dari `@supabase/ssr`) begitu koneksi dari Udin siap.
export const SESSION_COOKIE = "cutiku_demo_role";

/** Umur cookie kalau "Remember me" dicentang: 30 hari. Tanpa centang, cookie hilang saat browser ditutup. */
export const REMEMBER_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;

export const LOGIN_PATH = "/login";

/** Role dari isi cookie. Nilai lain (dirusak/kedaluwarsa) dianggap belum masuk. */
export function parseSessionRole(value: string | undefined): AppRole | null {
  return value === "admin" || value === "employee" ? value : null;
}

function isAdminPath(pathname: string): boolean {
  return pathname === "/admin" || pathname.startsWith("/admin/");
}

/**
 * Ke mana pengguna harus dialihkan sebelum halaman dibuka, atau `null` kalau boleh lanjut.
 * Belum masuk → login. Sudah masuk tapi buka login atau area role lain → beranda role-nya.
 */
export function getAccessRedirect(pathname: string, role: AppRole | null): string | null {
  const onLogin = pathname === LOGIN_PATH;
  if (!role) return onLogin ? null : LOGIN_PATH;
  if (onLogin || isAdminPath(pathname) !== (role === "admin")) return getRoleHomePath(role);
  return null;
}
