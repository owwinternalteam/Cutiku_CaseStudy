import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

/** Tautan (pindah halaman) atau tombol (misalnya "Try again" di ErrorState, perlu client) */
type EmptyStateAction = { label: string } & ({ href: string } | { onClick: () => void });

const ACTION_CLASS =
  "rounded-control border-border bg-card text-body text-text-primary hover:bg-surface-muted flex h-11 items-center justify-center border px-5 font-medium transition-colors";

const ICON_TONE = {
  default: "bg-(image:--gradient-kind-annual)",
  danger: "bg-(image:--gradient-overdue)",
};

type EmptyStateProps = {
  title: string;
  description?: string;
  /** Ada ikon = gaya admin (lingkaran ungu, judul lebih besar). Tanpa ikon = gaya karyawan */
  icon?: LucideIcon;
  /** Tombol garis di bawah teks, misalnya "Reset filter" atau "Back to overview" */
  action?: EmptyStateAction;
  /** Warna lingkaran ikon. `danger` untuk ErrorState */
  iconTone?: keyof typeof ICON_TONE;
};

function ActionButton({ action }: { action: EmptyStateAction }) {
  if ("href" in action) {
    return (
      <Link href={action.href} className={ACTION_CLASS}>
        {action.label}
      </Link>
    );
  }
  return (
    <button type="button" onClick={action.onClick} className={ACTION_CLASS}>
      {action.label}
    </button>
  );
}

/** Papan putih saat daftar kosong (riwayat, notifikasi, antrian, rekap). Teks dari Figma. */
export function EmptyState({
  title,
  description,
  icon: Icon,
  action,
  iconTone = "default",
}: EmptyStateProps) {
  return (
    <section className="rounded-board bg-card flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
      {Icon ? (
        <span
          className={cn(
            "text-text-inverse mb-1 flex size-12 items-center justify-center rounded-full",
            ICON_TONE[iconTone],
          )}
        >
          <Icon className="size-6" strokeWidth={2} aria-hidden />
        </span>
      ) : null}
      <div className={cn("flex flex-col", Icon ? "gap-1" : "gap-3")}>
        <h2 className={cn("text-text-primary", Icon ? "text-heading" : "text-body-lg font-medium")}>
          {title}
        </h2>
        {description ? (
          <p className={cn("text-text-secondary", Icon ? "text-caption" : "text-body")}>
            {description}
          </p>
        ) : null}
      </div>
      {action ? <ActionButton action={action} /> : null}
    </section>
  );
}
