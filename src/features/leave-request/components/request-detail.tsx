import { InfoNotice } from "@/components/shared/info-notice";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { getCancellationOption } from "@/domain/cancellation";
import { formatDateRange, formatDateTime } from "@/lib/format";
import { REQUEST_TYPE_LABEL } from "../constants";
import type { LeaveRequestDetail } from "../types";
import { BalanceImpactPanel } from "./balance-impact-panel";
import { RequestDetailActions } from "./request-detail-actions";
import { RequestDetailsPanel } from "./request-details-panel";
import { StatusHistoryPanel } from "./status-history-panel";

/** Isi halaman detail pengajuan (K-07). */
export function RequestDetail({ request }: { request: LeaveRequestDetail }) {
  const cancellation = getCancellationOption(request.status, request.startDate, new Date());
  return (
    <>
      <PageHeader
        back={{ label: "Back to history", href: "/riwayat" }}
        title={`${REQUEST_TYPE_LABEL[request.type]} · ${formatDateRange(request.startDate, request.endDate)}`}
        description={
          <>
            <StatusBadge status={request.status} />
            <span>Submitted {formatDateTime(request.submittedAt)}</span>
          </>
        }
        actions={
          <RequestDetailActions
            requestId={request.id}
            status={request.status}
            type={request.type}
            days={request.days}
            cancellation={cancellation}
          />
        }
      />
      {request.status === "cancellation_pending" ? (
        <InfoNotice title="Cancellation request sent">
          Your leave still applies until HR approves the cancellation. We&apos;ll notify you in-app
          and by email.
        </InfoNotice>
      ) : null}
      {cancellation === "contact_hr" ? (
        <InfoNotice>
          Your leave has started, so it can&apos;t be cancelled here. Contact HR.
        </InfoNotice>
      ) : null}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
        <div className="flex flex-col gap-4 lg:flex-1">
          {request.hrNote ? (
            <section className="bg-card rounded-board flex flex-col gap-2 px-5 py-4.5">
              <h2 className="text-caption text-text-secondary font-medium">
                HR note · {request.hrNote.author}
              </h2>
              <p className="text-body text-text-primary">{request.hrNote.text}</p>
            </section>
          ) : null}
          <RequestDetailsPanel request={request} />
        </div>
        <div className="flex flex-col gap-4 lg:w-104">
          <StatusHistoryPanel steps={request.steps} />
          <BalanceImpactPanel rows={request.balanceImpact} />
        </div>
      </div>
    </>
  );
}
