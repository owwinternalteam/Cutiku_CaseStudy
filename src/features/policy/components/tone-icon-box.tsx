import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type PolicyTone = "violet" | "rose" | "orange" | "blue";

/** Urutan warna di Figma: ikon di satu daftar berganti warna dengan urutan ini. */
export const TONE_ORDER: PolicyTone[] = ["violet", "rose", "orange", "blue"];

const TONE_GRADIENT: Record<PolicyTone, string> = {
  violet: "bg-(image:--gradient-kind-annual)",
  rose: "bg-(image:--gradient-kind-sick)",
  orange: "bg-(image:--gradient-kind-late)",
  blue: "bg-(image:--gradient-kind-wfh)",
};

/** Tint kartu kaca per warna (tile aturan, kartu metrik). Dipakai bersama --surface-glass */
export const TONE_TINT: Record<PolicyTone, string> = {
  violet: "[--tile-tint:var(--gradient-tile-violet)]",
  rose: "[--tile-tint:var(--gradient-tile-rose)]",
  orange: "[--tile-tint:var(--gradient-tile-orange)]",
  blue: "[--tile-tint:var(--gradient-tile-blue)]",
};

/** Kartu kaca bertint: pasangkan dengan salah satu TONE_TINT */
export const GLASS_TILE =
  "border-surface-glass rounded-md border p-3 [background:var(--tile-tint),var(--surface-glass)]";

type ToneIconBoxProps = {
  icon: LucideIcon;
  tone: PolicyTone;
  /** sm = 36px radius 16 (tile aturan), md = 40px radius 12 (baris di drawer) */
  size?: "sm" | "md";
};

/** Kotak ikon bergradien di tile aturan dan baris drawer kebijakan. */
export function ToneIconBox({ icon: Icon, tone, size = "sm" }: ToneIconBoxProps) {
  return (
    <span
      aria-hidden
      className={cn(
        "text-icon-inverse flex shrink-0 items-center justify-center",
        TONE_GRADIENT[tone],
        size === "sm" ? "rounded-control size-9" : "size-10 rounded-sm",
      )}
    >
      <Icon className={size === "sm" ? "size-4" : "size-5"} strokeWidth={2.25} />
    </span>
  );
}
