import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type DataTableProps = {
  label: string;
  /** Kelas grid kolom, dipakai juga oleh baris */
  grid: string;
  /** Judul kolom yang terlihat. Lihat juga `actionsLabel` */
  columns: string[];
  /** Lebar minimum tabel sebelum di-scroll ke samping, misalnya "min-w-220" */
  tableClassName: string;
  /** Judul kolom aksi terakhir untuk pembaca layar. Kosong = tidak ada kolom aksi */
  actionsLabel?: string;
  /** Teks saat tabel kosong. Kalau diisi, baris tidak ditampilkan */
  emptyMessage?: string;
  /** Isi di bawah tabel, masih di dalam papan (tombol tambah, drawer) */
  footer?: ReactNode;
  children: ReactNode;
};

/** Papan putih berisi tabel admin (jenis cuti, hari libur, karyawan): header abu-abu, baris, dan teks kosong. */
export function DataTable({
  label,
  grid,
  columns,
  tableClassName,
  actionsLabel,
  emptyMessage,
  footer,
  children,
}: DataTableProps) {
  return (
    <section aria-label={label} className="rounded-board bg-card overflow-x-auto p-3">
      <div role="table" aria-label={label} className={tableClassName}>
        <div role="row" className={cn(grid, "bg-surface-muted rounded-md py-3")}>
          {columns.map((column) => (
            <span key={column} role="columnheader" className="text-caption text-text-secondary">
              {column}
            </span>
          ))}
          {actionsLabel ? (
            <span role="columnheader" className="sr-only">
              {actionsLabel}
            </span>
          ) : null}
        </div>
        {emptyMessage ? (
          <p className="text-body text-text-secondary px-4 py-8 text-center">{emptyMessage}</p>
        ) : (
          children
        )}
      </div>
      {footer}
    </section>
  );
}
