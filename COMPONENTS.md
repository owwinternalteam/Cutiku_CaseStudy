# Katalog komponen

**AI dan manusia: cek daftar ini SEBELUM bikin komponen baru.** Kalau yang ada hampir cocok, tambahkan prop/varian.
Setiap komponen shared baru wajib ditambahkan ke tabel ini di PR yang sama.

## `src/components/ui` (shadcn/ui)

Ditambah lewat `pnpm dlx shadcn@latest add <nama>`. Styling sudah ikut token Figma lewat `globals.css`.
Rencana awal: `button input label textarea select checkbox radio-group form dialog alert-dialog sheet popover calendar
card badge table tabs tooltip sonner skeleton avatar dropdown-menu separator`.

Sudah ada: `dropdown-menu` (Root, Trigger, Content, Item; tambah bagian lain dari shadcn kalau perlu), `sheet` (drawer kanan: Sheet, Trigger, Content, Title, Description), `popover`.

Aturan:

- Varian baru (misal tombol `danger`) ditambah di file ui-nya pakai `cva`, bukan bikin `DangerButton`.
- Tidak ada logika bisnis atau fetch data di sini.

## `src/components/shared` (dipakai >1 fitur, dari PRD)

| Komponen             | Kegunaan                                                                                                                                           | Props penting                                                                                                             | Status  |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------- |
| `StatusBadge`        | Badge 7 status pengajuan, warna dan teks dari Figma (tooltip penjelasan menyusul)                                                                  | `status: RequestStatus`, `className?`; `getStatusLabel(status)` untuk teks status di tempat lain                          | ada     |
| `BalanceCard`        | Tidak dibuat terpisah: kartu saldo = `RingCard` (cuti tahunan) + `KpiCard` (WFH, sakit, cuti lain), dirakit di `features/balance` (`BalanceBoard`) | —                                                                                                                         | diganti |
| `ConfirmDialog`      | Dialog konfirmasi (batal, setujui, tolak) dengan field alasan opsional/wajib                                                                       | `title`, `description`, `reasonField?: 'optional' \| 'required'`, `onConfirm`                                             | belum   |
| `EmptyState`         | Papan kosong: gaya karyawan (tanpa ikon) atau admin (ikon di lingkaran ungu), tombol opsional                                                      | `title`, `description?`, `icon?`, `action?: { label, href }`                                                              | ada     |
| `ErrorState`         | Error umum (koneksi, server, sesi habis)                                                                                                           | `kind`                                                                                                                    | belum   |
| `DateRangePicker`    | Dua kolom tanggal mulai–selesai, masing-masing buka kalender bulan di popover: libur merah, titik rekan off, panah keyboard (client)               | `value: { start?, end? }`, `onChange`, `holidays?`, `teamOff?`, `minDate?`, `startLabel?`, `endLabel?`                    | ada     |
| `DurationUnitSelect` | Hari penuh / setengah pagi / setengah siang                                                                                                        | `value`, `onChange`                                                                                                       | belum   |
| `AttachmentUpload`   | Upload JPG/PNG/PDF maks 5 MB                                                                                                                       | `value`, `onChange`, `required`                                                                                           | belum   |
| `CalendarMonth`      | Kalender bulanan: legenda, entri cuti/telat/WFH per hari (pending garis putus-putus), libur + keterangan, "N out", "+N more"                       | `month`, `events: { id, date, label, kind, pending? }[]`, `holidays?`, `today?`, `note?`, `maxVisible?`, `busyThreshold?` | ada     |
| `PageHeader`         | Judul halaman + deskripsi (teks atau baris badge) + aksi, tautan kembali opsional                                                                  | `title`, `description?: ReactNode`, `actions?`, `back?: { label, href }`                                                  | ada     |
| `FilterBar`          | Chip filter (status/jenis/periode/tim) dengan dropdown pilihan tunggal + "Reset filter" saat ada filter aktif (client)                             | `filters: { key, label, options: { value, label, count? }[] }[]`, `value`, `onChange`                                     | ada     |
| `AppShell`           | Layout + navigasi per role + badge antrian                                                                                                         | `role`, `user`, `breadcrumbs`, `badges?`, `notifications?` (lonceng dari `features/notification`)                         | ada     |
| `Panel`              | Papan putih berjudul (ikon + judul + aksi) untuk satu bagian halaman                                                                               | `title`, `icon`, `actions?`                                                                                               | ada     |
| `RingCard`           | Kartu ungu besar dengan cincin progres: "Out of office" (A-01), "Annual leave remaining" (K-01)                                                    | `title`, `description`, `icon`, `ratio`, `ringValue`, `ringCaption`, `footer`                                             | ada     |
| `KpiCard`            | Kartu ringkasan kecil bergradien: judul, ilustrasi, angka, tombol panah (A-01, K-01)                                                               | `title`, `description`, `icon`, `value`, `href`, `tone: 'danger' \| 'success' \| 'info'`, `illustration`                  | ada     |
| `StatFooter`         | Kotak bawah kartu ringkasan: angka atau kalimat + tombol panah                                                                                     | `value`, `caption?`, `href`, `linkLabel`, `layout?: 'inline' \| 'stacked'`                                                | ada     |
| `Pill`               | Label kecil bergradien: jenis pengajuan atau peringatan menunggu                                                                                   | `tone: 'annual' \| 'sick' \| 'late' \| 'wfh' \| 'overdue'`                                                                | ada     |
| `PersonRow`          | Baris karyawan: avatar, nama, keterangan, label di kanan                                                                                           | `name`, `subtitle?`, `avatarSrc?`, `meta?`, `trailing?`                                                                   | ada     |
| `PersonAvatar`       | Foto karyawan, inisial kalau tanpa foto                                                                                                            | `name`, `src?`, `size?`                                                                                                   | ada     |
| `IconTile`           | Kotak ikon dekoratif di samping judul                                                                                                              | `icon`, `size?: 'sm' \| 'md'`                                                                                             | ada     |
| `SquareButton`       | Tombol ikon persegi (menu titik tiga, panah gelap)                                                                                                 | `icon`, `label`, `tone?: 'soft' \| 'dark'`                                                                                | ada     |
| `SegmentedTabs`      | Tab filter, tab aktif gelap (client)                                                                                                               | `tabs`, `value`, `onChange`, `label`                                                                                      | ada     |
| `PanelMenu`          | Tombol titik tiga + dropdown aksi (tautan) di pojok panel (client)                                                                                 | `items: { label, href, icon }[]`, `label?`                                                                                | ada     |
| `PanelLink`          | Tombol kecil "History ›" / "Calendar ›" di kanan judul panel                                                                                       | `label`, `href`                                                                                                           | ada     |
| `InfoNotice`         | Kotak keterangan krem (Figma "Alert / Info"): status pembatalan, batasan aksi                                                                      | `title?`, `children`                                                                                                      | ada     |

Toast pakai `sonner` lewat helper `toast` dari `@/lib/toast` biar copy konsisten.

Ubah kolom **Status** jadi `ada` begitu komponennya di-merge.
