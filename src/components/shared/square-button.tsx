import type { LucideIcon } from "lucide-react";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type SquareButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon: LucideIcon;
  /** Wajib karena tombolnya cuma ikon */
  label: string;
  tone?: "soft" | "dark";
};

/** Tombol ikon persegi: soft (menu titik tiga) atau dark (panah di kartu ringkasan). */
export function SquareButton({
  icon: Icon,
  label,
  tone = "soft",
  className,
  type = "button",
  ...props
}: SquareButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      className={cn(
        "focus-visible:ring-ring flex shrink-0 items-center justify-center transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:outline-none",
        tone === "soft"
          ? "bg-surface-control text-icon-primary size-12 rounded-md"
          : "rounded-control bg-primary text-primary-foreground size-10",
        className,
      )}
      {...props}
    >
      <Icon className="size-5" strokeWidth={2.25} />
    </button>
  );
}
