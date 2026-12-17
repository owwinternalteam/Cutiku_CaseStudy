"use client";

import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Button } from "@/components/ui/button";
import { formatDateRange, formatDays } from "@/lib/format";
import { REQUEST_TYPE_LABEL } from "@/features/leave-request";
import { balanceChange, deductsAnnual, isPermit } from "../approval-queue";
import type { ApprovalRequest } from "../types";
import type { Decision } from "./use-approval-queue";

type RequestDecisionProps = {
  request: ApprovalRequest;
  onDecide: (decision: Decision, note: string) => Promise<void> | void;
};

const firstName = (request: ApprovalRequest) =>
  request.employee.name.split(" ")[0] ?? request.employee.name;

/** Dialog setujui/tolak pengajuan (Figma 09b, 09c) */
function RequestButtons({ request, onDecide }: RequestDecisionProps) {
  const name = firstName(request);
  const dates = formatDateRange(request.start, request.end);
  const balance = deductsAnnual(request.type)
    ? ` Balance after approval: ${formatDays(balanceChange(request).after)}.`
    : "";
  return (
    <>
      <ConfirmDialog
        trigger={<Button variant="outline">Reject</Button>}
        title={`Reject ${name}'s request?`}
        description={
          deductsAnnual(request.type)
            ? `The ${formatDays(request.days)} held will be returned to ${name}'s balance.`
            : `${name} will be told the request was rejected.`
        }
        confirmLabel="Reject request"
        tone="danger"
        reasonField={{
          label: "Rejection reason",
          placeholder: `Explain why so ${name} knows what to do next`,
          required: true,
          requiredMessage: "Write a reason so the employee knows why it was rejected.",
        }}
        onConfirm={(note) => onDecide("reject", note)}
      />
      <ConfirmDialog
        trigger={<Button>Approve</Button>}
        title={`Approve ${name}'s ${isPermit(request.type) ? "request" : "leave"}?`}
        description={`${REQUEST_TYPE_LABEL[request.type]} · ${dates} · ${formatDays(request.days)}.${balance}`}
        confirmLabel="Approve"
        reasonField={{ label: "Note for employee (optional)", placeholder: "Add a short note…" }}
        onConfirm={(note) => onDecide("approve", note)}
      />
    </>
  );
}

/** Dialog setujui/tolak permintaan batal (Figma 09d, 09g) */
function CancellationButtons({ request, onDecide }: RequestDecisionProps) {
  const name = firstName(request);
  const dates = formatDateRange(request.start, request.end);
  return (
    <>
      <ConfirmDialog
        trigger={<Button variant="danger">Reject cancellation</Button>}
        title="Reject cancellation request?"
        description={`${name}'s approved leave (${dates}) will remain active and ${formatDays(request.days)} stay deducted.`}
        confirmLabel="Reject cancellation"
        tone="danger"
        reasonField={{
          label: "Rejection reason",
          placeholder: `Explain why so ${name} knows what to do next`,
          required: true,
          requiredMessage: "Write a reason so the employee knows why cancellation was rejected.",
        }}
        onConfirm={(note) => onDecide("reject", note)}
      />
      <ConfirmDialog
        trigger={<Button>Approve cancellation</Button>}
        title={`Cancel ${name}'s leave?`}
        description={`${REQUEST_TYPE_LABEL[request.type]} · ${dates}. ${formatDays(request.days)} return to ${name}'s balance.`}
        confirmLabel="Approve cancellation"
        onConfirm={(note) => onDecide("approve", note)}
      />
    </>
  );
}

/** Kaki kartu approval: catatan dan tombol keputusan. */
export function RequestDecision(props: RequestDecisionProps) {
  return (
    <footer className="border-border flex flex-col gap-3 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-caption text-text-secondary">
        {firstName(props.request)} sees the same balance numbers on the home screen.
      </p>
      <div className="flex justify-end gap-2">
        {props.request.kind === "request" ? (
          <RequestButtons {...props} />
        ) : (
          <CancellationButtons {...props} />
        )}
      </div>
    </footer>
  );
}
