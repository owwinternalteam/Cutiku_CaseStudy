"use client";

import { ChoiceChip } from "@/components/shared/choice-chip";
import { formatDays } from "@/lib/format";
import { wfhLabel } from "../employees";
import type { ActivityEntry, Employee, WfhAllowance } from "../types";
import { ActivityLog } from "./activity-log";
import { AdjustBalanceCard } from "./adjust-balance-card";
import { BalanceMetrics } from "./balance-metrics";
import type { EmployeeActions } from "./use-employee-directory";

const PREVIEW_COUNT = 3;

/** Pilihan jatah WFH: tidak terbatas, angka per bulan yang sedang dipakai (bawaan 4), atau tanpa WFH */
function wfhChoices(current: WfhAllowance): WfhAllowance[] {
  const days = current.kind === "per_month" ? current.days : 4;
  return [{ kind: "unlimited" }, { kind: "per_month", days }, { kind: "none" }];
}

type BalanceTabProps = {
  employee: Employee;
  activity: ActivityEntry[];
  actions: EmployeeActions;
  onShowLog: () => void;
};

/** Tab saldo & WFH (Figma 13b): kartu saldo, saldo awal, jatah WFH, koreksi saldo, aktivitas terbaru. */
export function BalanceTab({ employee, activity, actions, onShowLog }: BalanceTabProps) {
  const recent = activity
    .filter((entry) => entry.employeeId === employee.id)
    .slice(0, PREVIEW_COUNT);

  return (
    <div className="flex flex-col gap-6 overflow-y-auto p-6">
      <BalanceMetrics balance={employee.balance} />

      <div className="flex flex-col gap-2">
        <p className="text-caption text-text-primary">Opening balance (for migration)</p>
        <p className="border-border text-body text-text-primary rounded-sm border px-3 py-2.5">
          {employee.openingBalance === null
            ? "Prorated automatically"
            : formatDays(employee.openingBalance)}
        </p>
        <p className="text-caption text-text-secondary">
          Used once when moving from old records. Later changes go through &quot;Adjust leave
          balance&quot;.
        </p>
      </div>

      <div role="group" aria-label="WFH allowance per month" className="flex flex-col gap-2">
        <p className="text-caption text-text-primary">WFH allowance per month</p>
        <div className="flex flex-wrap gap-2">
          {wfhChoices(employee.wfh).map((choice) => {
            const selected = wfhLabel(choice) === wfhLabel(employee.wfh);
            return (
              <ChoiceChip
                key={choice.kind}
                selected={selected}
                aria-pressed={selected}
                onClick={() => (selected ? null : actions.setWfh(employee, choice))}
              >
                {wfhLabel(choice)}
              </ChoiceChip>
            );
          })}
        </div>
      </div>

      <AdjustBalanceCard
        employee={employee}
        onAdjust={(values) => actions.adjust(employee, values)}
      />

      <section aria-label="Recent activity" className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="text-body text-text-primary">Activity log</h3>
          <button
            type="button"
            onClick={onShowLog}
            className="text-caption text-text-secondary hover:text-text-primary underline-offset-2 hover:underline"
          >
            View all
          </button>
        </div>
        <ActivityLog entries={recent} />
      </section>
    </div>
  );
}
