"use client";

import { Sheet, SheetContent } from "@/components/ui/sheet";
import type { LeaveTypeFormValues } from "../schema";
import { LeaveTypeForm, type LeaveTypeDrawerTarget } from "./leave-type-form";

type LeaveTypeDrawerProps = {
  /** Jenis yang diedit, atau mode tambah. null = drawer tertutup */
  target: LeaveTypeDrawerTarget | null;
  onClose: () => void;
  onSave: (values: LeaveTypeFormValues) => void;
};

/** Drawer kanan untuk mengedit (11b) atau menambah (11f) jenis cuti. */
export function LeaveTypeDrawer({ target, onClose, onSave }: LeaveTypeDrawerProps) {
  return (
    <Sheet open={target !== null} onOpenChange={(open) => (open ? undefined : onClose())}>
      <SheetContent hideClose className="gap-0 overflow-hidden p-0">
        {target ? (
          <LeaveTypeForm
            key={target.mode === "add" ? "add" : target.leaveType.id}
            target={target}
            onSave={onSave}
          />
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
