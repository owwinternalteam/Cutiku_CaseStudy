"use client";

import type { HolidaySummary } from "../types";
import { PolicyConfirmDialog } from "./policy-confirm-dialog";

type ActivatePolicyDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  employeeCount: number;
  activeTypeCount: number;
  holidays: HolidaySummary;
  onConfirm: () => void;
};

/** Konfirmasi sebelum kebijakan diaktifkan dan saldo dihitung ulang (frame Figma 11d). */
export function ActivatePolicyDialog({
  employeeCount,
  activeTypeCount,
  holidays,
  ...dialog
}: ActivatePolicyDialogProps) {
  const deducts = holidays.deductingDates === 1 ? "deducts" : "deduct";
  return (
    <PolicyConfirmDialog
      {...dialog}
      title="Activate policy?"
      description={`Balances of ${employeeCount} employees will be recalculated. Employees see the new numbers right away on their home screen.`}
      confirmLabel="Activate policy"
    >
      <ul className="bg-surface-muted text-caption text-text-primary flex list-inside list-disc flex-col gap-2 rounded-sm px-4 py-3.5">
        <li>{activeTypeCount} leave types active</li>
        <li>
          {holidays.dates} holidays & collective leave dates for {holidays.year} (
          {holidays.deductingDates} {deducts} annual leave)
        </li>
        <li>Change is recorded in the activity log</li>
      </ul>
    </PolicyConfirmDialog>
  );
}
