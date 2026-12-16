import { PersonAvatar } from "@/components/shared/person-avatar";
import { Pill } from "@/components/shared/pill";
import { cn } from "@/lib/utils";
import { isOverdue, requestSummary, submittedAgo, waitingDays } from "../approval-queue";
import type { ApprovalRequest } from "../types";

type QueueListProps = {
  requests: ApprovalRequest[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  ctx: { now: Date; overdueAfterDays: number };
};

function Badge({ request, ctx }: { request: ApprovalRequest; ctx: QueueListProps["ctx"] }) {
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

/** Kartu-kartu antrian di kiri. Kartu yang dibuka bergaris gelap (Figma 09). */
export function QueueList({ requests, selectedId, onSelect, ctx }: QueueListProps) {
  return (
    <ul aria-label="Requests" className="rounded-board bg-card flex flex-col gap-2 p-3">
      {requests.map((request) => {
        const selected = request.id === selectedId;
        return (
          <li key={request.id}>
            <button
              type="button"
              aria-current={selected || undefined}
              onClick={() => onSelect(request.id)}
              className={cn(
                "focus-visible:ring-ring flex w-full flex-col gap-3 rounded-md border p-3.5 text-left transition-colors focus-visible:ring-2 focus-visible:outline-none",
                selected ? "border-text-primary" : "border-border hover:bg-surface-muted",
              )}
            >
              <span className="flex items-center gap-3">
                <PersonAvatar name={request.employee.name} className="size-8 rounded-full" />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-body text-text-primary truncate">
                    {request.employee.name}
                  </span>
                  <span className="text-caption text-text-secondary">{request.employee.team}</span>
                </span>
                <Badge request={request} ctx={ctx} />
              </span>
              <span className="text-caption text-text-primary">{requestSummary(request)}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
