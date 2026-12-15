# Cara kerja tim (3 orang + AI)

## Setup pertama kali

```bash
corepack enable                # pakai pnpm sesuai versi di package.json
nvm use                        # Node sesuai .nvmrc
pnpm install                   # sekalian pasang Husky hooks
cp .env.example .env.local     # isi key Supabase (minta ke pemilik project)
pnpm dev
```

## Alur kerja

1. **Ambil tugas** dari board (GitHub Issues/Projects). Satu issue = satu hal kecil yang bisa di-review < 30 menit.
2. **Bikin branch** dari `main` yang terbaru:
   `feat/K-03-form-pengajuan`, `fix/saldo-izin-telat`, `chore/setup-ci`
   Sertakan kode PRD kalau ada.
3. **Kerjakan bareng AI.** Mulai prompt dengan konteks: kode PRD, layar, dan file yang relevan. AI wajib ikut `AGENTS.md`.
4. **Review sendiri hasil AI** sebelum commit. Kamu yang bertanggung jawab, bukan AI. Baca diff-nya.
5. **Commit** pakai Conventional Commits (dicek otomatis):
   ```
   feat(leave-request): tambah validasi saldo kurang
   fix(balance): izin telat potong 0,5 hari
   refactor(shared): gabung EmptyState dan EmptyList
   chore, docs, test, style, perf, ci
   ```
6. **Rebase ke `main`** sebelum buka PR: `git fetch && git rebase origin/main`.
7. **Buka PR** (isi template), minta review dari pemilik modul (otomatis lewat CODEOWNERS).
8. **Merge** pakai _Squash and merge_ setelah 1 approval + CI hijau. Hapus branch.

## Aturan PR

- Kecil. Target < 400 baris diff (di luar file generate). Lebih besar = pecah.
- Satu PR satu tujuan. Jangan campur fitur + refactor + format ulang.
- Ada screenshot/video untuk perubahan UI (HP dan desktop). Vercel bikin preview link otomatis.
- Perubahan di `components/shared`, `domain`, `lib`, migration DB, atau kontrak antar fitur wajib di-review pemiliknya (Udin untuk `domain`, `lib`, migration; Dono untuk `components/shared`) + pemilik fitur yang terdampak.

## Review: yang dicek reviewer

- Ada kode kembaran dengan yang sudah ada? (cek `COMPONENTS.md`, `src/lib`, `src/domain`)
- Ada dead code, console.log, kode di-comment?
- Nama sesuai `CONTEXT.md`?
- Logika bisnis di `domain/` dan ada test?
- Copy sesuai PRD? State loading/kosong/error ada?
- Akses data aman (RLS, cek role di server)?

Komentar pakai prefix biar jelas: `wajib:` (blokir merge), `saran:` (opsional), `tanya:`.

## Database

- Perubahan skema **hanya** lewat migration: `pnpm supabase migration new nama_perubahan`.
- Satu orang satu migration per PR. Kalau dua PR sama-sama ada migration, yang belakangan rebase dan cek urutan timestamp.
- Setiap tabel baru wajib ada RLS policy di migration yang sama.
- Setelah migration: `pnpm db:types`, commit hasilnya.

## Menghindari tabrakan

- Kerjakan di folder fitur milikmu. Butuh ubah file milik orang lain? Bilang dulu di chat/issue.
- Komponen shared baru: buka issue dulu ("butuh DatePicker range"), biar gak dua orang bikin bersamaan.
- Sinkron harian 10 menit: kemarin apa, hari ini apa, ada yang nyentuh shared/DB?

## Setting GitHub (sekali saja, oleh admin repo)

Settings → Branches → Add rule untuk `main`:

- Require a pull request before merging, 1 approval
- Require review from Code Owners
- Require status checks to pass: `ci`
- Require branches to be up to date before merging
- Block force pushes

Settings → General → Pull Requests: aktifkan _Allow squash merging_ saja, dan _Automatically delete head branches_.
