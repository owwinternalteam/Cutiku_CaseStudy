import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

type PageHeaderProps = {
  title: string;
  /** Teks di bawah judul, atau baris berisi badge + teks (detail pengajuan) */
  description?: ReactNode;
  actions?: ReactNode;
  /** Tautan kecil di atas judul, misalnya "Back to history" */
  back?: { label: string; href: string };
};

/** Judul besar halaman, deskripsi singkat, dan aksi di kanan. */
export function PageHeader({ title, description, actions, back }: PageHeaderProps) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex min-w-0 flex-col gap-3">
        {back ? (
          <Link
            href={back.href}
            className="text-body text-text-secondary hover:text-text-primary flex items-center gap-1 self-start font-medium transition-colors"
          >
            <ChevronLeft className="size-4" aria-hidden />
            {back.label}
          </Link>
        ) : null}
        <h1 className="text-number text-text-primary sm:text-display">{title}</h1>
        {description ? (
          <div className="text-body-lg text-text-secondary flex flex-wrap items-center gap-3">
            {description}
          </div>
        ) : null}
      </div>
      {actions}
    </header>
  );
}
