"use client";

import { ListChecks } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import type { FilterDefinition } from "@/components/shared/filter-bar";
import { Pill } from "@/components/shared/pill";
import {
  DEFAULT_QUEUE_FILTER,
  matches,
  queueSummary,
  requestSummary,
  workdaysLabel,
  type OverdueContext,
  type QueueFilter,
} from "../approval-queue";
import type { ApprovalQueue, ApprovalRequest } from "../types";
import { ApprovalTabs } from "./approval-tabs";
import { QueueBadge } from "./queue-badge";
import { RequestCard } from "./request-card";
import { RequestDecision } from "./request-decision";
import { RequestFilters } from "./request-filters";
import { RequestList } from "./request-list";
import { useApprovalQueue } from "./use-approval-queue";

const SORT_FILTER: FilterDefinition = {
  key: "sort",
  label: "Sort",
  description: "Orders requests in the queue.",
  highlightActive: false,
  options: [
    { value: "nearest_start", label: "Nearest start date", chipLabel: "Sort: Nearest start date" },
    { value: "longest_waiting", label: "Longest waiting first" },
    { value: "newest", label: "Newest submitted" },
  ],
};

/** Filter status antrian dengan jumlah per pilihan (Figma 09u) */
function statusFilter(requests: ApprovalRequest[], ctx: OverdueContext): FilterDefinition {
  const limit = workdaysLabel(ctx.overdueAfterWorkdays);
  const option = (value: QueueFilter["status"], label: string, chipLabel: string) => ({
    value,
    label,
    chipLabel,
    count: requests.filter((r) => matches(r, { ...DEFAULT_QUEUE_FILTER, status: value }, ctx))
      .length,
  });
  return {
    key: "status",
    label: "Status",
    description: "Filters by queue urgency.",
    options: [
      option("all", "All pending", "Status: All"),
      option("waiting", `Waiting ≤ ${limit}`, `Status: Waiting ≤ ${limit}`),
      option("overdue", `Waiting > ${limit}`, `Status: Waiting > ${limit}`),
      option("cancellation", "Cancellation requests", "Status: Cancellation"),
    ],
  };
}

type ApprovalQueuePageProps = {
  data: ApprovalQueue;
  teams: string[];
  initialFilter: QueueFilter;
  /** Dari `?request=` (pencarian global): kartu pengajuan ini yang terbuka */
  selectedRequestId: string | null;
};

/**
 * Isi halaman antrian approval (A-02 s/d A-05, frame Figma 09–09u):
 * daftar menunggu, kartu detail, setujui/tolak, permintaan batal, filter dan urutan.
 */
export function ApprovalQueuePage({
  data,
  teams,
  initialFilter,
  selectedRequestId,
}: ApprovalQueuePageProps) {
  const queue = useApprovalQueue(data, initialFilter, selectedRequestId);
  const empty = queue.requests.length === 0;

  return (
    <>
      <PageHeader
        title="Approval queue"
        description={queueSummary(queue.requests, queue.ctx)}
        actions={<ApprovalTabs current="queue" />}
      />
      {empty ? (
        <EmptyState
          icon={ListChecks}
          title="Queue is empty. All requests have been decided."
          description="New requests show up here with a count badge in the navigation."
          action={{ label: "Back to overview", href: "/admin" }}
        />
      ) : (
        <>
          <RequestFilters
            requests={queue.requests}
            teams={teams}
            value={queue.filter}
            onChange={queue.setFilter}
            ctx={queue.ctx}
            statusFilter={statusFilter(queue.requests, queue.ctx)}
            sortFilter={SORT_FILTER}
          />
          {queue.selected ? (
            <div className="flex flex-col gap-3 lg:flex-row lg:items-start">
              <div className="lg:w-80 lg:shrink-0">
                <RequestList
                  requests={queue.visible}
                  selectedId={queue.selected.id}
                  onSelect={queue.select}
                  badge={(request) => <QueueBadge request={request} ctx={queue.ctx} />}
                  summary={requestSummary}
                />
              </div>
              <RequestCard
                key={queue.selected.id}
                request={queue.selected}
                teamCapacityPercent={data.teamCapacityPercent}
                status={
                  <Pill tone="late">
                    {queue.selected.kind === "request" ? "Pending" : "Cancellation request"}
                  </Pill>
                }
                footer={
                  <RequestDecision
                    request={queue.selected}
                    onDecide={async (decision, note) => {
                      if (queue.selected) await queue.decide(queue.selected, decision, note);
                    }}
                  />
                }
              />
            </div>
          ) : (
            <EmptyState
              title="No requests match these filters."
              action={{ label: "Reset filter", onClick: queue.resetFilter }}
            />
          )}
        </>
      )}
    </>
  );
}
