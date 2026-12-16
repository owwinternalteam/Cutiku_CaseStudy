import { DataTable } from "@/components/shared/data-table";
import { PersonAvatar } from "@/components/shared/person-avatar";
import { formatDays } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { EmployeeReportRow } from "../report";

const GRID =
  "grid grid-cols-[minmax(14rem,3fr)_repeat(6,minmax(3.5rem,1fr))_1.2fr] items-center gap-4 px-4";
const COLUMNS = [
  "Employee",
  "Annual",
  "Sick",
  "Special",
  "Unpaid",
  "Late / early",
  "WFH",
  "Balance left",
];
const NUMBER_KEYS = ["annual", "sick", "special", "unpaid", "late", "wfh"] as const;

/** Angka 0 abu-abu, cuti tanpa gaji merah (perlu dicek payroll) */
function numberTone(key: (typeof NUMBER_KEYS)[number], value: number): string {
  if (value === 0) return "text-text-secondary";
  return key === "unpaid" ? "text-destructive" : "text-text-primary";
}

/** Tabel rekap per karyawan (Figma 14) */
export function EmployeeReportTable({ rows }: { rows: EmployeeReportRow[] }) {
  return (
    <DataTable label="Leave per employee" grid={GRID} columns={COLUMNS} tableClassName="min-w-220">
      {rows.map((row) => (
        <div
          key={row.employee.id}
          role="row"
          className={cn(GRID, "border-border border-b py-3.5 last:border-b-0")}
        >
          <span role="rowheader" className="flex min-w-0 items-center gap-3">
            <PersonAvatar name={row.employee.name} className="size-8 rounded-full" />
            <span className="flex min-w-0 flex-col">
              <span className="text-body text-text-primary truncate">{row.employee.name}</span>
              <span className="text-caption text-text-secondary">{row.employee.team}</span>
            </span>
          </span>
          {NUMBER_KEYS.map((key) => (
            <span key={key} role="cell" className={cn("text-caption", numberTone(key, row[key]))}>
              {row[key]}
            </span>
          ))}
          <span role="cell" className="text-body text-text-primary">
            {formatDays(row.employee.balanceLeft)}
          </span>
        </div>
      ))}
    </DataTable>
  );
}
