# Katalog komponen

**AI dan manusia: cek daftar ini SEBELUM bikin komponen baru.** Kalau yang ada hampir cocok, tambahkan prop/varian.
Setiap komponen shared baru wajib ditambahkan ke tabel ini di PR yang sama.

## `src/components/ui` (shadcn/ui)

Ditambah lewat `pnpm dlx shadcn@latest add <nama>`. Styling sudah ikut token Figma lewat `globals.css`.
Rencana awal: `button input label textarea select checkbox radio-group form dialog alert-dialog sheet popover calendar
card badge table tabs tooltip sonner skeleton avatar dropdown-menu separator`.

Aturan:

- Varian baru (misal tombol `danger`) ditambah di file ui-nya pakai `cva`, bukan bikin `DangerButton`.
- Tidak ada logika bisnis atau fetch data di sini.

## `src/components/shared` (dipakai >1 fitur, dari PRD)

| Komponen             | Kegunaan                                                                     | Props penting                                                                 | Status |
| -------------------- | ---------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ------ |
| `StatusBadge`        | Badge 7 status pengajuan + tooltip penjelasan                                | `status: RequestStatus`                                                       | belum  |
| `BalanceCard`        | Kartu saldo: tersedia, terpakai, ditahan                                     | `balance: Balance`, `variant: 'annual' \| 'wfh'`                              | belum  |
| `ConfirmDialog`      | Dialog konfirmasi (batal, setujui, tolak) dengan field alasan opsional/wajib | `title`, `description`, `reasonField?: 'optional' \| 'required'`, `onConfirm` | belum  |
| `EmptyState`         | State kosong dengan ikon, teks, aksi                                         | `title`, `description?`, `action?`                                            | belum  |
| `ErrorState`         | Error umum (koneksi, server, sesi habis)                                     | `kind`                                                                        | belum  |
| `DateRangePicker`    | Pilih tanggal mulai–selesai, tandai libur                                    | `value`, `onChange`, `holidays`                                               | belum  |
| `DurationUnitSelect` | Hari penuh / setengah pagi / setengah siang                                  | `value`, `onChange`                                                           | belum  |
| `AttachmentUpload`   | Upload JPG/PNG/PDF maks 5 MB                                                 | `value`, `onChange`, `required`                                               | belum  |
| `CalendarMonth`      | Kalender bulanan dengan event per hari (tim & perusahaan)                    | `events`, `filters`                                                           | belum  |
| `PageHeader`         | Judul halaman + aksi                                                         | `title`, `actions?`                                                           | belum  |
| `FilterBar`          | Filter jenis/status/tim/periode                                              | `filters`, `onChange`                                                         | belum  |
| `AppShell`           | Layout + navigasi per role + badge antrian                                   | `role`                                                                        | belum  |

Toast pakai `sonner` lewat helper `toast` dari `@/lib/toast` biar copy konsisten.

Ubah kolom **Status** jadi `ada` begitu komponennya di-merge.
