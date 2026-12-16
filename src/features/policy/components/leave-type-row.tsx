import { ChevronRight } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import type { LeaveType } from "../types";

/** Lebar kolom mengikuti Figma (240 / 200 / 302 / 100 / 90). Dipakai header dan baris. */
export const LEAVE_TYPE_GRID = "grid grid-cols-[2.4fr_2fr_3fr_1fr_0.9fr] items-center gap-4 px-4";

/** "Yes", "Yes · 0.5 day", atau "No" */
function deductionLabel(leaveType: LeaveType): string {
  if (!leaveType.deductsAnnual) return "No";
  if (leaveType.deductionDays === undefined) return "Yes";
  return `Yes · ${leaveType.deductionDays} day`;
}

/** Jenis dengan kuota per peristiwa menampilkan jumlah peristiwanya */
function allowanceLabel(leaveType: LeaveType): string {
  if (leaveType.events === undefined) return leaveType.allowance;
  return `Quota per event · ${leaveType.events.length} events`;
}

type LeaveTypeRowProps = {
  leaveType: LeaveType;
  onActiveChange: (active: boolean) => void;
  onDetail: () => void;
  /** Disorot sebentar setelah disimpan (frame Figma 11e) */
  highlighted?: boolean;
};

/** Satu jenis cuti: nama, potong saldo tahunan, jatah, aktif, dan tombol detail. */
export function LeaveTypeRow({
  leaveType,
  onActiveChange,
  onDetail,
  highlighted = false,
}: LeaveTypeRowProps) {
  return (
    <div
      role="row"
      className={cn(
        LEAVE_TYPE_GRID,
        "border-border border-b py-3.5 transition-colors duration-700",
        highlighted && "bg-surface-info-soft",
      )}
    >
      <span role="rowheader" className="text-body text-text-primary">
        {leaveType.name}
      </span>
      <span
        role="cell"
        className={cn(
          "text-caption",
          leaveType.deductsAnnual ? "text-text-primary" : "text-text-secondary",
        )}
      >
        {deductionLabel(leaveType)}
      </span>
      <span role="cell" className="text-caption text-text-secondary">
        {allowanceLabel(leaveType)}
      </span>
      <span role="cell" className="flex">
        <Switch
          checked={leaveType.active}
          onCheckedChange={onActiveChange}
          aria-label={`${leaveType.name} active`}
        />
      </span>
      <span role="cell" className="flex justify-end">
        <button
          type="button"
          onClick={onDetail}
          aria-label={`${leaveType.name} detail`}
          className="text-caption text-text-primary focus-visible:ring-ring flex items-center gap-0.5 rounded-xs hover:underline focus-visible:ring-2 focus-visible:outline-none"
        >
          Detail
          <ChevronRight className="size-3" aria-hidden />
        </button>
      </span>
    </div>
  );
}
