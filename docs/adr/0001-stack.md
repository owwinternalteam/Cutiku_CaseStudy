# 0001. Stack aplikasi

- Status: diterima
- Tanggal: 2026-12-14

## Konteks

3 orang mengerjakan dengan AI coding tools. Butuh stack yang AI-nya paham betul, satu bahasa dari UI sampai server, dan auth + role + database tanpa bikin backend sendiri.

## Keputusan

- **Next.js App Router + TypeScript strict**: UI dan server (Server Actions) di satu repo.
- **Supabase**: Auth email/password, Postgres, Row Level Security untuk memisahkan karyawan dan admin, Storage untuk lampiran.
- **Tailwind + shadcn/ui**: komponen yang kodenya milik kita, di-theme dari token Figma.
- **React Hook Form + Zod**: schema yang sama untuk form dan Server Action.
- **TanStack Query**: hanya untuk data client yang interaktif.
- **Vitest** untuk test, **pnpm** satu-satunya package manager, deploy **Vercel** (preview per PR).

## Alternatif yang ditolak

- Backend terpisah (Laravel/Nest): dua repo, dua bahasa, lebih banyak titik tabrakan untuk tim kecil.
- Firebase: aturan saldo butuh query relasional dan transaksi, Postgres lebih cocok.

## Konsekuensi

Library baru di luar daftar ini butuh ADR. Pengamanan data utama ada di RLS, jadi setiap tabel wajib punya policy.
