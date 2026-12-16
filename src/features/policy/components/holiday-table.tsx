import type { Holiday } from "../types";
import { HOLIDAY_GRID, HolidayRow } from "./holiday-row";
import { DataTable } from "@/components/shared/data-table";

const COLUMNS = ["Date", "Day", "Name", "Type", "Deduct annual leave"];

type HolidayTableProps = {
  holidays: Holiday[];
  employeeCount: number;
  highlightedId: string | null;
  /** Teks saat filter tidak menemukan tanggal */
  emptyMessage: string;
  onDeductionChange: (holiday: Holiday, deducts: boolean) => void;
  onDelete: (holiday: Holiday) => void;
};

/** Tabel tanggal libur satu tahun (Figma 12). */
export function HolidayTable({
  holidays,
  employeeCount,
  highlightedId,
  emptyMessage,
  onDeductionChange,
  onDelete,
}: HolidayTableProps) {
  return (
    <DataTable
      label="Holidays"
      grid={HOLIDAY_GRID}
      columns={COLUMNS}
      actionsLabel="Actions"
      tableClassName="min-w-220"
      {...(holidays.length === 0 ? { emptyMessage } : {})}
    >
      {holidays.map((holiday) => (
        <HolidayRow
          key={holiday.id}
          holiday={holiday}
          employeeCount={employeeCount}
          highlighted={holiday.id === highlightedId}
          onDeductionChange={(deducts) => onDeductionChange(holiday, deducts)}
          onDelete={() => onDelete(holiday)}
        />
      ))}
    </DataTable>
  );
}
