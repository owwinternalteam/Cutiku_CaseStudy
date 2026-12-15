import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { StatFooter } from "./stat-footer";

type KpiCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  value: string;
  href: string;
  tone: "danger" | "success" | "info";
  illustration: string;
};

const TONE_BG: Record<KpiCardProps["tone"], string> = {
  danger: "bg-(image:--gradient-kpi-danger)",
  success: "bg-(image:--gradient-kpi-success)",
  info: "bg-(image:--gradient-kpi-info)",
};

/** Kartu ringkasan kecil: judul, ilustrasi, angka, dan tombol ke daftarnya. */
export function KpiCard({
  title,
  description,
  icon: Icon,
  value,
  href,
  tone,
  illustration,
}: KpiCardProps) {
  return (
    <article
      className={cn(
        "border-surface-glass bg-surface-glass relative flex min-h-56 flex-col justify-between overflow-hidden rounded-md border p-3",
        TONE_BG[tone],
      )}
    >
      <div className="flex items-start gap-3">
        <span className="rounded-control border-surface-divider bg-surface-default text-icon-primary flex size-9 shrink-0 items-center justify-center border">
          <Icon className="size-4" strokeWidth={2.25} aria-hidden />
        </span>
        <div className="flex min-w-0 flex-col gap-1">
          <h3 className="text-title text-text-primary">{title}</h3>
          <p className="text-caption text-text-secondary">{description}</p>
        </div>
      </div>
      <Image
        src={illustration}
        alt=""
        width={155}
        height={155}
        className="pointer-events-none absolute top-1/2 left-1/2 size-32 -translate-x-1/2 -translate-y-1/3"
      />
      <div className="relative">
        <StatFooter value={value} href={href} linkLabel={`Buka ${title.toLowerCase()}`} />
      </div>
    </article>
  );
}
