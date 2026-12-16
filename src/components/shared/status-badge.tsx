import type { RequestStatus } from "@/domain/request-status";
import { cn } from "@/lib/utils";
import { Pill, type PillTone } from "./pill";

// Warna dan teks mengikuti komponen "Tag / <status>" di Figma (layar 05 · Request history)
const STATUS_BADGE: Record<RequestStatus, { label: string; tone: PillTone }> = {
  pending: { label: "Pending", tone: "late" },
  approved: { label: "Approved", tone: "approved" },
  rejected: { label: "Rejected", tone: "sick" },
  cancelled: { label: "Cancelled", tone: "cancelled" },
  cancellation_pending: { label: "Cancellation pending", tone: "sick" },
  ongoing: { label: "On leave", tone: "wfh" },
  completed: { label: "Completed", tone: "completed" },
};

/** Teks status seperti di badge, untuk tempat lain (opsi filter, pengumuman) */
export function getStatusLabel(status: RequestStatus): string {
  return STATUS_BADGE[status].label;
}

type StatusBadgeProps = {
  status: RequestStatus;
  className?: string;
};

/** Label status pengajuan, dipakai di beranda, riwayat, detail, dan kartu approval. */
export function StatusBadge({ status, className }: StatusBadgeProps) {
  const { label, tone } = STATUS_BADGE[status];
  return (
    <Pill tone={tone} className={cn("px-2.5 font-medium", className)}>
      {label}
    </Pill>
  );
}
