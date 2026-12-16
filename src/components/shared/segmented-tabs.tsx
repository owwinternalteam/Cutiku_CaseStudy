"use client";

import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type SegmentedTab<T extends string> = { value: T; label: string; icon?: LucideIcon };

type SegmentedTabsProps<T extends string> = {
  tabs: SegmentedTab<T>[];
  value: T;
  onChange: (value: T) => void;
  label: string;
};

/** Pilihan filter berbentuk tab. Tab aktif berwarna gelap. */
export function SegmentedTabs<T extends string>({
  tabs,
  value,
  onChange,
  label,
}: SegmentedTabsProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className="rounded-control bg-surface-control flex gap-1 overflow-x-auto p-1"
    >
      {tabs.map((tab) => {
        const active = tab.value === value;
        const Icon = tab.icon;
        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.value)}
            className={cn(
              "text-body-lg focus-visible:ring-ring flex flex-1 items-center justify-center gap-2 rounded-sm px-4 py-2 whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:outline-none",
              active
                ? "text-text-inverse shadow-raised bg-(image:--gradient-raised)"
                : "text-text-secondary hover:text-text-primary",
            )}
          >
            {Icon ? <Icon className="size-5" strokeWidth={2.25} aria-hidden /> : null}
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
