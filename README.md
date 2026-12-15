# Starter kit standar vibe coding — HR Cuti

Paket aturan + guardrail otomatis supaya 3 orang + AI menghasilkan kode yang rapi, tanpa dead code, tanpa duplikasi, dan komponennya reusable.

**Intinya:** file `.md` memberi tahu AI aturannya, tapi yang benar-benar menjaga adalah tool otomatis (ESLint, knip, jscpd, Husky, CI). Keduanya harus jalan.

## Isi paket

| File                                                                                                                  | Fungsi                                                             |
| --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| `AGENTS.md`                                                                                                           | Aturan utama untuk AI (Claude Code, Cursor, Codex). Paling penting |
| `CLAUDE.md`                                                                                                           | Cuma meng-import `AGENTS.md`, biar satu sumber                     |
| `ARCHITECTURE.md`                                                                                                     | Struktur folder, pemilik fitur, aturan import, alur data           |
| `CONTEXT.md`                                                                                                          | Glosarium domain dari PRD: istilah UI ↔ nama di kode               |
| `COMPONENTS.md`                                                                                                       | Katalog komponen reusable. Wajib dicek sebelum bikin komponen      |
| `CONTRIBUTING.md`                                                                                                     | Alur branch, commit, PR, review, DB migration, setting GitHub      |
| `docs/adr/`                                                                                                           | Catatan keputusan teknis (stack, cara hitung saldo) + template     |
| `docs/design-tokens.md`                                                                                               | Pemetaan token Figma → CSS variable                                |
| `src/app/globals.css`                                                                                                 | Theme shadcn/Tailwind v4 (token)                                   |
| `eslint.config.mjs`                                                                                                   | Lint + larangan `any`, hardcode warna, import lintas fitur         |
| `knip.json`                                                                                                           | Deteksi file, export, dan dependency yang gak kepake (dead code)   |
| `.jscpd.json`                                                                                                         | Deteksi kode duplikat                                              |
| `.husky/`, `.lintstagedrc.json`, `commitlint.config.mjs`                                                              | Cek otomatis saat commit/push                                      |
| `.github/`                                                                                                            | CI, template PR, CODEOWNERS                                        |
| `.claude/settings.json`                                                                                               | Hook Claude Code: auto format + lint setiap AI edit file           |
| `tsconfig.json`, `.prettierrc.json`, `.editorconfig`, `.nvmrc`, `.env.example`, `vitest.config.ts`, `components.json` | Config dasar                                                       |
| `package.scripts.json`                                                                                                | Script yang perlu digabung ke `package.json`                       |

## Cara pakai (sekali, oleh 1 orang)

```bash
# 1. Bikin project
pnpm create next-app@latest hr-cuti --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-pnpm
cd hr-cuti

# 2. Salin semua file dari paket ini ke root project (timpa yang bentrok),
#    lalu gabungkan package.scripts.json ke package.json dan hapus file itu.

# 3. Dependency
pnpm add @supabase/supabase-js @supabase/ssr @tanstack/react-query react-hook-form @hookform/resolvers zod date-fns
pnpm add -D prettier prettier-plugin-tailwindcss eslint-config-prettier knip jscpd husky lint-staged \
  @commitlint/cli @commitlint/config-conventional vitest @vitest/coverage-v8 vite-tsconfig-paths supabase

# 4. shadcn/ui (pakai components.json dari paket ini)
pnpm dlx shadcn@latest init
pnpm dlx shadcn@latest add button input label textarea select checkbox radio-group form dialog alert-dialog \
  sheet popover calendar card badge table tabs tooltip sonner skeleton avatar dropdown-menu separator

# 5. Hooks dan cek pertama
pnpm prepare
pnpm check

# 6. Push ke GitHub, lalu atur branch protection (lihat CONTRIBUTING.md bagian akhir)
```

Setelah itu ganti `@orang-a/b/c` di `.github/CODEOWNERS` dan "Orang A/B/C" di `ARCHITECTURE.md` dengan nama kalian.

## Urutan kerja yang disarankan

1. **Fondasi (Orang A, sebelum yang lain mulai fitur):** token Figma di `globals.css`, `AppShell`, Supabase client, migration awal (tabel + RLS + `balance_ledger`), `src/domain` (hari kerja, saldo, status) beserta test.
2. **Komponen shared** dari `COMPONENTS.md` dibuat dulu, baru fitur.
3. **Fitur paralel:** B (form, riwayat, kebijakan) dan C (approval, karyawan, rekap). Titik sambung di `ARCHITECTURE.md` disepakati di awal.

Fondasi dulu itu penting: kalau 3 orang langsung bikin fitur, masing-masing AI akan bikin tombol, kartu, dan fungsi hitung hari sendiri-sendiri.

## Tips prompt ke AI

- Mulai dengan konteks: _"Kerjakan K-04 (ringkasan & validasi) di features/leave-request. Pakai BalanceCard dan countWorkingDays yang sudah ada."_
- Minta rencana dulu untuk tugas besar, baru eksekusi.
- Akhiri dengan: _"Jalankan pnpm check dan perbaiki sampai hijau."_
- Kalau AI bikin sesuatu yang sudah ada, jangan cuma hapus. Tambahkan petunjuknya ke `AGENTS.md`/`COMPONENTS.md` biar gak terulang.
