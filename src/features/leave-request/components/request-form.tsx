"use client";

import { NotebookPen } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import { DurationUnitSelect } from "@/components/shared/duration-unit-select";
import { Panel } from "@/components/shared/panel";
import { ReasonField } from "@/components/shared/reason-field";
import { Button, buttonVariants } from "@/components/ui/button";
import { toDateKey } from "@/lib/calendar";
import { toast } from "@/lib/toast";
import { cn } from "@/lib/utils";
import { submitLeaveRequestAction } from "../actions";
import {
  applyPatch,
  countTeamOff,
  getAutoEndDate,
  hasAutoEndDate,
  listTeamOffDates,
  toRequestDraft,
  toSubmission,
  type RequestFormData,
  type RequestFormState,
} from "../request-form-state";
import { buildRequestSummary } from "../request-summary";
import { leaveRequestSchema } from "../schema";
import { RequestAttachmentField } from "./request-attachment-field";
import { RequestDateFields } from "./request-date-fields";
import { RequestGroupCards } from "./request-group-cards";
import { RequestSummaryPanel } from "./request-summary-panel";
import { RequestTypeField } from "./request-type-field";

const DEFAULT_STATE: RequestFormState = {
  group: "leave",
  durationUnit: "full_day",
  reason: "",
  attachment: null,
};

/** Form pengajuan cuti, izin, dan WFH (K-03, Figma 04–04n) dengan panel ringkasan di kanan. */
export function RequestForm({ data }: { data: RequestFormData }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [showMissing, setShowMissing] = useState(false);
  const [attachmentError, setAttachmentError] = useState<string>();
  const [state, setState] = useState(DEFAULT_STATE);
  const { context, specialEvents: events } = data;

  const patch = (change: Partial<RequestFormState>) => {
    setState((current) => applyPatch(current, change));
    if ("attachment" in change || "type" in change) setAttachmentError(undefined);
  };

  const draft = toRequestDraft(state, events, context.holidays);
  const teamOff =
    draft.startDate && draft.endDate
      ? {
          out: countTeamOff(data.teamAbsences, draft.startDate, draft.endDate),
          size: data.teamSize,
        }
      : null;
  const summary = buildRequestSummary(draft, { ...context, teamOff }, { showMissing });
  const singleDay =
    state.startDate && state.endDate && toDateKey(state.startDate) === toDateKey(state.endDate);

  function submit(event: FormEvent) {
    event.preventDefault();
    const parsed = leaveRequestSchema.safeParse(toSubmission(state, events, context.holidays));
    const check = buildRequestSummary(draft, { ...context, teamOff }, { showMissing: true });
    if (!parsed.success || !check.canSubmit) {
      setShowMissing(true);
      const issue = parsed.error?.issues.find((item) => item.path[0] === "attachmentName");
      setAttachmentError(issue?.message);
      return;
    }
    startTransition(async () => {
      const result = await submitLeaveRequestAction(parsed.data);
      if (!result.ok) {
        toast.error(result.message);
        return;
      }
      toast.success(result.message);
      router.push(`/riwayat/${result.id}`);
    });
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-2 lg:flex-row lg:items-start">
      <Panel title="Leave details" icon={NotebookPen} className="min-w-0 flex-1">
        <RequestGroupCards
          value={state.group}
          onChange={(group) => patch({ group })}
          lateDeductionDays={context.lateDeductionDays}
        />
        <RequestTypeField
          state={state}
          onPatch={patch}
          annualAvailable={context.annualAvailable}
          specialEvents={events}
        />
        <RequestDateFields
          state={state}
          onPatch={patch}
          autoEndDate={
            hasAutoEndDate(state.type) ? getAutoEndDate(state, events, context.holidays) : null
          }
          holidays={context.holidays}
          teamOff={listTeamOffDates(data.teamAbsences)}
          minDate={data.today}
        />
        {state.group === "leave" && !hasAutoEndDate(state.type) ? (
          <DurationUnitSelect
            value={state.durationUnit}
            onChange={(durationUnit) => patch({ durationUnit })}
            halfDayAllowed={Boolean(singleDay)}
          />
        ) : null}
        <RequestAttachmentField
          state={state}
          onChange={(attachment) => patch({ attachment })}
          {...(attachmentError ? { error: attachmentError } : {})}
        />
        <ReasonField
          variant="filled"
          label={state.type === "unpaid" ? "Reason (required)" : "Reason"}
          placeholder="E.g. family event out of town"
          value={state.reason}
          onChange={(reason) => patch({ reason })}
        />
      </Panel>
      <div className="flex flex-col lg:w-108.5 lg:shrink-0">
        <RequestSummaryPanel
          summary={summary}
          actions={
            <div className="flex flex-col gap-2">
              <Button type="submit" className="h-12 w-full" disabled={pending}>
                {pending ? "Submitting…" : "Submit request"}
              </Button>
              <Link href="/" className={cn(buttonVariants({ variant: "outline" }), "h-12 w-full")}>
                Cancel
              </Link>
            </div>
          }
        />
      </div>
    </form>
  );
}
