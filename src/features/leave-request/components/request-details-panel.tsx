import { FileText, Paperclip } from "lucide-react";
import { Panel } from "@/components/shared/panel";
import { formatDateRange } from "@/lib/format";
import { REQUEST_TYPE_LABEL } from "../constants";
import type { LeaveRequestDetail } from "../types";
import { DetailRows } from "./detail-rows";

function workdays(days: number) {
  return `${days} ${days === 1 ? "workday" : "workdays"}`;
}

/** Kartu "Request details": jenis, tanggal, durasi, alasan, lampiran. */
export function RequestDetailsPanel({ request }: { request: LeaveRequestDetail }) {
  return (
    <Panel title="Request details" icon={FileText}>
      <DetailRows
        rows={[
          { label: "Type", value: REQUEST_TYPE_LABEL[request.type] },
          { label: "Date", value: formatDateRange(request.startDate, request.endDate) },
          { label: "Duration", value: `${workdays(request.days)} · ${request.durationNote}` },
          { label: "Reason", value: request.reason },
          {
            label: "Attachment",
            value: request.attachment ? (
              <a
                href={request.attachment.url}
                className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline"
              >
                <Paperclip className="text-icon-secondary size-4" aria-hidden />
                {request.attachment.name}
              </a>
            ) : (
              "—"
            ),
          },
        ]}
      />
    </Panel>
  );
}
