import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type PolicyTableProps = {
  label: string;
  /** Kelas grid kolom, dipakai juga oleh baris */
  grid: string;
  /** Judul kolom yang terlihat. Kolom aksi terakhir hanya dibaca pembaca layar */
  columns: string[];
  /** Lebar minimum tabel sebelum di-scroll ke samping, misalnya "min-w-220" */
  tableClassName: string;
  /** Teks saat tabel kosong. Kalau diisi, baris tidak ditampilkan */
  emptyMessage?: string;
  /** Isi di bawah tabel, masih di dalam papan (tombol tambah, drawer) */
  footer?: ReactNode;
  children: ReactNode;
};

/** Papan putih berisi tabel kebijakan (jenis cuti, hari libur): header abu-abu, baris, dan teks kosong. */
export function PolicyTable({
  label,
  grid,
  columns,
  tableClassName,
  emptyMessage,
  footer,
  children,
}: PolicyTableProps) {
  return (
    <section aria-label={label} className="rounded-board bg-card overflow-x-auto p-3">
      <div role="table" aria-label={label} className={tableClassName}>
        <div role="row" className={cn(grid, "bg-surface-muted rounded-md py-3")}>
          {columns.map((column) => (
            <span key={column} role="columnheader" className="text-caption text-text-secondary">
              {column}
            </span>
          ))}
          <span role="columnheader" className="sr-only">
            Actions
          </span>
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
