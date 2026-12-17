import Link from "next/link";
import type { ReactNode } from "react";
import { formatDateRange, formatDays } from "@/lib/format";
import { TYPE_LABEL } from "../company-calendar";
import type { CompanyAbsence, CompanyEmployee } from "../types";
import { PopoverCloseButton } from "./popover-close-button";

/** Kelas popover detail (Figma 10l: 340px, padding 12, radius 20, tanpa garis) */
export const DETAIL_POPOVER_CLASS = "w-85 rounded-md border-0 p-3 shadow-popover";

type AbsenceDetailProps = {
  absence: CompanyAbsence;
  employee: CompanyEmployee;
  approverName: string;
};

/** 1 → "1 workday", 3 → "3 workdays" */
function workdaysLabel(days: number): string {
  return `${days} ${days === 1 ? "workday" : "workdays"}`;
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="text-body flex items-start justify-between gap-3">
      <dt className="text-text-secondary shrink-0">{label}</dt>
      <dd className="text-text-primary text-right">{children}</dd>
    </div>
  );
}

const Divider = () => <div aria-hidden className="bg-border h-px" />;

/** Detail satu pengajuan di kalender: jenis, tanggal, status, alasan, saldo (Figma 10l, 10m). */
export function AbsenceDetail({ absence, employee, approverName }: AbsenceDetailProps) {
  const timed = absence.time ? ` · ${absence.time}` : "";
  return (
    <div className="flex flex-col gap-4">
      <header className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-0.5">
          <p className="text-heading text-text-primary truncate">{employee.name}</p>
          <p className="text-caption text-text-secondary truncate">
            {employee.team} · {employee.role}
          </p>
        </div>
        <PopoverCloseButton />
      </header>
      <Divider />
      <dl className="flex flex-col gap-2">
        <Row label="Type">{TYPE_LABEL[absence.type]}</Row>
        <Row label="Dates">
          {formatDateRange(absence.start, absence.end)} · {workdaysLabel(absence.workdays)}
          {timed}
        </Row>
        <Row label="Status">
          {absence.pending ? "Pending approval" : `Approved by ${approverName}`}
        </Row>
        <Row label="Reason">{absence.reason}</Row>
        <Row label="Balance after">{formatDays(absence.balanceAfter)} left</Row>
      </dl>
      <Divider />
      <footer className="flex items-center justify-between gap-3">
        <p className="text-caption text-text-secondary">Reason is visible to HR only.</p>
        <Link
          href={absence.pending ? "/admin/antrian" : "/admin/karyawan"}
          className="text-caption text-text-primary shrink-0 underline-offset-2 hover:underline"
        >
          {absence.pending ? "Open in approvals ›" : "Open employee ›"}
        </Link>
      </footer>
    </div>
  );
}
