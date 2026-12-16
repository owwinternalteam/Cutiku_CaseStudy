import { getStatusLabel } from "@/components/shared/status-badge";
import type { FilterDefinition } from "@/components/shared/filter-bar";
import type { RequestStatus } from "@/domain/request-status";
import type { TYPE_FILTER_GROUPS } from "./history-filter";
import { ALL, countByStatus } from "./history-filter";
import type { LeaveRequestSummary } from "./types";

// Urutan dan teks opsi mengikuti dropdown Figma 05c–05e.
const STATUS_ORDER: RequestStatus[] = [
  "pending",
  "cancellation_pending",
  "approved",
  "ongoing",
  "completed",
  "rejected",
  "cancelled",
];

const TYPE_OPTION_LABEL: Record<keyof typeof TYPE_FILTER_GROUPS, string> = {
  annual: "Annual leave",
  sick: "Sick leave",
  special: "Special leave",
  maternity: "Maternity leave",
  unpaid: "Unpaid leave",
  late: "Late arrival / early leave",
  wfh: "WFH",
};

/**
 * Tiga filter riwayat. `forCounts` = pengajuan yang sudah disaring jenis dan tahun,
 * untuk angka di menu status ("Approved (1)"). "On leave" hanya muncul kalau ada.
 */
export function buildHistoryFilters(
  forCounts: LeaveRequestSummary[],
  years: number[],
): FilterDefinition[] {
  const counts = countByStatus(forCounts);
  const statuses = STATUS_ORDER.filter((s) => s !== "ongoing" || counts.has(s));
  return [
    {
      key: "status",
      label: "Status",
      options: [
        { value: ALL, label: "All statuses", count: forCounts.length },
        ...statuses.map((s) => ({ value: s, label: getStatusLabel(s), count: counts.get(s) ?? 0 })),
      ],
    },
    {
      key: "type",
      label: "Type",
      options: [
        { value: ALL, label: "All types" },
        ...Object.entries(TYPE_OPTION_LABEL).map(([value, label]) => ({ value, label })),
      ],
    },
    {
      key: "year",
      label: "Year",
      options: years.map((y) => ({ value: String(y), label: `Year ${y}` })),
    },
  ];
}
