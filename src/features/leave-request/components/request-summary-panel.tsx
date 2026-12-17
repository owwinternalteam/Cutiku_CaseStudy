import { ArrowRight, CircleAlert, MessageSquareText } from "lucide-react";
import type { ReactNode } from "react";
import { Panel } from "@/components/shared/panel";
import { cn } from "@/lib/utils";
import type { RequestSummary, SummaryAlert } from "../request-summary";
import { DetailRows } from "./detail-rows";

const ALERT_CLASS: Record<SummaryAlert["tone"], string> = {
  warning: "border-surface-warning-soft bg-(image:--gradient-alert-warning)",
  danger: "border-surface-danger-line bg-surface-danger-wash",
};

function SummaryAlertBox({ alert }: { alert: SummaryAlert }) {
  return (
    <div
      role={alert.tone === "danger" ? "alert" : "status"}
      className={cn("rounded-banner flex items-start gap-3 border p-3", ALERT_CLASS[alert.tone])}
    >
      <span className="bg-card flex size-8 shrink-0 items-center justify-center rounded-full">
        <CircleAlert className="text-icon-primary size-4" aria-hidden />
      </span>
      <div className="flex flex-col gap-0.5">
        <p
          className={cn(
            "text-body font-medium",
            alert.tone === "danger" ? "text-destructive" : "text-text-primary",
          )}
        >
          {alert.title}
        </p>
        <p className="text-caption text-text-secondary">{alert.message}</p>
      </div>
    </div>
  );
}

type RequestSummaryPanelProps = {
  summary: RequestSummary;
  /** Tombol Submit dan Cancel dari form, ditaruh di bawah peringatan */
  actions?: ReactNode;
};

/** Kolom ringkasan di form pengajuan (K-04, Figma 04–04n): saldo sesudah, rincian, peringatan. */
export function RequestSummaryPanel({ summary, actions }: RequestSummaryPanelProps) {
  const { hero } = summary;
  return (
    <div className="flex flex-col gap-2">
      <Panel title="Summary" icon={MessageSquareText} className="gap-4">
        <div className="rounded-banner shadow-glass flex flex-col items-center gap-1 bg-(image:--gradient-summary-balance) px-4 py-5 text-center">
          <p className="text-caption text-text-inverse">{hero.label}</p>
          <p className="text-display text-text-inverse" aria-live="polite">
            {hero.value}
          </p>
          {hero.from ? (
            <p className="text-caption text-text-inverse bg-surface-glass-subtle flex items-center gap-1 rounded-full px-2.5 py-0.5">
              <span className="opacity-70">{hero.from}</span>
              <ArrowRight className="size-3" aria-label="to" />
              <span>{hero.to}</span>
            </p>
          ) : null}
        </div>
        <DetailRows
          rows={summary.rows.map((row) => ({
            label: row.label,
            value: row.value,
            ...(row.tone === "danger" ? { valueClassName: "text-destructive" } : {}),
          }))}
        />
        <p className="text-caption text-text-secondary px-2">{summary.note}</p>
      </Panel>
      {summary.alerts.map((alert) => (
        <SummaryAlertBox key={alert.title} alert={alert} />
      ))}
      {actions}
    </div>
  );
}
