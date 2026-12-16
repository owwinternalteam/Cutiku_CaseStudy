import Link from "next/link";
import type { RequestStatus } from "@/domain/request-status";
import { cn } from "@/lib/utils";

const BUTTON =
  "rounded-control border-border bg-card text-body flex h-11 items-center justify-center border px-4.5 font-medium";

type Action = { label: string; kind: "cancel" | "cancel-disabled" | "resubmit" };

// Tombol di kanan judul per status (Figma 06, 06d–06g)
const ACTION: Partial<Record<RequestStatus, Action>> = {
  pending: { label: "Cancel request", kind: "cancel" },
  approved: { label: "Request cancellation", kind: "cancel" },
  ongoing: { label: "Cancel request", kind: "cancel-disabled" },
  rejected: { label: "Resubmit", kind: "resubmit" },
};

/**
 * Aksi utama detail pengajuan. Pembatalan (K-08, Anton) belum tersambung:
 * tombolnya tampil nonaktif sampai ConfirmDialog + server action-nya siap.
 */
export function RequestDetailActions({ status }: { status: RequestStatus }) {
  const action = ACTION[status];
  if (!action) return null;
  if (action.kind === "resubmit") {
    return (
      <Link
        href="/pengajuan/baru"
        className={cn(BUTTON, "text-text-primary hover:bg-surface-muted transition-colors")}
      >
        {action.label}
      </Link>
    );
  }
  return (
    <button
      type="button"
      disabled
      title={action.kind === "cancel" ? "Coming soon" : undefined}
      className={cn(BUTTON, "text-destructive disabled:cursor-not-allowed disabled:opacity-50")}
    >
      {action.label}
    </button>
  );
}
