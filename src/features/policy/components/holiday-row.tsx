import { Pill } from "@/components/shared/pill";
import { formatDayMonth } from "@/lib/format";
import { cn } from "@/lib/utils";
import { HOLIDAY_KIND_LABEL, isWeekend, weekdayLabel } from "../holidays";
import type { Holiday } from "../types";
import { DeductionSwitch, DeleteHolidayButton } from "./holiday-row-actions";

/** Lebar kolom mengikuti Figma (96 / 64 / 370 / 160 / 190 / 36). Dipakai header dan baris. */
export const HOLIDAY_GRID =
  "grid grid-cols-[6rem_4rem_minmax(12rem,1fr)_10rem_12rem_2.25rem] items-center gap-4 px-4";

type HolidayRowProps = {
  holiday: Holiday;
  employeeCount: number;
  onDeductionChange: (deducts: boolean) => void;
  onDelete: () => void;
  /** Disorot setelah ditambahkan (Figma 12d) */
  highlighted?: boolean;
};

/** Satu tanggal: hari, nama, jenis, potong saldo (khusus cuti bersama), dan tombol hapus. */
export function HolidayRow({
  holiday,
  employeeCount,
  onDeductionChange,
  onDelete,
  highlighted = false,
}: HolidayRowProps) {
  const collective = holiday.kind === "collective_leave";
  return (
    <div
      role="row"
      className={cn(
        HOLIDAY_GRID,
        "border-border border-b py-3 transition-colors duration-700 last:border-b-0",
        highlighted && "bg-surface-info-soft",
      )}
    >
      <span role="rowheader" className="text-body text-text-primary">
        {formatDayMonth(holiday.date)}
      </span>
      <span role="cell" className="text-caption text-text-secondary">
        {weekdayLabel(holiday.date)}
      </span>
      <span role="cell" className="flex min-w-0 flex-col">
        <span className="text-caption text-text-primary">{holiday.name}</span>
        {isWeekend(holiday.date) ? (
          <span className="text-caption text-text-secondary">weekend · no workday impact</span>
        ) : null}
      </span>
      <span role="cell" className="flex">
        <Pill tone={collective ? "annual" : "completed"}>{HOLIDAY_KIND_LABEL[holiday.kind]}</Pill>
      </span>
      <span role="cell" className="flex items-center gap-2">
        {collective ? (
          <DeductionSwitch
            holiday={holiday}
            employeeCount={employeeCount}
            onConfirm={onDeductionChange}
          />
        ) : (
          <span className="text-caption text-text-secondary">—</span>
        )}
      </span>
      <span role="cell" className="flex justify-end">
        <DeleteHolidayButton holiday={holiday} employeeCount={employeeCount} onConfirm={onDelete} />
      </span>
    </div>
  );
}
