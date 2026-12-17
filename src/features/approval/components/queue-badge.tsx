import { Pill } from "@/components/shared/pill";
import { isOverdue, submittedAgo, waitingDays } from "../approval-queue";
import type { ApprovalRequest } from "../types";

type QueueBadgeProps = { request: ApprovalRequest; ctx: { now: Date; overdueAfterDays: number } };

/** Label kartu antrian: "Cancellation", "Waiting 4 days" (merah), atau "1 hour ago" */
export function QueueBadge({ request, ctx }: QueueBadgeProps) {
  if (request.kind === "cancellation") return <Pill tone="late">Cancellation</Pill>;
  if (isOverdue(request, ctx.now, ctx.overdueAfterDays)) {
    return <Pill tone="overdue">Waiting {waitingDays(request, ctx.now)} days</Pill>;
  }
  return (
    <span className="text-caption text-text-secondary shrink-0">
      {submittedAgo(request, ctx.now)}
    </span>
  );
}
