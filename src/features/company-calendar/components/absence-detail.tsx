import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { PersonAvatar } from "@/components/shared/person-avatar";
import { Pill } from "@/components/shared/pill";
import { formatDateRange, formatDays } from "@/lib/format";
import { TYPE_LABEL, TYPE_TONE } from "../company-calendar";
import type { CompanyAbsence, CompanyEmployee } from "../types";

type AbsenceDetailProps = {
  absence: CompanyAbsence;
  employee: CompanyEmployee;
  approverName: string;
  /** Tombol kembali ke daftar hari itu (Figma 10m) */
  onBack?: () => void;
};

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <dt className="text-caption text-text-secondary shrink-0">{label}</dt>
      <dd className="text-body text-text-primary text-right">{children}</dd>
    </div>
  );
}

/** Detail satu pengajuan di kalender: jenis, tanggal, status, alasan, saldo (Figma 10l). */
export function AbsenceDetail({ absence, employee, approverName, onBack }: AbsenceDetailProps) {
  const timed = absence.time ? ` · ${absence.time}` : "";
  return (
    <div className="flex w-80 flex-col gap-4">
      {onBack ? (
        <button
          type="button"
          onClick={onBack}
          className="text-caption text-text-secondary hover:text-text-primary flex items-center gap-1 self-start"
        >
          <ChevronLeft className="size-4" aria-hidden />
          Back to day
        </button>
      ) : null}
      <div className="flex items-center gap-3">
        <PersonAvatar name={employee.name} />
        <div className="flex min-w-0 flex-col">
          <p className="text-body-lg text-text-primary truncate font-medium">{employee.name}</p>
          <p className="text-caption text-text-secondary truncate">
            {employee.team} · {employee.role}
          </p>
        </div>
      </div>
      <dl className="flex flex-col gap-2.5">
        <Row label="Type">
          <Pill tone={absence.pending ? "pending" : TYPE_TONE[absence.type]}>
            {TYPE_LABEL[absence.type]}
          </Pill>
        </Row>
        <Row label="Dates">
          {formatDateRange(absence.start, absence.end)} · {formatDays(absence.workdays)}
          {timed}
        </Row>
        <Row label="Status">
          {absence.pending ? "Pending approval" : `Approved by ${approverName}`}
        </Row>
        <Row label="Reason">{absence.reason}</Row>
        <Row label="Balance after">{formatDays(absence.balanceAfter)} left</Row>
      </dl>
      <div className="border-surface-divider flex items-center justify-between gap-3 border-t pt-3">
        <p className="text-caption text-text-secondary">Reason is visible to HR only.</p>
        <Link
          href={absence.pending ? "/admin/antrian" : "/admin/karyawan"}
          className="text-body text-text-primary flex items-center gap-0.5 font-medium hover:underline"
        >
          {absence.pending ? "Open in approvals" : "Open employee"}
          <ChevronRight className="size-4" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
