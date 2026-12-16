"use client";

import { ListChecks } from "lucide-react";
import Link from "next/link";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { buttonVariants } from "@/components/ui/button";
import { queueSummary, type QueueFilter } from "../approval-queue";
import type { ApprovalQueue } from "../types";
import { QueueFilters } from "./queue-filters";
import { QueueList } from "./queue-list";
import { RequestCard } from "./request-card";
import { useApprovalQueue } from "./use-approval-queue";

type ApprovalQueuePageProps = {
  data: ApprovalQueue;
  teams: string[];
  initialFilter: QueueFilter;
};

/**
 * Isi halaman antrian approval (A-02 s/d A-05, frame Figma 09–09u):
 * daftar menunggu, kartu detail, setujui/tolak, permintaan batal, filter dan urutan.
 */
export function ApprovalQueuePage({ data, teams, initialFilter }: ApprovalQueuePageProps) {
  const queue = useApprovalQueue(data, initialFilter);
  const empty = queue.requests.length === 0;

  return (
    <>
      <PageHeader
        title="Approval queue"
        description={queueSummary(queue.requests, queue.ctx)}
        actions={
          <Link href="/admin/antrian/riwayat" className={buttonVariants({ variant: "outline" })}>
            Approval history
          </Link>
        }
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
          <QueueFilters
            requests={queue.requests}
            teams={teams}
            value={queue.filter}
            onChange={queue.setFilter}
            ctx={queue.ctx}
          />
          {queue.selected ? (
            <div className="flex flex-col gap-3 lg:flex-row lg:items-start">
              <div className="lg:w-80 lg:shrink-0">
                <QueueList
                  requests={queue.visible}
                  selectedId={queue.selected.id}
                  onSelect={queue.select}
                  ctx={queue.ctx}
                />
              </div>
              <RequestCard
                key={queue.selected.id}
                request={queue.selected}
                teamCapacityPercent={data.teamCapacityPercent}
                onDecide={(decision) => queue.selected && queue.decide(queue.selected, decision)}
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
