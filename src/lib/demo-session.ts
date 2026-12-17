/**
 * Penanda "sudah masuk" SEMENTARA sampai Supabase Auth tersambung (B-01). Bukan sesi asli dan
 * bukan pengaman: hanya dipakai `proxy.ts` supaya kunjungan pertama ke "/" diarahkan ke halaman
 * masuk. Halaman lain (misalnya /admin) tetap bisa dibuka lewat URL selama database belum ada.
 */
export const DEMO_SESSION_COOKIE = "cutiku_demo_session";

/** "Remember me" dicentang: tetap masuk 30 hari. Tanpa centang: hilang saat browser ditutup */
export const DEMO_SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;
