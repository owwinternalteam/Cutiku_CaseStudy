import { cookies } from "next/headers";
import type { AppRole } from "@/components/shared/app-shell";
import { parseSessionRole, SESSION_COOKIE } from "./session";

/**
 * Role pengguna yang sedang login, dibaca dari cookie sesi di server. `null` kalau belum masuk.
 * Dipakai server action untuk cek role, karena menyembunyikan tombol saja tidak cukup.
 */
export async function getSessionRole(): Promise<AppRole | null> {
  return parseSessionRole((await cookies()).get(SESSION_COOKIE)?.value);
}

/** Akun yang sedang login, untuk halaman My profile (Figma 08p). */
export type AccountProfile = {
  name: string;
  email: string;
  avatarSrc: string;
  employeeId: string;
  team: string;
  joinDate: Date;
  /** "HR admin" atau "Employee" */
  roleLabel: string;
  /** Teks di bawah judul halaman */
  summary: string;
};

/**
 * Profil admin yang login (Figma 08p).
 * Sementara DATA CONTOH sampai Supabase Auth tersambung. Email mengikuti akun contoh di sample-accounts.ts
 * supaya sama dengan yang dipakai untuk masuk.
 */
export async function getAdminProfile(): Promise<AccountProfile> {
  return {
    name: "Anggraini Putri",
    email: "anggraini@company.com",
    avatarSrc: "/sample/avatars/anggraini-putri.png",
    employeeId: "ADM-001",
    team: "HR",
    joinDate: new Date(2022, 0, 3),
    roleLabel: "HR admin",
    summary: "Your HR admin account.",
  };
}
