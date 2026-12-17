import { REQUEST_TYPE_LABEL } from "@/features/leave-request";
import { formatDateRange } from "@/lib/format";
import {
  DEFAULT_QUEUE_FILTER,
  filterQueue,
  isOverdue,
  submittedAgo,
  waitingDays,
} from "./approval-queue";
import type { ApprovalQueue, ApprovalRequest, QueueItem, TodayOverview } from "./types";

/** Jumlah baris di panel "Next in queue" */
const NEXT_IN_QUEUE_SIZE = 3;

/** "Late arrival · 4 Dec 2026", atau "Cancellation · …" untuk permintaan batal */
function queueItemSubtitle(request: ApprovalRequest): string {
  const label = request.kind === "cancellation" ? "Cancellation" : REQUEST_TYPE_LABEL[request.type];
  return `${label} · ${formatDateRange(request.start, request.end)}`;
}

function toQueueItem(request: ApprovalRequest, queue: ApprovalQueue): QueueItem {
  const base = {
    id: request.id,
    name: request.employee.name,
    subtitle: queueItemSubtitle(request),
    ...(request.employee.avatarSrc ? { avatarSrc: request.employee.avatarSrc } : {}),
  };
  return isOverdue(request, queue)
    ? { ...base, overdueDays: waitingDays(request, queue.now) }
    : { ...base, submittedLabel: submittedAgo(request, queue.now) };
}

/**
 * Angka antrian dan panel "Next in queue" di dashboard admin (A-01), dihitung dari antrian
 * yang sama dengan halaman Approvals supaya angkanya selalu cocok.
 */
export function summarizeQueue(queue: ApprovalQueue): Pick<TodayOverview, "nextInQueue"> & {
  counts: Omit<TodayOverview["counts"], "outOfOffice">;
} {
  const { requests } = queue;
  return {
    counts: {
      queue: requests.length,
      overdue: requests.filter((r) => isOverdue(r, queue)).length,
      cancellation: requests.filter((r) => r.kind === "cancellation").length,
    },
    nextInQueue: filterQueue(requests, DEFAULT_QUEUE_FILTER, queue)
      .slice(0, NEXT_IN_QUEUE_SIZE)
      .map((r) => toQueueItem(r, queue)),
  };
}
