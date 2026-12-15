# 0003. Animasi UI pakai Motion

- Status: diusulkan
- Tanggal: 2026-12-15
- Pengusul: Aji

## Konteks

Animasi sidebar (collapse ke mode ikon) dan sub-menu (buka-tutup) dengan transisi CSS terasa patah:
`height: auto` tidak bisa dianimasikan dengan CSS biasa, dan lebar sidebar ikut mendorong isi halaman.
Desain butuh gerak yang halus dan konsisten di semua komponen interaktif.

## Keputusan

Pakai **Motion** (`motion`, penerus Framer Motion) untuk animasi layout dan buka-tutup:
import dari `motion/react`, dan hanya di Client Component. Sekalian dicatat: dropdown memakai
komponen shadcn/ui `DropdownMenu`, yang bergantung pada **Radix UI** (`radix-ui`). Ini bagian dari
shadcn yang sudah disetujui di ADR 0001, jadi bukan library pilihan baru.

## Alternatif yang ditolak

- Transisi CSS saja: tidak bisa animasi ke `height: auto` dengan rapi, dan sulit mengatur urutan gerak.
- React Spring: API lebih rumit, AI dan tim lebih jarang memakainya.

## Konsekuensi

- Animasi baru pakai Motion, jangan campur dengan library animasi lain.
- Hormati `prefers-reduced-motion` (pakai `MotionConfig reducedMotion="user"` atau `useReducedMotion`).
- Durasi dan easing diambil dari konstanta bersama (`src/lib/motion.ts`), jangan angka acak per komponen.
