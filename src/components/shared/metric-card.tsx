import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { GLASS_TILE, TONE_TINT, ToneIconBox, type IconTone } from "./tone-icon-box";

type MetricCardProps = {
  icon: LucideIcon;
  tone: IconTone;
  label: string;
  /** Angka besar, boleh dengan satuan: 42, "312 days" */
  value: number | string;
  caption: string;
};

/** Kartu angka ringkasan (preview saldo, rekap): ikon, label, angka besar, keterangan. */
export function MetricCard({ icon, tone, label, value, caption }: MetricCardProps) {
  return (
    <article className={cn(GLASS_TILE, "flex flex-col gap-4", TONE_TINT[tone])}>
      <div className="flex items-center gap-2">
        <ToneIconBox icon={icon} tone={tone} />
        <h3 className="text-caption text-text-secondary">{label}</h3>
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-stat text-text-primary">{value}</p>
        <p className="text-caption text-text-secondary">{caption}</p>
      </div>
    </article>
  );
}
