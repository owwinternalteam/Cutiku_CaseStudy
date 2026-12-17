"use client";

import { Clock, House, Plane, type LucideIcon } from "lucide-react";
import { useId } from "react";
import { IconTile } from "@/components/shared/icon-tile";
import { cn } from "@/lib/utils";
import type { RequestGroup } from "../request-form-state";

type RequestGroupCardsProps = {
  value: RequestGroup;
  onChange: (group: RequestGroup) => void;
  /** Potongan saldo untuk izin telat dari kebijakan (0,5 hari) */
  lateDeductionDays: number;
};

/** Tiga kartu "Type" di atas form pengajuan (Figma 04): cuti, izin telat/pulang cepat, WFH. */
export function RequestGroupCards({ value, onChange, lateDeductionDays }: RequestGroupCardsProps) {
  const groups: { value: RequestGroup; icon: LucideIcon; title: string; hint: string }[] = [
    { value: "leave", icon: Plane, title: "Leave", hint: "Annual, sick, special, unpaid" },
    {
      value: "permit",
      icon: Clock,
      title: "Late arrival / early leave",
      hint: `Counts as ${lateDeductionDays} day of annual leave`,
    },
    { value: "wfh", icon: House, title: "WFH", hint: "Uses monthly WFH quota" },
  ];
  const labelId = useId();
  return (
    <div className="flex flex-col gap-2">
      <span id={labelId} className="text-caption text-text-secondary">
        Type
      </span>
      <div role="radiogroup" aria-labelledby={labelId} className="flex flex-col gap-2 sm:flex-row">
        {groups.map((group) => {
          const active = group.value === value;
          return (
            <button
              key={group.value}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(group.value)}
              className={cn(
                "focus-visible:ring-ring flex min-w-0 flex-1 items-center gap-3 rounded-md p-3 text-left transition-colors focus-visible:ring-2 focus-visible:outline-none sm:h-37 sm:flex-col sm:items-start sm:justify-between",
                active
                  ? "shadow-glass bg-(image:--gradient-summary-balance)"
                  : "bg-surface-control hover:bg-surface-muted",
              )}
            >
              <IconTile
                icon={group.icon}
                size="sm"
                className="bg-card border-border rounded-full border"
              />
              <span className="flex flex-col gap-1">
                <span className="text-title text-text-primary">{group.title}</span>
                <span className="text-caption text-text-secondary">{group.hint}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
