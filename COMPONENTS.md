# Katalog komponen

**AI dan manusia: cek daftar ini SEBELUM bikin komponen baru.** Kalau yang ada hampir cocok, tambahkan prop/varian.
Setiap komponen shared baru wajib ditambahkan ke tabel ini di PR yang sama.

## `src/components/ui` (shadcn/ui)

Ditambah lewat `pnpm dlx shadcn@latest add <nama>`. Styling sudah ikut token Figma lewat `globals.css`.
Rencana awal: `button input label textarea select checkbox radio-group form dialog alert-dialog sheet popover calendar
card badge table tabs tooltip sonner skeleton avatar dropdown-menu separator`.

Sudah ada: `alert-dialog` (Root, Trigger, Content, Title, Description, Cancel), `dropdown-menu` (Root, Trigger, Content, Item; tambah bagian lain dari shadcn kalau perlu).

Aturan:

- Varian baru (misal tombol `danger`) ditambah di file ui-nya pakai `cva`, bukan bikin `DangerButton`.
- Tidak ada logika bisnis atau fetch data di sini.

## `src/components/shared` (dipakai >1 fitur, dari PRD)

| Komponen             | Kegunaan                                                                                                | Props penting                                                                                                                                                                               | Status |
| -------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| `StatusBadge`        | Badge 7 status pengajuan + tooltip penjelasan                                                           | `status: RequestStatus`                                                                                                                                                                     | belum  |
| `BalanceCard`        | Kartu saldo: tersedia, terpakai, ditahan                                                                | `balance: Balance`, `variant: 'annual' \| 'wfh'`                                                                                                                                            | belum  |
| `ConfirmDialog`      | Dialog konfirmasi (batal, minta pembatalan, setujui, tolak) dengan kolom alasan opsional/wajib (client) | `trigger`, `title`, `description`, `confirmLabel`, `cancelLabel?`, `tone?: 'default' \| 'danger'`, `reasonField?: { label, placeholder?, required?, requiredMessage }`, `onConfirm(reason)` | ada    |
| `EmptyState`         | State kosong dengan ikon, teks, aksi                                                                    | `title`, `description?`, `action?`                                                                                                                                                          | belum  |
| `ErrorState`         | Error umum (koneksi, server, sesi habis)                                                                | `kind`                                                                                                                                                                                      | belum  |
| `DateRangePicker`    | Pilih tanggal mulai–selesai, tandai libur                                                               | `value`, `onChange`, `holidays`                                                                                                                                                             | belum  |
| `DurationUnitSelect` | Hari penuh / setengah pagi / setengah siang                                                             | `value`, `onChange`                                                                                                                                                                         | belum  |
| `AttachmentUpload`   | Upload JPG/PNG/PDF maks 5 MB                                                                            | `value`, `onChange`, `required`                                                                                                                                                             | belum  |
| `CalendarMonth`      | Kalender bulanan dengan event per hari (tim & perusahaan)                                               | `events`, `filters`                                                                                                                                                                         | belum  |
| `PageHeader`         | Judul halaman + aksi                                                                                    | `title`, `description?`, `actions?`                                                                                                                                                         | ada    |
| `FilterBar`          | Filter jenis/status/tim/periode                                                                         | `filters`, `onChange`                                                                                                                                                                       | belum  |
| `AppShell`           | Layout + navigasi per role + badge antrian                                                              | `role`, `user`, `breadcrumbs`, `badges?`                                                                                                                                                    | ada    |
| `Panel`              | Papan putih berjudul (ikon + judul + aksi) untuk satu bagian halaman                                    | `title`, `icon`, `actions?`                                                                                                                                                                 | ada    |
| `Pill`               | Label kecil bergradien: jenis pengajuan atau peringatan menunggu                                        | `tone: 'annual' \| 'sick' \| 'late' \| 'wfh' \| 'overdue'`                                                                                                                                  | ada    |
| `PersonRow`          | Baris karyawan: avatar, nama, keterangan, label di kanan                                                | `name`, `subtitle`, `avatarSrc?`, `meta?`, `trailing?`                                                                                                                                      | ada    |
| `PersonAvatar`       | Foto karyawan, inisial kalau tanpa foto                                                                 | `name`, `src?`, `size?`                                                                                                                                                                     | ada    |
| `IconTile`           | Kotak ikon dekoratif di samping judul                                                                   | `icon`, `size?: 'sm' \| 'md'`                                                                                                                                                               | ada    |
| `SquareButton`       | Tombol ikon persegi (menu titik tiga, panah gelap)                                                      | `icon`, `label`, `tone?: 'soft' \| 'dark'`                                                                                                                                                  | ada    |
| `SegmentedTabs`      | Tab filter, tab aktif gelap (client)                                                                    | `tabs`, `value`, `onChange`, `label`                                                                                                                                                        | ada    |
| `PanelMenu`          | Tombol titik tiga + dropdown aksi (tautan) di pojok panel (client)                                      | `items: { label, href, icon }[]`, `label?`                                                                                                                                                  | ada    |

Toast pakai `sonner` lewat helper `toast` dari `@/lib/toast` biar copy konsisten.

Ubah kolom **Status** jadi `ada` begitu komponennya di-merge.
