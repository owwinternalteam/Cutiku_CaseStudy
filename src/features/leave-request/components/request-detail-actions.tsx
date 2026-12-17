"use client";

import Link from "next/link";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import type { CancellationOption } from "@/domain/cancellation";
import type { RequestStatus } from "@/domain/request-status";
import { formatDays } from "@/lib/format";
import { toast } from "@/lib/toast";
import { cn } from "@/lib/utils";
import { cancelLeaveRequestAction } from "../actions";
import type { RequestType } from "../types";

const BUTTON =
  "rounded-control border-border bg-card text-body flex h-11 items-center justify-center border px-4.5 font-medium";
const CANCEL_BUTTON = cn(BUTTON, "text-destructive hover:bg-surface-muted transition-colors");

type RequestDetailActionsProps = {
  requestId: string;
  status: RequestStatus;
  type: RequestType;
  days: number;
  /** Dari `getCancellationOption`, dihitung di server dengan tanggal hari ini */
  cancellation: CancellationOption | null;
};

/** Aksi utama detail pengajuan (Figma 06, 06d–06g): batal, minta pembatalan, atau ajukan ulang. */
export function RequestDetailActions({
  requestId,
  status,
  type,
  days,
  cancellation,
}: RequestDetailActionsProps) {
  async function submit(reason: string) {
    const result = await cancelLeaveRequestAction({ requestId, reason });
    if (result.ok) toast.success(result.message);
    else toast.error(result.message);
  }

  if (status === "rejected") {
    return (
      <Link
        href="/pengajuan/baru"
        className={cn(BUTTON, "text-text-primary hover:bg-surface-muted transition-colors")}
      >
        Resubmit
      </Link>
    );
  }
  if (cancellation === "cancel") {
    return (
      <ConfirmDialog
        trigger={
          <button type="button" className={CANCEL_BUTTON}>
            Cancel request
          </button>
        }
        title="Cancel this request?"
        description={
          type === "annual"
            ? `${formatDays(days)} will return to your balance.`
            : "Your request will be withdrawn and HR won't need to review it."
        }
        confirmLabel="Yes, cancel"
        cancelLabel="Go back"
        tone="danger"
        onConfirm={submit}
      />
    );
  }
  if (cancellation === "request_cancellation") {
    return (
      <ConfirmDialog
        trigger={
          <button type="button" className={CANCEL_BUTTON}>
            Request cancellation
          </button>
        }
        title="Request cancellation from HR?"
        description="Your leave still applies until HR approves the cancellation."
        confirmLabel="Send request"
        cancelLabel="Go back"
        reasonField={{
          label: "Cancellation reason",
          placeholder: "Optional. For example: family event postponed",
        }}
        onConfirm={submit}
      />
    );
  }
  if (cancellation === "contact_hr") {
    return (
      <button
        type="button"
        disabled
        className={cn(BUTTON, "text-destructive disabled:cursor-not-allowed disabled:opacity-50")}
      >
        Cancel request
      </button>
    );
  }
  return null;
}
