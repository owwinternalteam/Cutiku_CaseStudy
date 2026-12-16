import { PersonAvatar } from "@/components/shared/person-avatar";
import { Pill } from "@/components/shared/pill";
import type { ApprovalRequest } from "../types";
import { DetailTiles } from "./detail-tiles";
import { ImpactBoxes } from "./impact-boxes";
import { RequestDecision } from "./request-decision";
import type { Decision } from "./use-approval-queue";

const JOINED = new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric" });

const STATUS_TONE = { approved: "approved", completed: "completed", rejected: "overdue" } as const;
const STATUS_LABEL = { approved: "Approved", completed: "Completed", rejected: "Rejected" };

type RequestCardProps = {
  request: ApprovalRequest;
  teamCapacityPercent: number;
  onDecide: (decision: Decision) => void;
};

/** Kartu approval di kanan: siapa, apa, dampak ke saldo dan tim, alasan, dan keputusan. */
export function RequestCard({ request, teamCapacityPercent, onDecide }: RequestCardProps) {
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
        <Pill tone="late">{request.kind === "request" ? "Pending" : "Cancellation request"}</Pill>
      </header>
      <DetailTiles request={request} />
      <ImpactBoxes request={request} teamCapacityPercent={teamCapacityPercent} />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <p className="text-caption text-text-secondary">Reason</p>
          <p className="text-body text-text-primary">{request.reason}</p>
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
      <RequestDecision request={request} onDecide={onDecide} />
    </section>
  );
}
