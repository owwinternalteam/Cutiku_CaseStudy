"use client";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { formatDays, formatSigned } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { BalanceBreakdown, BalanceEntry } from "../types";

const VALUE_CLASS: Record<BalanceEntry["kind"], string> = {
  credit: "text-chart-present",
  debit: "text-destructive",
  used: "text-text-primary",
  held: "text-chart-late",
  expired: "text-text-placeholder",
};

/** Tombol "View breakdown ›" yang membuka drawer rincian saldo tahunan (K-02, Figma 03d). */
export function BalanceBreakdownSheet({ breakdown }: { breakdown: BalanceBreakdown }) {
  const totals = [
    { label: "Available", value: breakdown.available, className: "text-chart-present" },
    { label: "Used", value: breakdown.used, className: "text-text-primary" },
    { label: "Pending", value: breakdown.held, className: "text-chart-late" },
  ];
  return (
    <Sheet>
      <SheetTrigger className="hover:text-text-primary focus-visible:ring-ring rounded-xs underline-offset-4 transition-colors hover:underline focus-visible:ring-2 focus-visible:outline-none">
        View breakdown ›
      </SheetTrigger>
      <SheetContent>
        <div className="flex flex-col gap-1">
          <SheetTitle>Annual leave balance breakdown</SheetTitle>
          <SheetDescription>Where your {breakdown.year} balance comes from.</SheetDescription>
        </div>
        <dl className="grid grid-cols-3 gap-2">
          {totals.map((total) => (
            <div
              key={total.label}
              className="bg-surface-control rounded-control flex flex-col gap-1 px-3.5 py-3"
            >
              <dt className="text-caption text-text-secondary">{total.label}</dt>
              <dd className={cn("text-heading font-medium", total.className)}>
                {formatDays(total.value)}
              </dd>
            </div>
          ))}
        </dl>
        <ul className="flex flex-col">
          {breakdown.entries.map((entry) => (
            <li
              key={entry.id}
              className="border-border flex items-center justify-between gap-4 border-b py-3 last:border-b-0"
            >
              <div className="flex min-w-0 flex-col gap-0.5">
                <p className="text-body text-text-primary font-medium">{entry.label}</p>
                <p className="text-caption text-text-secondary">{entry.detail}</p>
              </div>
              <span className={cn("text-body-lg shrink-0 font-semibold", VALUE_CLASS[entry.kind])}>
                {entry.days === null ? "—" : formatSigned(entry.days)}
              </span>
            </li>
          ))}
        </ul>
        <div className="bg-surface-control rounded-control text-text-primary flex items-center justify-between px-4 py-3.5">
          <span className="text-body-lg font-medium">Available balance</span>
          <span className="text-heading font-semibold">{formatDays(breakdown.available)}</span>
        </div>
        <p className="text-caption text-text-secondary">
          This number is exactly what HR sees when processing your request.
        </p>
      </SheetContent>
    </Sheet>
  );
}
