"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toFormValues } from "../form-values";
import { leaveTypeFormSchema, type LeaveTypeFormValues } from "../schema";
import type { LeaveType } from "../types";
import { DrawerFormShell } from "./drawer-form-shell";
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
    <DrawerFormShell
      eyebrow={isNew ? "Add leave type" : "Edit leave type"}
      title={isNew ? "New leave type" : target.leaveType.name}
      submitLabel={isNew ? "Add type" : "Save type"}
      onSubmit={form.handleSubmit(onSave)}
    >
      <LeaveTypeFields form={form} isNew={isNew} />
    </DrawerFormShell>
  );
}
