import type { AppRole } from "@/components/shared/app-shell";

// DATA CONTOH sampai Supabase Auth tersambung (koneksi dari Udin). Bukan akun asli: hanya untuk mencoba
// alur masuk, keluar, dan redirect per role (sesi contoh di `session.ts`). Diganti `supabase.auth.signInWithPassword`.
const DEMO_PASSWORD = "cutiku-demo";

const SAMPLE_ACCOUNTS: Record<string, AppRole> = {
  "rina@company.com": "employee",
  "anggraini@company.com": "admin",
};

/** Role akun contoh kalau email dan password cocok, selain itu `null`. */
export function findSampleAccountRole(email: string, password: string): AppRole | null {
  if (password !== DEMO_PASSWORD) return null;
  return SAMPLE_ACCOUNTS[email.toLowerCase()] ?? null;
}
