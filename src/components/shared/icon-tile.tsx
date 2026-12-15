import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type IconTileProps = {
  icon: LucideIcon;
  /** md = 48px (judul panel), sm = 36px (kartu ringkasan) */
  size?: "sm" | "md";
  className?: string;
};

/** Kotak ikon dekoratif di samping judul panel atau kartu. */
export function IconTile({ icon: Icon, size = "md", className }: IconTileProps) {
  return (
    <span
      aria-hidden
      className={cn(
        "text-icon-primary flex shrink-0 items-center justify-center",
        size === "md" ? "bg-surface-control size-12 rounded-md" : "rounded-control size-9",
        className,
      )}
    >
      <Icon className={size === "md" ? "size-5" : "size-4"} strokeWidth={2.25} />
    </span>
  );
}
