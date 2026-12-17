import { PersonAvatar } from "@/components/shared/person-avatar";
import { Pill, type PillTone } from "@/components/shared/pill";
import { formatDays, formatShortDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { STATUS_LABEL, wfhLabel } from "../employees";
import type { Employee, EmployeeStatus } from "../types";

/** Lebar kolom mengikuti Figma (256 / 130 / 120 / 150 / 140 / 140). Dipakai header dan baris. */
export const EMPLOYEE_GRID =
  "grid grid-cols-[minmax(14rem,2fr)_1fr_1fr_1.2fr_1.1fr_1.1fr] items-center gap-4 px-4";

const STATUS_TONE: Record<EmployeeStatus, PillTone> = {
  active: "approved",
  waiting: "late",
  inactive: "cancelled",
};

type EmployeeRowProps = {
  employee: Employee;
  status: EmployeeStatus;
  /** "2 pending" atau "locked until 5 Jan" */
  leaveNote: string | null;
  onOpen: () => void;
  /** Disorot setelah ditambahkan (Figma 13d) */
  highlighted?: boolean;
};

/** Satu karyawan: nama + email, tim, tanggal gabung, sisa cuti, jatah WFH, status. Klik untuk detail. */
export function EmployeeRow({
  employee,
  status,
  leaveNote,
  onOpen,
  highlighted = false,
}: EmployeeRowProps) {
  const inactive = status === "inactive";
  return (
    <div
      role="row"
      data-highlighted={highlighted || undefined}
      className={cn(
        EMPLOYEE_GRID,
        // Seperti PersonRow: saat di-hover baris abu-abu membulat, garisnya dan garis baris di atasnya hilang
        "border-border hover:bg-surface-muted relative border-b py-3.5 transition-colors duration-200 last:border-b-0 hover:rounded-sm hover:border-transparent [&:has(+[data-highlighted])]:border-transparent [&:has(+[role=row]:hover)]:border-transparent",
        highlighted && "bg-surface-info-soft rounded-sm border-transparent",
      )}
    >
      <span role="rowheader" className="flex min-w-0 items-center gap-3">
        <PersonAvatar name={employee.name} className="size-8 rounded-full" />
        <span className="flex min-w-0 flex-col">
          {/* Tombol menutupi seluruh baris, jadi baris bisa diklik di mana saja */}
          <button
            type="button"
            onClick={onOpen}
            className="text-body text-text-primary focus-visible:ring-ring truncate text-left after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:rounded-sm focus-visible:after:ring-2"
          >
            {employee.name}
          </button>
          <span className="text-caption text-text-secondary truncate">{employee.email}</span>
        </span>
      </span>
      <span role="cell" className="text-caption text-text-secondary">
        {employee.team}
      </span>
      <span role="cell" className="text-caption text-text-secondary">
        {formatShortDate(employee.joinDate)}
      </span>
      <span role="cell" className="flex flex-col">
        <span className="text-body text-text-primary">
          {inactive ? "—" : formatDays(employee.balance.available)}
        </span>
        {leaveNote && !inactive ? (
          <span className="text-caption text-text-secondary">{leaveNote}</span>
        ) : null}
      </span>
      <span role="cell" className="text-caption text-text-secondary">
        {inactive ? "—" : wfhLabel(employee.wfh)}
      </span>
      <span role="cell" className="flex">
        <Pill tone={STATUS_TONE[status]}>{STATUS_LABEL[status]}</Pill>
      </span>
    </div>
  );
}
