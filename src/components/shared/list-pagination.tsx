"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { SquareButton } from "./square-button";

type ListPaginationProps = {
  /** Halaman yang tampil, mulai dari 1 */
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
  className?: string;
};

/** Halaman untuk daftar di dalam panel: "1–4 of 6" + tombol sebelumnya/berikutnya. Tidak tampil kalau muat satu halaman. */
export function ListPagination({
  page,
  pageSize,
  total,
  onPageChange,
  className,
}: ListPaginationProps) {
  const pageCount = Math.ceil(total / pageSize);
  if (pageCount <= 1) return null;
  const first = (page - 1) * pageSize + 1;
  const last = Math.min(page * pageSize, total);

  return (
    <nav
      aria-label="Pagination"
      className={cn("flex items-center justify-between gap-3 px-3", className)}
    >
      <p className="text-caption text-text-secondary">
        {first}–{last} of {total}
      </p>
      <div className="flex gap-2">
        <SquareButton
          icon={ChevronLeft}
          label="Previous page"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="disabled:pointer-events-none disabled:opacity-40"
        />
        <SquareButton
          icon={ChevronRight}
          label="Next page"
          disabled={page >= pageCount}
          onClick={() => onPageChange(page + 1)}
          className="disabled:pointer-events-none disabled:opacity-40"
        />
      </div>
    </nav>
  );
}
