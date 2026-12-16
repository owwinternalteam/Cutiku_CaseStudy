import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type SquareButtonProps = ComponentProps<"button"> & {
  icon: LucideIcon;
  /** Wajib karena tombolnya cuma ikon */
  label: string;
  tone?: "soft" | "dark";
  /** Isi kalau tombolnya pindah halaman (misalnya bulan berikutnya): dirender sebagai tautan */
  href?: string;
};

/** Tombol ikon persegi: soft (menu titik tiga, navigasi bulan) atau dark (panah di kartu ringkasan). */
export function SquareButton({
  icon: Icon,
  label,
  tone = "soft",
  className,
  type = "button",
  href,
  ...props
}: SquareButtonProps) {
  const classes = cn(
    "focus-visible:ring-ring flex shrink-0 items-center justify-center transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:outline-none",
    tone === "soft"
      ? "bg-surface-control text-icon-primary size-12 rounded-md"
      : "rounded-control bg-primary text-primary-foreground size-10",
    className,
  );
  const icon = <Icon className="size-5" strokeWidth={2.25} aria-hidden />;
  if (href) {
    return (
      <Link href={href} aria-label={label} className={classes}>
        {icon}
      </Link>
    );
  }
  return (
    <button type={type} aria-label={label} className={classes} {...props}>
      {icon}
    </button>
  );
}
