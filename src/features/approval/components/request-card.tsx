import type { ReactNode } from "react";
import { PersonAvatar } from "@/components/shared/person-avatar";
import { Pill } from "@/components/shared/pill";
import type { ApprovalRequest } from "../types";
import { DetailTiles } from "./detail-tiles";
import { ImpactBoxes } from "./impact-boxes";

const JOINED = new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric" });

const STATUS_TONE = {
  pending: "pending",
  approved: "approved",
  completed: "completed",
  rejected: "overdue",
} as const;
const STATUS_LABEL = {
  pending: "Pending",
  approved: "Approved",
  completed: "Completed",
  rejected: "Rejected",
};

type RequestCardProps = {
  request: ApprovalRequest;
  teamCapacityPercent: number;
  /** Label status di kanan atas: "Pending", "Cancellation request", atau keputusan */
  status: ReactNode;
  /** Tombol keputusan (antrian) atau catatan siapa yang memutuskan (riwayat) */
  footer: ReactNode;
  /** false kalau keputusan tidak mengubah saldo (ditolak) */
  balanceChanged?: boolean;
};

/** Kartu approval di kanan: siapa, apa, dampak ke saldo dan tim, alasan, dan keputusan. */
export function RequestCard({
  request,
  teamCapacityPercent,
  status,
  footer,
  balanceChanged = true,
}: RequestCardProps) {
  const { employee } = request;
  return (
    <section
      aria-label={`${employee.name}'s request`}
      className="rounded-board bg-card flex flex-1 flex-col gap-4 p-3 sm:p-4"
    >
      <header className="flex items-start gap-3">
        <PersonAvatar name={employee.name} className="rounded-full" />
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <h2 className="text-heading text-text-primary">{employee.name}</h2>
          <p className="text-caption text-text-secondary">
            {employee.team} · joined {JOINED.format(employee.joinDate)} · {employee.teamSize} people
            in team
          </p>
        </div>
        {status}
      </header>
      <DetailTiles request={request} />
      <ImpactBoxes
        request={request}
        teamCapacityPercent={teamCapacityPercent}
        balanceChanged={balanceChanged}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <p className="text-caption text-text-secondary">Reason</p>
          <p className="text-body text-text-primary">{request.reason}</p>
          {request.attachmentName ? (
            <p className="text-caption text-text-secondary">Attachment: {request.attachmentName}</p>
          ) : null}
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-caption text-text-secondary">
            {request.submittedAt.getFullYear()} recent history
          </p>
          <ul className="flex flex-col gap-2">
            {request.history.map((entry) => (
              <li key={entry.label} className="flex items-center justify-between gap-3">
                <span className="text-caption text-text-primary">{entry.label}</span>
                <Pill tone={STATUS_TONE[entry.status]}>{STATUS_LABEL[entry.status]}</Pill>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {footer}
    </section>
  );
}
