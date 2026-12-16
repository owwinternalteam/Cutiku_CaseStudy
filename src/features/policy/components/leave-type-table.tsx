"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { LeaveTypeFormValues } from "../schema";
import type { LeaveType } from "../types";
import { LeaveTypeDrawer } from "./leave-type-drawer";
import { LEAVE_TYPE_GRID, LeaveTypeRow } from "./leave-type-row";

const COLUMNS = ["Leave type", "Deducts annual leave", "Allowance / quota", "Active"];

/** Hasil drawer digabung ke jenis cuti. Kuota peristiwa hanya untuk jenis yang memang punya. */
function applyForm(leaveType: LeaveType, values: LeaveTypeFormValues): LeaveType {
  const { events, ...rest } = values;
  return leaveType.events === undefined
    ? { ...leaveType, ...rest }
    : { ...leaveType, ...rest, events };
}

/** Kartu tabel jenis cuti dengan toggle aktif dan drawer detail per jenis. */
export function LeaveTypeTable({ leaveTypes }: { leaveTypes: LeaveType[] }) {
  // Sementara disimpan di state lokal. Simpan ke database lewat server action di PR berikutnya.
  const [types, setTypes] = useState(leaveTypes);
  const [editingId, setEditingId] = useState<string | null>(null);
  const editing = types.find((type) => type.id === editingId) ?? null;

  const update = (id: string, change: (type: LeaveType) => LeaveType) =>
    setTypes((current) => current.map((type) => (type.id === id ? change(type) : type)));

  return (
    <section aria-label="Leave types" className="rounded-board bg-card overflow-x-auto p-3">
      <div role="table" aria-label="Leave types" className="relative min-w-180">
        <div role="row" className={cn(LEAVE_TYPE_GRID, "bg-surface-muted rounded-md py-3")}>
          {COLUMNS.map((column) => (
            <span key={column} role="columnheader" className="text-caption text-text-secondary">
              {column}
            </span>
          ))}
          <span role="columnheader" className="sr-only">
            Actions
          </span>
        </div>
        {types.length === 0 ? (
          <p className="text-body text-text-secondary px-4 py-8 text-center">
            No leave types yet. Add one or reset to the template.
          </p>
        ) : (
          types.map((leaveType) => (
            <LeaveTypeRow
              key={leaveType.id}
              leaveType={leaveType}
              onActiveChange={(active) => update(leaveType.id, (type) => ({ ...type, active }))}
              onDetail={() => setEditingId(leaveType.id)}
            />
          ))
        )}
      </div>
      <button
        type="button"
        className="text-caption text-text-primary focus-visible:ring-ring flex items-center gap-1 rounded-sm px-4 py-3.5 hover:underline focus-visible:ring-2 focus-visible:outline-none"
      >
        <Plus className="size-3.5" aria-hidden />
        Add leave type
      </button>
      <LeaveTypeDrawer
        leaveType={editing}
        onClose={() => setEditingId(null)}
        onSave={(values) => {
          if (editing) update(editing.id, (type) => applyForm(type, values));
          setEditingId(null);
        }}
      />
    </section>
  );
}
