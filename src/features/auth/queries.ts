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
