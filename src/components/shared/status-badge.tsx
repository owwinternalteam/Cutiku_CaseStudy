import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import type { RequestStatus } from "@/domain/request-status";
import { cn } from "@/lib/utils";
import { Pill, type PillTone } from "./pill";

type StatusBadgeConfig = { label: string; tone: PillTone; hint: string };

// Warna dan teks mengikuti komponen "Tag / <status>" di Figma (layar 05 · Request history).
// `hint` (tooltip) belum ada di Figma: diturunkan dari tabel status di CONTEXT.md, perlu konfirmasi.
const STATUS_BADGE: Record<RequestStatus, StatusBadgeConfig> = {
  pending: {
    label: "Pending",
    tone: "late",
    hint: "Waiting for HR to review. Annual leave days are on hold until then.",
  },
  approved: {
    label: "Approved",
    tone: "approved",
    hint: "Approved by HR. Annual leave days are taken from the balance.",
  },
  rejected: {
    label: "Rejected",
    tone: "sick",
    hint: "Rejected by HR. Any held days are back in the balance.",
  },
  cancelled: {
    label: "Cancelled",
    tone: "cancelled",
    hint: "This request was cancelled. Any days are back in the balance.",
  },
  cancellation_pending: {
    label: "Cancellation pending",
    tone: "sick",
    hint: "Waiting for HR to approve the cancellation. The leave still stands until then.",
  },
  ongoing: { label: "On leave", tone: "wfh", hint: "Approved and happening now." },
  completed: { label: "Completed", tone: "completed", hint: "Approved and already over." },
};

type StatusBadgeProps = {
  status: RequestStatus;
  className?: string;
  /** Tooltip penjelasan status saat hover/fokus. Matikan di tempat yang sudah ada penjelasannya */
  showHint?: boolean;
};

/** Label status pengajuan, dipakai di beranda, riwayat, detail, dan kartu approval. */
export function StatusBadge({ status, className, showHint = true }: StatusBadgeProps) {
  const { label, tone, hint } = STATUS_BADGE[status];
  const badge = (
    <Pill tone={tone} className={cn("px-2.5 font-medium", className)}>
      {label}
    </Pill>
  );
  if (!showHint) return badge;

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span
          tabIndex={0}
          className="focus-visible:ring-ring inline-flex rounded-xs focus-visible:ring-2 focus-visible:outline-none"
        >
          {badge}
        </span>
      </TooltipTrigger>
      <TooltipContent>{hint}</TooltipContent>
    </Tooltip>
  );
}
