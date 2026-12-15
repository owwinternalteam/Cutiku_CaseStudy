# Design tokens: Figma → kode

Token hidup di `src/app/globals.css`. Figma adalah sumbernya; kode mengikuti.

## Aturan

- Komponen hanya pakai kelas token: `bg-primary`, `text-muted-foreground`, `rounded-lg`, `bg-status-approved`.
- Dilarang `bg-[#...]`, `text-[13px]`, `p-[7px]`. Butuh nilai baru? Tambah token dulu (di Figma dan di sini).
- Spacing pakai skala Tailwind (4px). Kalau Figma memakai skala lain, set `--spacing` di `@theme`.
- Perubahan token = PR sendiri, di-review pemilik `globals.css`.

## Pemetaan

Sumber: Figma "HR Management HiFi" → Variables. Diisi manual dari screenshot (2026-12-15).

### Collection Color (mode Light)

| Variabel Figma                                | CSS variable  | Nilai                          |
| --------------------------------------------- | ------------- | ------------------------------ |
| text/primary, secondary, placeholder, inverse | `--text-*`    | 292929, 737373, A2A2A2, FFFFFF |
| icon/primary, secondary, inverse              | `--icon-*`    | 292929, 737373, FFFFFF         |
| bg/page                                       | `--bg-page`   | EDEDED                         |
| surface (26 variabel)                         | `--surface-*` | lihat `globals.css`            |

**Nama surface belum pasti.** Nama variabel di grup surface tidak kelihatan di screenshot, jadi namanya ditebak dari warna dan urutan (`--surface-glass`, `--surface-info-soft`, `--surface-warning-strong`, dst). Nilainya sudah sesuai Figma. Kalau nama Figma aslinya beda, samakan namanya lewat PR.

### Collection Palette (5 mode)

`--palette-primary`, `-secondary`, `-accent`, `-*-bg`, `hero-base`, `on-*`, `-*-end`. Mode "Color 1" (primary 3AADE7) jadi default di `:root`. Mode lain bisa dipakai dengan `data-theme="palette-2"` s/d `palette-5` di elemen `<html>`.

### Semantik shadcn

| CSS variable                         | Menunjuk ke                                                           | Kelas                   |
| ------------------------------------ | --------------------------------------------------------------------- | ----------------------- |
| `--background` / `--foreground`      | `--bg-page` / `--text-primary`                                        | `bg-background`         |
| `--card`, `--popover`                | `--surface-default`                                                   | `bg-card`               |
| `--primary` / `--primary-foreground` | `--text-primary` / `--text-inverse` (pill dan tombol hitam di desain) | `bg-primary`            |
| `--secondary`, `--accent`            | `--palette-secondary`, `--palette-accent`                             | `bg-secondary`          |
| `--muted` / `--muted-foreground`     | `--surface-muted` / `--text-secondary`                                | `text-muted-foreground` |
| `--border`, `--input`                | `--surface-divider` (000000 10%)                                      | `border-border`         |
| `--ring`                             | `--palette-primary`                                                   | `ring-ring`             |
| `--destructive`                      | `--surface-danger`                                                    | `bg-destructive`        |
| `--success`, `--warning`, `--info`   | `--surface-success`, `-warning`, `-info`                              | `bg-success`            |
| `--status-*`, `--calendar-*`         | warna surface                                                         | `bg-status-pending`     |

Token mentah Figma juga punya kelas sendiri, contoh `text-text-secondary`, `bg-surface-glass`, `bg-palette-primary-bg`. Pakai semantik shadcn dulu, token mentah kalau tidak ada padanannya.

### Radius dan spacing

| Figma                                      | Tailwind                                                 |
| ------------------------------------------ | -------------------------------------------------------- |
| radius/sm 12                               | `rounded-sm`                                             |
| radius/md 20                               | `rounded-md`, `rounded-lg`, `rounded-xl`                 |
| radius/full 999                            | `rounded-full`                                           |
| space/1, 2, 3, 4, 5, 6, 8, 10, 12 (4–48px) | `p-1` … `p-12` (skala bawaan Tailwind 4px, tidak diubah) |

Font belum ada di Figma variables, jadi `--font-sans` masih bawaan.

## Tipografi

Ambil text styles Figma (Heading 1, Body, Caption, dst) lalu jadikan token ukuran di `@theme`:
`--text-heading-1: 1.75rem; --text-heading-1--line-height: 2.25rem; --text-heading-1--font-weight: 600;`
lalu pakai `text-heading-1`. Jangan rakit ukuran font manual di komponen.
