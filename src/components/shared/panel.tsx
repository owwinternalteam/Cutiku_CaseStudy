import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { IconTile } from "./icon-tile";

type PanelProps = {
  title: string;
  icon: LucideIcon;
  /** Tombol di kanan judul (Kalender, menu titik tiga) */
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  /** Kelas tambahan judul, misalnya lebar tetap untuk judul yang berganti (nama bulan) */
  titleClassName?: string;
};

/** Papan putih berjudul untuk satu bagian halaman (daftar, grafik). */
export function Panel({ title, icon, actions, children, className, titleClassName }: PanelProps) {
  return (
    <section className={cn("rounded-board bg-card flex flex-col gap-6 p-3", className)}>
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <IconTile icon={icon} />
          <h2 className={cn("text-title text-text-primary truncate", titleClassName)}>{title}</h2>
        </div>
        {actions ? (
          <div className="flex max-w-full flex-wrap items-center gap-2">{actions}</div>
        ) : null}
      </header>
      {children}
    </section>
  );
}
