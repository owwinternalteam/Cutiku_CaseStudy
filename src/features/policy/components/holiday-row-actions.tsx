"use client";

import { Trash2 } from "lucide-react";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Switch } from "@/components/ui/switch";
import { formatDayMonth } from "@/lib/format";
import { cn } from "@/lib/utils";
import { deductsBalance, HOLIDAY_KIND_LABEL, isWeekend, weekdayLabel } from "../holidays";
import type { Holiday } from "../types";

type ActionProps = { holiday: Holiday; employeeCount: number };

/** "Thu 24 Dec · Collective leave (Christmas)" */
function holidayLabel(holiday: Holiday): string {
  const date = `${weekdayLabel(holiday.date)} ${formatDayMonth(holiday.date)}`;
  return `${date} · ${HOLIDAY_KIND_LABEL[holiday.kind]} (${holiday.name})`;
}

/** Toggle potong saldo di baris cuti bersama. Selalu lewat dialog konfirmasi (Figma 12e). */
export function DeductionSwitch({
  holiday,
  employeeCount,
  onConfirm,
}: ActionProps & { onConfirm: (deducts: boolean) => void }) {
  const deducts = holiday.deductsAnnual;
  const day = formatDayMonth(holiday.date);
  const year = holiday.date.getFullYear();
  return (
    <>
      <ConfirmDialog
        trigger={<Switch checked={deducts} aria-label={`Deduct annual leave on ${day}`} />}
        title={
          deducts ? `Stop deducting ${day} from annual leave?` : `Deduct ${day} from annual leave?`
        }
        description={
          deducts
            ? `${holidayLabel(holiday)}. 1 day returns to all ${employeeCount} employees' ${year} balance. They see the change right away.`
            : `${holidayLabel(holiday)}. 1 day is taken from all ${employeeCount} employees' ${year} balance. They see the change right away.`
        }
        cancelLabel={deducts ? "Keep deducting" : "Cancel"}
        confirmLabel={deducts ? "Stop deducting" : "Deduct 1 day"}
        onConfirm={() => onConfirm(!deducts)}
      />
      <span className={cn("text-caption", deducts ? "text-destructive" : "text-text-secondary")}>
        {deducts ? "Deducts 1 day" : "No"}
      </span>
    </>
  );
}

function deleteDescription(holiday: Holiday, employeeCount: number): string {
  const day = formatDayMonth(holiday.date);
  if (deductsBalance(holiday)) {
    return `This date currently deducts 1 day. Deleting it returns 1 day to all ${employeeCount} employees and makes ${day} a normal workday.`;
  }
  if (isWeekend(holiday.date)) {
    return `${day} falls on a weekend, so workdays and balances do not change.`;
  }
  return `Deleting it makes ${day} a normal workday. Employee balances do not change.`;
}

/**
 * Tombol hapus (ikon tempat sampah merah) di ujung baris, latar merah muda saat di-hover/fokus.
 * Selalu lewat konfirmasi hapus tanggal (Figma 12f).
 */
export function DeleteHolidayButton({
  holiday,
  employeeCount,
  onConfirm,
}: ActionProps & { onConfirm: () => void }) {
  const day = formatDayMonth(holiday.date);
  return (
    <ConfirmDialog
      trigger={
        <button
          type="button"
          aria-label={`Delete ${day} · ${holiday.name}`}
          className="text-destructive hover:bg-surface-danger-tint focus-visible:bg-surface-danger-tint focus-visible:ring-ring flex size-8 items-center justify-center rounded-full transition-colors focus-visible:ring-2 focus-visible:outline-none"
        >
          <Trash2 className="size-4" strokeWidth={2.25} aria-hidden />
        </button>
      }
      title={`Delete ${day} · ${HOLIDAY_KIND_LABEL[holiday.kind]}?`}
      description={deleteDescription(holiday, employeeCount)}
      confirmLabel="Delete date"
      tone="danger"
      onConfirm={onConfirm}
    />
  );
}
