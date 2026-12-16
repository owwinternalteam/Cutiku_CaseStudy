import type { AppRole } from "@/components/shared/app-shell";

/** Halaman pertama setelah masuk (B-02): admin ke dashboard admin, karyawan ke beranda. */
export function getRoleHomePath(role: AppRole): string {
  return role === "admin" ? "/admin" : "/";
}
