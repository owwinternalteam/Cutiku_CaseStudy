import { ListOrdered } from "lucide-react";
import { Panel } from "@/components/shared/panel";
import { cn } from "@/lib/utils";
import type { StatusStep } from "../types";

const DOT: Record<StatusStep["state"], string> = {
  done: "bg-chart-present",
  current: "bg-chart-late",
  upcoming: "bg-surface-neutral",
};

/** Kartu "Status history": langkah pengajuan dari dikirim sampai diputuskan. */
export function StatusHistoryPanel({ steps }: { steps: StatusStep[] }) {
  return (
    <Panel title="Status history" icon={ListOrdered}>
      <ol className="flex flex-col gap-3">
        {steps.map((step) => (
          <li key={step.title} className="flex items-start gap-3 px-2 py-1">
            <span
              aria-hidden
              className={cn("mt-1.5 size-2 shrink-0 rounded-full", DOT[step.state])}
            />
            <div className="flex min-w-0 flex-col gap-0.5">
              <p
                className={cn(
                  "text-body font-medium",
                  step.state === "upcoming" ? "text-text-placeholder" : "text-text-primary",
                )}
              >
                {step.title}
              </p>
              <p className="text-caption text-text-secondary">{step.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </Panel>
  );
}
