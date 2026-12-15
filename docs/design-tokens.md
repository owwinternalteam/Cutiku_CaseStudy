# Design tokens: Figma → kode

Token hidup di `src/app/globals.css`. Figma adalah sumbernya; kode mengikuti.

## Aturan

- Komponen hanya pakai kelas token: `bg-primary`, `text-muted-foreground`, `rounded-lg`, `bg-status-approved`.
- Dilarang `bg-[#...]`, `text-[13px]`, `p-[7px]`. Butuh nilai baru? Tambah token dulu (di Figma dan di sini).
- Spacing pakai skala Tailwind (4px). Kalau Figma memakai skala lain, set `--spacing` di `@theme`.
- Perubahan token = PR sendiri, di-review pemilik `globals.css`.

## Pemetaan (isi dari Figma variables)

| Variabel Figma                | CSS variable                                           | Kelas Tailwind            | Nilai |
| ----------------------------- | ------------------------------------------------------ | ------------------------- | ----- |
| _contoh: color/brand/primary_ | `--primary`                                            | `bg-primary`              | _isi_ |
|                               | `--primary-foreground`                                 | `text-primary-foreground` |       |
|                               | `--secondary`                                          | `bg-secondary`            |       |
|                               | `--background` / `--foreground`                        | `bg-background`           |       |
|                               | `--muted` / `--muted-foreground`                       | `text-muted-foreground`   |       |
|                               | `--border` / `--input` / `--ring`                      | `border-border`           |       |
|                               | `--destructive`                                        | `bg-destructive`          |       |
|                               | `--success` / `--warning` / `--info`                   | `bg-success`              |       |
|                               | `--status-*` (7 status)                                | `bg-status-pending`       |       |
|                               | `--calendar-*` (cuti, telat, WFH, libur, cuti bersama) | `bg-calendar-wfh`         |       |
| _radius/md_                   | `--radius`                                             | `rounded-lg`              |       |
| _font family_                 | `--font-sans-app` (next/font)                          | `font-sans`               |       |

## Tipografi

Ambil text styles Figma (Heading 1, Body, Caption, dst) lalu jadikan token ukuran di `@theme`:
`--text-heading-1: 1.75rem; --text-heading-1--line-height: 2.25rem; --text-heading-1--font-weight: 600;`
lalu pakai `text-heading-1`. Jangan rakit ukuran font manual di komponen.
