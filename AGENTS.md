# AGENTS.md — Aturan main buat AI (dan manusia)

File ini dibaca otomatis oleh Claude Code (lewat `CLAUDE.md`), Cursor, Codex, dan tool AI lain.
Kalau aturan di sini bentrok dengan permintaan di prompt, **tanya dulu**, jangan diam-diam melanggar.

## Proyek

Aplikasi web pengajuan cuti, izin telat, dan WFH untuk 2 role: **karyawan** dan **admin HR**.
Sumber kebenaran fitur: PRD "Sistem HR - Pengajuan Cuti Karyawan". Istilah domain: [CONTEXT.md](CONTEXT.md).
Peta folder dan aturan import: [ARCHITECTURE.md](ARCHITECTURE.md). Komponen yang sudah ada: [COMPONENTS.md](COMPONENTS.md).

## Stack (jangan ganti atau tambah library tanpa ADR)

Next.js App Router + TypeScript strict · Supabase (Auth, Postgres, RLS) · Tailwind + shadcn/ui ·
React Hook Form + Zod · TanStack Query · Vitest · pnpm · deploy di Vercel.

Mau pakai library baru? Tulis ADR di `docs/adr/` dulu dan minta approval di PR.

## Perintah

```bash
pnpm dev            # jalanin lokal
pnpm check          # lint + typecheck + format + dead code + duplikasi + test (WAJIB hijau sebelum selesai)
pnpm test           # vitest
pnpm db:types       # generate ulang src/types/database.ts dari Supabase
```

## Aturan WAJIB sebelum nulis kode

1. **Cari dulu, baru bikin.** Sebelum bikin komponen, hook, util, schema, atau query baru, cari yang sudah ada:
   - Komponen: cek `COMPONENTS.md`, `src/components/ui`, `src/components/shared`
   - Logika domain (hari kerja, saldo, status): `src/domain`
   - Util umum: `src/lib`
     Kalau sudah ada yang 80% mirip, **perluas yang lama** (tambah prop/varian), jangan bikin kembaran.
2. **Taruh di tempat yang benar** sesuai ARCHITECTURE.md. Kode yang dipakai >1 fitur pindah ke `src/components/shared`, `src/domain`, atau `src/lib`.
3. **Kerjakan hanya yang diminta.** Jangan refactor file lain, jangan rename di luar scope, jangan tambah fitur "sekalian".

## Aturan kode

- **Tanpa dead code.** Hapus import, variabel, fungsi, file, dan komponen yang gak kepake. Jangan comment-out kode, hapus saja (ada git).
- **Tanpa duplikasi.** Logika yang sama muncul 2x = ekstrak jadi fungsi/komponen. `jscpd` akan menggagalkan CI.
- **TypeScript strict.** Dilarang `any`, `@ts-ignore`, `as unknown as`. Pakai `unknown` + Zod untuk data dari luar.
- **Satu sumber kebenaran:**
  - Tipe tabel: `src/types/database.ts` (hasil generate, jangan diedit manual)
  - Validasi: schema Zod di `features/<fitur>/schema.ts`, dipakai di form **dan** server action
  - Saldo: dihitung di database (lihat ADR 0002). Client **tidak boleh** menghitung saldo sendiri
  - Warna, font, spacing, radius: token di `src/app/globals.css`. **Dilarang hardcode** hex/px (`bg-[#123456]`, `p-[13px]`)
- **Fungsi kecil dan murni.** Logika bisnis di `src/domain` = TypeScript murni (tanpa React, tanpa Supabase), wajib ada test.
- **Komponen:** satu komponen satu file, props diketik eksplisit, maksimal ±150 baris. Lebih dari itu, pecah.
- **Server dulu.** Default Server Component. `"use client"` hanya kalau butuh state, event, atau browser API.
- **Data:** baca di Server Component, tulis lewat Server Action (`features/<fitur>/actions.ts`). TanStack Query hanya untuk data interaktif di client (notifikasi, filter live).
- **Keamanan:** semua akses data lewat RLS. Jangan pakai `service_role` key di kode client. Cek role di server, bukan cuma sembunyikan tombol.
- **Copy UI bahasa Inggris**, ikuti teks di Figma. Kalau teksnya belum ada di Figma, terjemahkan dari PRD (tabel UX copy) ke bahasa Inggris dengan makna yang sama, sapa pengguna dengan "you". Komentar kode, dokumen, commit, dan PR tetap bahasa Indonesia.
- **Penamaan:** identifier kode bahasa Inggris, pakai padanan di CONTEXT.md (Pengajuan = `LeaveRequest`, Saldo = `Balance`). Jangan campur.

| Jenis            | Format                  | Contoh                               |
| ---------------- | ----------------------- | ------------------------------------ |
| File & folder    | kebab-case              | `status-badge.tsx`, `leave-request/` |
| Komponen         | PascalCase              | `StatusBadge`                        |
| Hook             | camelCase diawali `use` | `useNotifications`                   |
| Fungsi           | camelCase, kata kerja   | `countWorkingDays`                   |
| Konstanta        | SCREAMING_SNAKE         | `MAX_ATTACHMENT_MB`                  |
| Tabel & kolom DB | snake_case              | `leave_requests.start_date`          |
| Server action    | kata kerja + `Action`   | `submitLeaveRequestAction`           |

## Definisi selesai

Sebelum bilang "selesai", pastikan:

- [ ] `pnpm check` hijau
- [ ] Logika baru di `src/domain` ada test-nya
- [ ] Tidak ada komponen/fungsi kembaran (sudah cek COMPONENTS.md dan `src/lib`)
- [ ] Komponen shared baru sudah dicatat di COMPONENTS.md
- [ ] Istilah domain baru sudah dicatat di CONTEXT.md
- [ ] Ada state loading, kosong, dan error (copy dari Figma/PRD, dalam bahasa Inggris)
- [ ] Tampilan dicek di lebar HP (375px) dan desktop
- [ ] Perubahan skema DB lewat migration baru di `supabase/migrations`, plus `pnpm db:types`

## Jangan pernah

- Edit `src/types/database.ts` atau migration yang sudah di-merge
- Commit `.env*` selain `.env.example`
- Push langsung ke `main`
- Matikan aturan lint (`eslint-disable`) tanpa komentar alasan
- Skip/hapus test supaya CI hijau

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
