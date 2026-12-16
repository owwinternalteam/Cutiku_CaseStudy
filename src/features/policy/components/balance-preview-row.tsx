import { getInitials } from "@/components/shared/person-avatar";
import { Pill, type PillTone } from "@/components/shared/pill";
import { formatDays, formatShortDate, formatSigned } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { BalancePreviewRow as Row, PreviewStatus } from "../types";

/** Lebar kolom mengikuti Figma (166/110/190/110/110/64/72/90). Dipakai header dan baris. */
export const PREVIEW_GRID =
  "grid grid-cols-[1.66fr_1.1fr_1.9fr_1.1fr_1.1fr_0.64fr_0.72fr_0.9fr] items-center gap-3 px-4";

const STATUS: Record<PreviewStatus, { label: string; tone: PillTone }> = {
  active: { label: "Active", tone: "approved" },
  prorated: { label: "Prorated", tone: "wfh" },
  waiting: { label: "Waiting period", tone: "late" },
};

/** Warna lingkaran inisial bergantian per baris, sesuai Figma */
const AVATAR_COLORS = [
  "bg-surface-danger-tint",
  "bg-surface-orange-tint",
  "bg-surface-info",
  "bg-surface-warning",
  "bg-surface-success",
  "bg-surface-orange",
];

/** Satu karyawan di tabel preview saldo. */
export function BalancePreviewRow({ row, index }: { row: Row; index: number }) {
  const status = STATUS[row.status];
  return (
    <div role="row" className={cn(PREVIEW_GRID, "border-border border-b py-3.5 last:border-b-0")}>
      <div role="rowheader" className="flex min-w-0 items-center gap-3">
        <span
          aria-hidden
          className={cn(
            "text-caption text-text-primary flex size-8 shrink-0 items-center justify-center rounded-full",
            AVATAR_COLORS[index % AVATAR_COLORS.length],
          )}
        >
          {getInitials(row.name)}
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="text-body text-text-primary truncate">{row.name}</span>
          <span className="text-caption text-text-secondary">{row.team}</span>
        </span>
      </div>
      <span role="cell" className="text-caption text-text-secondary">
        {formatShortDate(row.joinDate)}
      </span>
      <span role="cell" className="flex flex-col items-start gap-1">
        <Pill tone={status.tone}>{status.label}</Pill>
        {row.statusNote ? (
          <span className="text-caption text-text-secondary">{row.statusNote}</span>
        ) : null}
      </span>
      <span role="cell" className="text-caption text-text-primary">
        {formatDays(row.allowanceDays)}
      </span>
      <span role="cell" className="text-caption text-surface-danger">
        {row.collectiveDays === 0 ? "0" : formatSigned(row.collectiveDays)}
      </span>
      <span role="cell" className="text-caption text-text-secondary">
        {row.usedDays}
      </span>
      <span role="cell" className="text-caption text-text-secondary">
        {row.pendingDays}
      </span>
      <span role="cell" className="text-body text-text-primary">
        {formatDays(row.availableDays)}
      </span>
    </div>
  );
}
