import { DataTable } from "@/components/shared/data-table";
import { cn } from "@/lib/utils";
import { TYPE_LABEL, type TypeReportRow } from "../report";

const GRID = "grid grid-cols-[minmax(12rem,3fr)_1fr_1fr_1fr_1.5fr] items-center gap-4 px-4";
const COLUMNS = ["Leave type", "Requests", "Days", "Employees", "Share of days"];

/** Tabel rekap per jenis (Figma 14d) */
export function TypeReportTable({ rows }: { rows: TypeReportRow[] }) {
  return (
    <DataTable label="Leave per type" grid={GRID} columns={COLUMNS} tableClassName="min-w-180">
      {rows.map((row) => (
        <div
          key={row.type}
          role="row"
          className={cn(GRID, "border-border border-b py-4 last:border-b-0")}
        >
          <span role="rowheader" className="text-body text-text-primary">
            {TYPE_LABEL[row.type]}
          </span>
          <span role="cell" className="text-caption text-text-primary">
            {row.requests}
          </span>
          <span role="cell" className="text-caption text-text-primary">
            {row.days}
          </span>
          <span role="cell" className="text-caption text-text-primary">
            {row.employees}
          </span>
          <span
            role="cell"
            className={cn(
              "text-caption",
              row.share.endsWith("%") ? "text-text-primary" : "text-text-secondary",
            )}
          >
            {row.share}
          </span>
        </div>
      ))}
    </DataTable>
  );
}
