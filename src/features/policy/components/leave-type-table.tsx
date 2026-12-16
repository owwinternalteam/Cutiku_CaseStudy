"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "@/lib/toast";
import { applyLeaveTypeForm, createLeaveType } from "../form-values";
import type { LeaveTypeFormValues } from "../schema";
import type { LeaveType } from "../types";
import { LeaveTypeDrawer } from "./leave-type-drawer";
import type { LeaveTypeDrawerTarget } from "./leave-type-form";
import { LEAVE_TYPE_GRID, LeaveTypeRow } from "./leave-type-row";
import { DataTable } from "@/components/shared/data-table";

const COLUMNS = ["Leave type", "Deducts annual leave", "Allowance / quota", "Active"];

type LeaveTypeTableProps = {
  leaveTypes: LeaveType[];
  /** Baris yang baru disimpan, disorot */
  highlightedId: string | null;
  /** Dipanggil tiap ada perubahan. `savedId` diisi kalau perubahan datang dari drawer */
  onChange: (leaveTypes: LeaveType[], savedId?: string) => void;
};

/** Kartu tabel jenis cuti dengan toggle aktif, drawer detail, dan drawer tambah jenis. */
export function LeaveTypeTable({ leaveTypes, highlightedId, onChange }: LeaveTypeTableProps) {
  const [target, setTarget] = useState<LeaveTypeDrawerTarget | null>(null);

  const replace = (id: string, change: (type: LeaveType) => LeaveType) =>
    leaveTypes.map((type) => (type.id === id ? change(type) : type));

  const save = (values: LeaveTypeFormValues) => {
    if (target?.mode === "edit") {
      const { id } = target.leaveType;
      onChange(
        replace(id, (type) => applyLeaveTypeForm(type, values)),
        id,
      );
      toast.success(`${values.name} updated.`);
    } else {
      const created = createLeaveType(values, crypto.randomUUID());
      onChange([...leaveTypes, created], created.id);
      toast.success(`${created.name} added.`);
    }
    setTarget(null);
  };

  return (
    <DataTable
      label="Leave types"
      grid={LEAVE_TYPE_GRID}
      columns={COLUMNS}
      actionsLabel="Actions"
      tableClassName="relative min-w-180"
      {...(leaveTypes.length === 0
        ? { emptyMessage: "No leave types yet. Add one or reset to the template." }
        : {})}
      footer={
        <>
          <button
            type="button"
            onClick={() => setTarget({ mode: "add" })}
            className="text-caption text-text-primary focus-visible:ring-ring flex items-center gap-1 rounded-sm px-4 py-3.5 hover:underline focus-visible:ring-2 focus-visible:outline-none"
          >
            <Plus className="size-3.5" aria-hidden />
            Add leave type
          </button>
          <LeaveTypeDrawer target={target} onClose={() => setTarget(null)} onSave={save} />
        </>
      }
    >
      {leaveTypes.map((leaveType) => (
        <LeaveTypeRow
          key={leaveType.id}
          leaveType={leaveType}
          highlighted={leaveType.id === highlightedId}
          onActiveChange={(active) =>
            onChange(replace(leaveType.id, (type) => ({ ...type, active })))
          }
          onDetail={() => setTarget({ mode: "edit", leaveType })}
        />
      ))}
    </DataTable>
  );
}
