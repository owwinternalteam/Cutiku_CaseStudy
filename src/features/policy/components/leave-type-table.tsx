"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { LeaveType } from "../types";
import { LEAVE_TYPE_GRID, LeaveTypeRow } from "./leave-type-row";

const COLUMNS = ["Leave type", "Deducts annual leave", "Allowance / quota", "Active"];

/** Kartu tabel jenis cuti dengan toggle aktif per jenis. */
export function LeaveTypeTable({ leaveTypes }: { leaveTypes: LeaveType[] }) {
  // Sementara disimpan di state lokal. Simpan ke database lewat server action di PR berikutnya.
  const [activeById, setActiveById] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(leaveTypes.map((type) => [type.id, type.active])),
  );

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
        {leaveTypes.length === 0 ? (
          <p className="text-body text-text-secondary px-4 py-8 text-center">
            No leave types yet. Add one or reset to the template.
          </p>
        ) : (
          leaveTypes.map((leaveType) => (
            <LeaveTypeRow
              key={leaveType.id}
              leaveType={leaveType}
              active={activeById[leaveType.id] ?? leaveType.active}
              onActiveChange={(active) =>
                setActiveById((current) => ({ ...current, [leaveType.id]: active }))
              }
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
    </section>
  );
}
