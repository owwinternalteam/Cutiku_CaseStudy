"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import type { HolidaySummary } from "../types";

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
  open,
  onOpenChange,
  employeeCount,
  activeTypeCount,
  holidays,
  onConfirm,
}: ActivatePolicyDialogProps) {
  const deducts = holidays.deductingDates === 1 ? "deducts" : "deduct";
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogTitle>Activate policy?</AlertDialogTitle>
        <AlertDialogDescription>
          Balances of {employeeCount} employees will be recalculated. Employees see the new numbers
          right away on their home screen.
        </AlertDialogDescription>
        <ul className="bg-surface-muted text-caption text-text-primary flex list-inside list-disc flex-col gap-2 rounded-sm px-4 py-3.5">
          <li>{activeTypeCount} leave types active</li>
          <li>
            {holidays.dates} holidays & collective leave dates for {holidays.year} (
            {holidays.deductingDates} {deducts} annual leave)
          </li>
          <li>Change is recorded in the activity log</li>
        </ul>
        <div className="flex justify-end gap-2 pt-2">
          <AlertDialogCancel asChild>
            <Button variant="outline">Cancel</Button>
          </AlertDialogCancel>
          <AlertDialogAction asChild>
            <Button onClick={onConfirm}>Activate policy</Button>
          </AlertDialogAction>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
