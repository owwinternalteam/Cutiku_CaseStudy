import type { SearchGroup } from "@/components/shared/app-shell";
import { formatDateRange } from "@/lib/format";
import { ABSENCE_KIND_LABEL } from "./constants";
import type { ApprovalQueue } from "./types";

/** Pengajuan yang menunggu di pencarian global (⌘K): membuka kartunya di antrian */
export function requestSearchGroup({ requests }: Pick<ApprovalQueue, "requests">): SearchGroup {
  return {
    label: "Pending requests",
    items: requests.map((request) => ({
      id: `request-${request.id}`,
      label: `${request.employee.name} · ${ABSENCE_KIND_LABEL[request.type]} · ${formatDateRange(request.start, request.end)}`,
      meta: request.kind === "request" ? "Pending" : "Cancellation request",
      keywords: request.employee.team,
      href: `/admin/antrian?request=${request.id}`,
    })),
  };
}
