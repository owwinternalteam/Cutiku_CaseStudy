import { Search } from "lucide-react";
import { FilterBar } from "@/components/shared/filter-bar";
import { STATUS_LABEL, type EmployeeFilter } from "../employees";
import type { EmployeeStatus } from "../types";

const STATUSES: EmployeeStatus[] = ["active", "waiting", "inactive"];

type EmployeeFiltersProps = {
  value: EmployeeFilter;
  onChange: (value: EmployeeFilter) => void;
  teams: { name: string; count: number }[];
  statusCounts: Record<EmployeeStatus | "all", number>;
  shown: number;
};

/**
 * Cari nama/email (hanya menyaring tabel ini, beda dengan pencarian global ⌘K di baris atas),
 * filter tim dan status gaya solid (Figma 13, 13j, 13k), dan jumlah yang tampil.
 */
export function EmployeeFilters({
  value,
  onChange,
  teams,
  statusCounts,
  shown,
}: EmployeeFiltersProps) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <label className="rounded-control bg-surface-default text-body focus-within:ring-ring flex h-11 items-center gap-2 px-3 focus-within:ring-2 sm:w-60">
          <Search className="text-icon-secondary size-5" strokeWidth={2.25} aria-hidden />
          <input
            type="search"
            value={value.query}
            onChange={(event) => onChange({ ...value, query: event.target.value })}
            placeholder="Search name or email"
            aria-label="Search name or email"
            className="text-text-primary placeholder:text-text-placeholder min-w-0 flex-1 bg-transparent outline-none"
          />
        </label>
        <FilterBar
          label="Employee filters"
          variant="solid"
          value={{ team: value.team, status: value.status }}
          onChange={(next) =>
            onChange({
              ...value,
              team: next.team ?? "all",
              status: (next.status ?? "all") as EmployeeFilter["status"],
            })
          }
          filters={[
            {
              key: "team",
              label: "Team",
              description: 'Filters the "Team" column.',
              options: [
                { value: "all", label: "All teams", count: statusCounts.all },
                ...teams.map((team) => ({ value: team.name, label: team.name, count: team.count })),
              ],
            },
            {
              key: "status",
              label: "Status",
              description:
                'Filters the "Status" column. Inactive = deactivated, can no longer sign in.',
              options: [
                {
                  value: "all",
                  label: "All statuses",
                  chipLabel: "Status: All",
                  count: statusCounts.all,
                },
                ...STATUSES.map((status) => ({
                  value: status,
                  label: STATUS_LABEL[status],
                  count: statusCounts[status],
                })),
              ],
            },
          ]}
        />
      </div>
      <p className="text-caption text-text-secondary">
        Showing {shown} of {statusCounts.all}
      </p>
    </div>
  );
}
