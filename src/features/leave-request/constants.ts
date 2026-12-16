import type { RequestStatus } from "@/domain/request-status";
import type { RequestType } from "./types";

export const REQUEST_TYPE_LABEL: Record<RequestType, string> = {
  annual: "Annual leave",
  sick: "Sick leave",
  special: "Special leave",
  maternity: "Maternity leave",
  unpaid: "Unpaid leave",
  late: "Late arrival",
  early_leave: "Early leave",
  wfh: "WFH",
};

/** Status yang masih "aktif" di beranda (K-01). */
export const ACTIVE_STATUSES: RequestStatus[] = [
  "pending",
  "approved",
  "ongoing",
  "cancellation_pending",
];

/** Baris per halaman di riwayat (Figma 05: "Showing 8 of 14 requests"). */
export const HISTORY_PAGE_SIZE = 8;
