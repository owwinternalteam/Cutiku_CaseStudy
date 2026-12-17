import { ChevronRight, DoorOpen } from "lucide-react";
import Link from "next/link";
import { Panel } from "@/components/shared/panel";
import { PanelLink } from "@/components/shared/panel-link";
import { StatusBadge } from "@/components/shared/status-badge";
import { formatDateRange, formatDayMonth, formatDays } from "@/lib/format";
import { REQUEST_TYPE_LABEL } from "../constants";
import type { LeaveRequestSummary } from "../types";

function requestDates(request: LeaveRequestSummary) {
  const range = formatDateRange(request.startDate, request.endDate);
  // Figma 03: tanggal kirim hanya tampil untuk yang masih menunggu
  return request.status === "pending"
    ? `${range} · submitted ${formatDayMonth(request.submittedAt)}`
    : range;
}

/** Panel "Active requests" di beranda karyawan (K-01). Tiap baris menuju detail pengajuan. */
export function ActiveRequestsPanel({ requests }: { requests: LeaveRequestSummary[] }) {
  return (
    <Panel
      title="Active requests"
      icon={DoorOpen}
      actions={<PanelLink label="History" href="/riwayat" />}
      className="lg:flex-1"
    >
      {requests.length === 0 ? (
        <p className="text-body text-text-secondary px-3 py-8 text-center">
          You have no active requests.
        </p>
      ) : (
        <ul className="flex flex-col">
          {requests.map((request) => (
            <li
              key={request.id}
              className="border-border border-b last:border-b-0 has-[>a:hover]:border-transparent [&:has(+li>a:hover)]:border-transparent"
            >
              <Link
                href={`/riwayat/${request.id}`}
                className="hover:bg-surface-muted focus-visible:ring-ring flex items-center gap-3 rounded-sm px-3 py-3.5 transition-colors focus-visible:ring-2 focus-visible:outline-none"
              >
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <p className="text-body-lg text-text-primary truncate font-medium">
                    {REQUEST_TYPE_LABEL[request.type]} · {formatDays(request.days)}
                  </p>
                  <p className="text-caption text-text-secondary truncate">
                    {requestDates(request)}
                  </p>
                </div>
                <StatusBadge status={request.status} />
                <ChevronRight className="text-icon-secondary size-4 shrink-0" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
