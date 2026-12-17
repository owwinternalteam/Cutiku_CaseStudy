import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { StatusBadge } from "@/components/shared/status-badge";
import { formatDateRange, formatDays, formatShortDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { REQUEST_TYPE_LABEL } from "../constants";
import type { LeaveRequestSummary } from "../types";

// Kolom Figma 05. Di HP hanya Jenis+Tanggal (bertumpuk), Status, dan panah.
const COLUMNS =
  "grid grid-cols-[1fr_auto_auto] items-center gap-3 md:grid-cols-[2fr_2.3fr_1.2fr_1.5fr_2fr_auto]";

/** Tabel riwayat pengajuan. Tiap baris menuju detail (K-07). */
export function RequestHistoryTable({ rows }: { rows: LeaveRequestSummary[] }) {
  return (
    <section aria-label="Requests" className="rounded-board bg-card p-3">
      <div
        aria-hidden
        className={cn(
          COLUMNS,
          "bg-surface-control text-caption text-text-secondary hidden rounded-lg px-4 py-3 font-medium md:grid",
        )}
      >
        <span>Type</span>
        <span>Date</span>
        <span>Duration</span>
        <span>Submitted</span>
        <span>Status</span>
        <span className="w-4" />
      </div>
      <ul className="flex flex-col">
        {rows.map((request) => (
          <li
            key={request.id}
            className="border-border border-b last:border-b-0 has-[>a:hover]:border-transparent [&:has(+li>a:hover)]:border-transparent"
          >
            <Link
              href={`/riwayat/${request.id}`}
              className={cn(
                COLUMNS,
                "text-body hover:bg-surface-muted focus-visible:ring-ring rounded-sm p-4 transition-colors focus-visible:ring-2 focus-visible:outline-none",
              )}
            >
              <span className="flex min-w-0 flex-col gap-1 md:contents">
                <span className="text-text-primary truncate font-medium">
                  {REQUEST_TYPE_LABEL[request.type]}
                </span>
                <span className="text-text-secondary md:text-text-primary text-caption md:text-body">
                  {formatDateRange(request.startDate, request.endDate)}
                  <span className="md:hidden"> · {formatDays(request.days)}</span>
                </span>
              </span>
              <span className="text-text-secondary hidden md:inline">
                {formatDays(request.days)}
              </span>
              <span className="text-text-secondary hidden md:inline">
                {formatShortDate(request.submittedAt)}
              </span>
              <span>
                <StatusBadge status={request.status} />
              </span>
              <ChevronRight className="text-icon-secondary size-4" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
