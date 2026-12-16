"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { X } from "lucide-react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { SheetClose, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { toFormValues } from "../form-values";
import { leaveTypeFormSchema, type LeaveTypeFormValues } from "../schema";
import type { LeaveType } from "../types";
import { LeaveTypeFields } from "./leave-type-fields";

/** Drawer dibuka untuk mengedit jenis yang ada (11b) atau menambah jenis baru (11f). */
export type LeaveTypeDrawerTarget = { mode: "edit"; leaveType: LeaveType } | { mode: "add" };

type LeaveTypeFormProps = {
  target: LeaveTypeDrawerTarget;
  onSave: (values: LeaveTypeFormValues) => void;
};

/** Form di dalam drawer jenis cuti: judul, isian, dan tombol simpan. */
export function LeaveTypeForm({ target, onSave }: LeaveTypeFormProps) {
  const isNew = target.mode === "add";
  const form = useForm<LeaveTypeFormValues>({
    resolver: zodResolver(leaveTypeFormSchema),
    defaultValues: toFormValues(isNew ? undefined : target.leaveType),
  });

  return (
    <form noValidate onSubmit={form.handleSubmit(onSave)} className="flex min-h-0 flex-1 flex-col">
      <header className="border-border flex items-start justify-between gap-3 border-b px-6 py-5">
        <div className="flex flex-col gap-1">
          <SheetDescription>{isNew ? "Add leave type" : "Edit leave type"}</SheetDescription>
          <SheetTitle>{isNew ? "New leave type" : target.leaveType.name}</SheetTitle>
        </div>
        <SheetClose
          aria-label="Close"
          className="bg-surface-muted text-icon-primary focus-visible:ring-ring flex size-8 items-center justify-center rounded-full focus-visible:ring-2 focus-visible:outline-none"
        >
          <X className="size-4" strokeWidth={2.25} />
        </SheetClose>
      </header>

      <LeaveTypeFields form={form} isNew={isNew} />

      <footer className="border-border flex justify-end gap-2 border-t px-6 py-4">
        <SheetClose asChild>
          <Button variant="outline">Cancel</Button>
        </SheetClose>
        <Button type="submit">{isNew ? "Add type" : "Save type"}</Button>
      </footer>
    </form>
  );
}
