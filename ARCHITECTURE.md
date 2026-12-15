# Arsitektur

## Struktur folder

```
src/
├── app/                      # ROUTING SAJA. Tipis: ambil data, render komponen fitur
│   ├── (auth)/login/
│   ├── (karyawan)/           # beranda, pengajuan/baru, riwayat, riwayat/[id], kalender
│   ├── (admin)/admin/        # dashboard, antrian, kalender, kebijakan, hari-libur, karyawan, rekap
│   ├── notifikasi/
│   └── globals.css           # design tokens (satu-satunya tempat warna/font/radius)
├── components/
│   ├── ui/                   # shadcn/ui hasil generate. Boleh disesuaikan styling-nya, jangan isi logika bisnis
│   └── shared/               # komponen dipakai >1 fitur: StatusBadge, BalanceCard, EmptyState, dst
├── features/                 # satu folder per fitur
│   └── <fitur>/
│       ├── components/       # komponen khusus fitur ini
│       ├── actions.ts        # Server Actions (tulis data)
│       ├── queries.ts        # baca data (dipanggil dari Server Component)
│       ├── schema.ts         # schema Zod + pesan validasi (dipakai form dan action)
│       ├── hooks.ts          # hook client (opsional)
│       └── index.ts          # PUBLIC API fitur. Fitur lain hanya boleh import dari sini
├── domain/                   # aturan bisnis murni: hari kerja, saldo, transisi status. Tanpa React/Supabase. Wajib test
├── lib/
│   ├── supabase/             # client.ts (browser), server.ts (server), proxy.ts (refresh sesi)
│   ├── utils.ts              # cn() dan util umum
│   └── format.ts             # format tanggal & "0,5 hari" (locale id-ID)
└── types/
    └── database.ts           # HASIL GENERATE Supabase. Jangan edit manual
supabase/
├── migrations/               # perubahan skema, termasuk RLS policy
└── seed.sql                  # data contoh: libur nasional, jenis cuti template, user demo
```

## Daftar fitur dan pemilik

Pembagian mengikuti PRD: task Abi → Anton, task Iko → Udin, task Imam → Dono, dan task Mirna (K-03 s/d K-08) dibagi ke ketiganya. Detail per orang ada di `docs/ONBOARDING.md`.

| Folder `features/`                                | Kode PRD                  | Pemilik             |
| ------------------------------------------------- | ------------------------- | ------------------- |
| `auth`                                            | B-01, B-02                | Dono                |
| `notification`                                    | B-03, B-04                | Dono                |
| `balance` (saldo)                                 | K-01, K-02                | Dono                |
| `team-calendar`                                   | K-09                      | Dono                |
| `leave-request`: form pengajuan                   | K-03                      | Anton               |
| `leave-request`: ringkasan & validasi             | K-04                      | Udin                |
| `leave-request`: peringatan kapasitas tim         | K-05                      | Anton               |
| `leave-request`: riwayat & detail                 | K-06, K-07                | Dono                |
| `leave-request`: batalkan pengajuan               | K-08                      | Anton               |
| `approval` (dashboard, antrian, kartu, keputusan) | A-01 s/d A-05             | Anton               |
| `company-calendar`                                | A-06                      | Anton               |
| `policy` (jenis cuti, hari libur, preview)        | A-07 s/d A-09             | Udin                |
| `employee` (data, jatah WFH, koreksi saldo, log)  | A-10 s/d A-13             | Udin                |
| `report` (rekap, CSV)                             | A-14                      | Udin                |
| `components/shared`                               | B-05 (responsif & bahasa) | Dono                |
| `domain`, `lib`, `supabase/migrations`            | —                         | Udin (review wajib) |

`features/leave-request` dipakai bertiga: masing-masing bikin file komponen sendiri di `components/`, jangan edit file komponen orang lain. `schema.ts` milik Anton, Udin wajib ikut review kalau berubah.

Pemilik di tabel ini harus sama dengan `.github/CODEOWNERS`.

## Aturan import (dicek ESLint)

```
app  →  features  →  components/shared, components/ui, domain, lib, types
                     domain  →  (tidak import apa-apa selain types)
```

- `app/` boleh import fitur, tapi **hanya** dari `@/features/<fitur>` (index), bukan file dalamnya.
- Fitur **tidak boleh** import file dalam fitur lain. Butuh sesuatu dari fitur lain? Ambil dari `index.ts`-nya. Kalau dipakai banyak fitur, pindahkan ke `shared`/`domain`/`lib`.
- `domain/` tidak boleh import React, Next, atau Supabase.
- `components/ui` dan `components/shared` tidak boleh import dari `features/`.

## Alur data

| Kebutuhan                             | Cara                                                                                            |
| ------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Baca data halaman                     | Server Component → `features/x/queries.ts` → Supabase server client                             |
| Tulis data (ajukan, setujui, koreksi) | Form (RHF + Zod) → Server Action `features/x/actions.ts` → validasi Zod lagi → Supabase         |
| Data interaktif di client             | TanStack Query (notifikasi, filter live, polling)                                               |
| Saldo                                 | View/fungsi Postgres (ADR 0002). Beranda karyawan dan kartu approval baca dari sumber yang sama |
| Otorisasi                             | RLS di Postgres + cek role di Server Action. UI cuma menyembunyikan, bukan pengaman             |

## Titik sambung antar orang (dari PRD)

- Anton ↔ Udin: form (Anton) menampilkan panel ringkasan & validasi (Udin). Isian form disepakati di `leave-request/schema.ts`, yang juga jadi kontrak data kartu approval (lampiran, peringatan kapasitas tim).
- Anton ↔ Dono: form dan kartu approval pakai komponen bersama Dono (date picker, upload lampiran, badge status, kartu saldo). Setiap keputusan admin dan pembatalan memicu notifikasi: panggil `createNotification` dari `features/notification`.
- Udin ↔ Dono: angka saldo di ringkasan form = beranda saldo. Keduanya pakai `features/balance` (jangan hitung ulang di form).
- Kebijakan ↔ form: aturan jenis cuti (jatah, lampiran, kuota WFH) dibaca form lewat `features/policy`.

Kontrak di titik sambung ini diubah lewat PR yang di-review **dua pemilik** yang terlibat.
