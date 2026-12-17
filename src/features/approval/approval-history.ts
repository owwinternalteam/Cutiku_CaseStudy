import { formatDateTime, formatDayMonth, formatShortDate } from "@/lib/format";
import { DEFAULT_QUEUE_FILTER, matches, requestSummary } from "./approval-queue";
import type { DecidedRequest, DecisionOutcome } from "./types";

export const OUTCOME_LABEL: Record<DecisionOutcome, string> = {
  approved: "Approved",
  rejected: "Rejected",
  cancellation_approved: "Cancellation approved",
  cancellation_rejected: "Cancellation rejected",
};

export type HistoryFilter = Pick<
  typeof DEFAULT_QUEUE_FILTER,
  "type" | "team" | "date" | "range"
> & {
  decision: "all" | DecisionOutcome;
  sort: "newest" | "oldest";
};

export const DEFAULT_HISTORY_FILTER: HistoryFilter = {
  type: "all",
  team: "all",
  date: "any",
  range: null,
  decision: "all",
  sort: "newest",
};

const TIME = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" });

/** "WFH · 28 Dec 2026 · 1 day · decided 3 Dec, 12:00" */
export function decisionSummary(record: DecidedRequest): string {
  const at = record.decision.at;
  return `${requestSummary(record)} · decided ${formatDayMonth(at)}, ${TIME.format(at)}`;
}

/** Kalimat di kaki kartu: siapa, kapan, catatan, dan siapa yang diberi tahu (Figma 14, 14b, 14c) */
export function decisionLine(record: DecidedRequest): string {
  const { outcome, by, at, note, originallyApprovedAt } = record.decision;
  const name = record.employee.name.split(" ")[0] ?? record.employee.name;
  const who = `${OUTCOME_LABEL[outcome]} by ${by} · ${formatDateTime(at)}`;
  if (note) return `${who} — "${note}"`;
  if (originallyApprovedAt) {
    return `${who} — The leave was originally approved on ${formatShortDate(originallyApprovedAt)}. ${name} was notified.`;
  }
  return `${who} — No note added. ${name} was notified.`;
}

/** Keputusan yang cocok dengan filter, diurutkan dari waktu keputusan */
export function filterHistory(
  records: DecidedRequest[],
  filter: HistoryFilter,
  now: Date,
): DecidedRequest[] {
  const ctx = { now, overdueAfterWorkdays: 0, holidays: [] };
  return records
    .filter(
      (record) =>
        matches(record, { ...DEFAULT_QUEUE_FILTER, ...filter, sort: "nearest_start" }, ctx) &&
        (filter.decision === "all" || record.decision.outcome === filter.decision),
    )
    .sort((a, b) =>
      filter.sort === "newest"
        ? b.decision.at.getTime() - a.decision.at.getTime()
        : a.decision.at.getTime() - b.decision.at.getTime(),
    );
}

/** "39 decisions · 36 approved · 1 rejected · newest first" atau "Showing 1 of 39 decisions" */
export function historySummary(
  all: DecidedRequest[],
  shown: number,
  filter: HistoryFilter,
): string {
  const total = `${all.length} ${all.length === 1 ? "decision" : "decisions"}`;
  if (shown !== all.length) return `Showing ${shown} of ${total}`;
  const count = (outcome: DecisionOutcome) =>
    all.filter((record) => record.decision.outcome === outcome).length;
  const order = filter.sort === "newest" ? "newest first" : "oldest first";
  return `${total} · ${count("approved")} approved · ${count("rejected")} rejected · ${order}`;
}
