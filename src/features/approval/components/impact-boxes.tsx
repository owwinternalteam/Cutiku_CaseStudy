import { ArrowRight } from "lucide-react";
import { getInitials } from "@/components/shared/person-avatar";
import { formatDays } from "@/lib/format";
import { cn } from "@/lib/utils";
import { balanceChange, deductsAnnual } from "../approval-queue";
import type { ApprovalRequest } from "../types";
import { getTeamCapacity } from "@/domain/team-capacity";

const BOX = "border-border flex flex-1 flex-col gap-3 rounded-md border p-4";

function BalanceBox({ request, changed }: { request: ApprovalRequest; changed: boolean }) {
  if (!deductsAnnual(request.type) || !changed) {
    return (
      <div className={BOX}>
        <h3 className="text-body text-text-primary">Annual leave balance</h3>
        <p className="text-caption text-text-secondary">
          {changed
            ? "This type doesn't change the annual balance"
            : "The request was rejected, so the annual balance didn't change"}{" "}
          ({formatDays(request.availableBalance)} available).
        </p>
      </div>
    );
  }
  const { before, after } = balanceChange(request);
  return (
    <div className={BOX}>
      <h3 className="text-body text-text-primary">Annual leave balance</h3>
      <div className="flex items-end gap-4">
        <p className="flex flex-col gap-1">
          <span className="text-caption text-text-secondary">Before</span>
          <span className="text-number text-text-primary">{formatDays(before)}</span>
        </p>
        <ArrowRight className="text-icon-secondary mb-2 size-4" aria-label="to" />
        <p className="flex flex-col gap-1">
          <span className="text-caption text-text-secondary">After</span>
          <span className="text-number text-text-primary">{formatDays(after)}</span>
        </p>
      </div>
      <p className="text-caption text-text-secondary">
        {request.kind === "request"
          ? "Held days already counted in employee balance."
          : `Approving cancellation restores ${formatDays(request.days)} to annual balance.`}
      </p>
    </div>
  );
}

function TeammatesBox({ request, capacity }: { request: ApprovalRequest; capacity: number }) {
  const others = request.teammatesOff.length;
  const { off, percent, atLimit } = getTeamCapacity(others, request.employee.teamSize, capacity);
  return (
    <div className={BOX}>
      <h3 className="text-body text-text-primary">Teammates off on the same dates</h3>
      {others === 0 ? (
        <p className="text-caption text-text-secondary">Nobody else on this team is off then.</p>
      ) : (
        <>
          <p className="text-caption text-text-secondary">
            {others} other {others === 1 ? "person" : "people"} on this team{" "}
            {others === 1 ? "is" : "are"} off on the same dates.
          </p>
          <p className="text-caption text-text-primary flex items-center gap-2">
            <span aria-hidden className="flex -space-x-1.5">
              {request.teammatesOff.slice(0, 2).map((name) => (
                <span
                  key={name}
                  className="bg-surface-neutral text-text-secondary border-card text-caption flex size-6 items-center justify-center rounded-full border"
                >
                  {getInitials(name.split(" (")[0] ?? name)}
                </span>
              ))}
            </span>
            {request.teammatesOff.join(", ")}
          </p>
        </>
      )}
      <div className="flex items-center gap-3">
        <span className="bg-surface-muted h-1.5 flex-1 overflow-hidden rounded-full">
          <span
            className={cn(
              "block h-full rounded-full",
              atLimit ? "bg-(image:--gradient-kind-late)" : "bg-status-approved",
            )}
            style={{ width: `${Math.min(percent, 100)}%` }}
          />
        </span>
        <span className="text-caption text-text-primary shrink-0">
          {off} of {request.employee.teamSize} off · {percent}%
        </span>
      </div>
    </div>
  );
}

type ImpactBoxesProps = {
  request: ApprovalRequest;
  teamCapacityPercent: number;
  /** false untuk keputusan yang ditolak di riwayat: saldo tidak berubah */
  balanceChanged?: boolean;
};

/** Dampak keputusan: saldo sebelum/sesudah dan rekan tim yang off (Figma 09, 09d). */
export function ImpactBoxes({
  request,
  teamCapacityPercent,
  balanceChanged = true,
}: ImpactBoxesProps) {
  return (
    <div className="flex flex-col gap-2 lg:flex-row">
      <BalanceBox request={request} changed={balanceChanged} />
      <TeammatesBox request={request} capacity={teamCapacityPercent} />
    </div>
  );
}
