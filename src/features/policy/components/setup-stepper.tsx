import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PolicySetupStep, SetupStepStatus } from "../types";

const INDICATOR_STYLE: Record<SetupStepStatus, string> = {
  done: "bg-surface-inverse text-text-inverse",
  current: "border border-text-primary bg-surface-default text-text-primary",
  upcoming: "bg-surface-muted text-text-secondary",
};

function StepIndicator({ status, number }: { status: SetupStepStatus; number: number }) {
  return (
    <span
      aria-hidden
      className={cn(
        "text-caption flex size-6 shrink-0 items-center justify-center rounded-full",
        INDICATOR_STYLE[status],
      )}
    >
      {status === "done" ? <Check className="size-3.5" strokeWidth={2.5} /> : number}
    </span>
  );
}

/** Langkah setup awal kebijakan: template sampai preview. */
export function SetupStepper({ steps }: { steps: PolicySetupStep[] }) {
  return (
    <nav
      aria-label="Initial setup"
      className="bg-card flex items-center gap-2 overflow-x-auto rounded-md px-3.5 py-3"
    >
      <span className="text-caption text-text-secondary shrink-0">Initial setup</span>
      <ol className="flex items-center gap-2">
        {steps.map((step, index) => (
          <li
            key={step.label}
            aria-current={step.status === "current" ? "step" : undefined}
            className="flex shrink-0 items-center gap-2"
          >
            {index > 0 ? <span aria-hidden className="bg-border h-px w-1.5" /> : null}
            <StepIndicator status={step.status} number={index + 1} />
            <span
              className={cn(
                "text-body whitespace-nowrap",
                step.status === "upcoming" ? "text-text-secondary" : "text-text-primary",
              )}
            >
              {step.label}
            </span>
          </li>
        ))}
      </ol>
    </nav>
  );
}
