"use client";

import { useState } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import type { FilterDefinition } from "@/components/shared/filter-bar";
import { PageHeader } from "@/components/shared/page-header";
import { Pill, type PillTone } from "@/components/shared/pill";
import {
  decisionLine,
  decisionSummary,
  DEFAULT_HISTORY_FILTER,
  filterHistory,
  historySummary,
  OUTCOME_LABEL,
  type HistoryFilter,
} from "../approval-history";
import type { ApprovalHistory, DecidedRequest, DecisionOutcome } from "../types";
import { ApprovalTabs } from "./approval-tabs";
import { RequestCard } from "./request-card";
import { RequestFilters } from "./request-filters";
import { RequestList } from "./request-list";

const OUTCOME_TONE: Record<DecisionOutcome, PillTone> = {
  approved: "approved",
  rejected: "overdue",
  cancellation_approved: "approved",
  cancellation_rejected: "overdue",
};

const SORT_FILTER: FilterDefinition = {
  key: "sort",
  label: "Sort",
  description: "Orders decisions in the list.",
  highlightActive: false,
  options: [
    { value: "newest", label: "Newest decision", chipLabel: "Sort: Newest decision" },
    { value: "oldest", label: "Oldest decision" },
  ],
};

function decisionFilter(records: DecidedRequest[]): FilterDefinition {
  const option = (value: HistoryFilter["decision"], label: string) => ({
    value,
    label,
    count: records.filter((r) => value === "all" || r.decision.outcome === value).length,
  });
  return {
    key: "decision",
    label: "Decision",
    description: "Filters by decision outcome.",
    options: [
      { ...option("all", "All decisions"), chipLabel: "Decision: All" },
      ...(Object.keys(OUTCOME_LABEL) as DecisionOutcome[]).map((outcome) =>
        option(outcome, OUTCOME_LABEL[outcome]),
      ),
    ],
  };
}

const OutcomePill = ({ record }: { record: DecidedRequest }) => (
  <Pill tone={OUTCOME_TONE[record.decision.outcome]}>{OUTCOME_LABEL[record.decision.outcome]}</Pill>
);

type ApprovalHistoryPageProps = { data: ApprovalHistory; teams: string[] };

/** Riwayat keputusan approval (frame Figma 14–14d): daftar, detail, dan filter keputusan. */
export function ApprovalHistoryPage({ data, teams }: ApprovalHistoryPageProps) {
  const [filter, setFilter] = useState<HistoryFilter>(DEFAULT_HISTORY_FILTER);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const visible = filterHistory(data.decisions, filter, data.now);
  const selected = visible.find((r) => r.id === selectedId) ?? visible[0] ?? null;

  return (
    <>
      <PageHeader
        title="Approval history"
        description={historySummary(data.decisions, visible.length, filter)}
        actions={<ApprovalTabs current="history" />}
      />
      <RequestFilters
        requests={data.decisions}
        teams={teams}
        value={filter}
        onChange={setFilter}
        ctx={{ now: data.now, overdueAfterWorkdays: 0, holidays: [] }}
        statusFilter={decisionFilter(data.decisions)}
        sortFilter={SORT_FILTER}
      />
      {selected ? (
        <div className="flex flex-col gap-3 lg:flex-row lg:items-start">
          <div className="lg:w-80 lg:shrink-0">
            <RequestList
              requests={visible}
              selectedId={selected.id}
              onSelect={setSelectedId}
              badge={(record) => <OutcomePill record={record} />}
              summary={decisionSummary}
            />
          </div>
          <RequestCard
            key={selected.id}
            request={selected}
            teamCapacityPercent={data.teamCapacityPercent}
            status={<OutcomePill record={selected} />}
            balanceChanged={OUTCOME_TONE[selected.decision.outcome] === "approved"}
            footer={
              <p className="border-border text-caption text-text-secondary border-t pt-4">
                {decisionLine(selected)}
              </p>
            }
          />
        </div>
      ) : (
        <EmptyState
          title="No decisions match these filters."
          action={{ label: "Reset filter", onClick: () => setFilter(DEFAULT_HISTORY_FILTER) }}
        />
      )}
    </>
  );
}
