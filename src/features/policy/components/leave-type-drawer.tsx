"use client";

import { Sheet, SheetContent } from "@/components/ui/sheet";
import type { LeaveTypeFormValues } from "../schema";
import type { LeaveType } from "../types";
import { LeaveTypeForm } from "./leave-type-form";

type LeaveTypeDrawerProps = {
  /** Jenis yang sedang diedit. null = drawer tertutup */
  leaveType: LeaveType | null;
  onClose: () => void;
  onSave: (values: LeaveTypeFormValues) => void;
};

/** Drawer kanan untuk mengedit satu jenis cuti (frame Figma 11b). */
export function LeaveTypeDrawer({ leaveType, onClose, onSave }: LeaveTypeDrawerProps) {
  return (
    <Sheet open={leaveType !== null} onOpenChange={(open) => (open ? undefined : onClose())}>
      <SheetContent>
        {leaveType ? (
          <LeaveTypeForm key={leaveType.id} leaveType={leaveType} onSave={onSave} />
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
