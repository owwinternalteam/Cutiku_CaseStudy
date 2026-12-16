"use client";

import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type SegmentedTab<T extends string> = {
  value: T;
  label: string;
  icon?: LucideIcon;
  disabled?: boolean;
};

type SegmentedTabsProps<T extends string> = {
  tabs: SegmentedTab<T>[];
  value: T;
  onChange: (value: T) => void;
  label: string;
  /** tabs: filter tampilan (tablist). radio: pilihan di form (radiogroup) */
  kind?: "tabs" | "radio";
  /** id teks keterangan di bawah grup */
  describedBy?: string;
};

const ROLES = {
  tabs: { group: "tablist", item: "tab", state: "aria-selected" },
  radio: { group: "radiogroup", item: "radio", state: "aria-checked" },
} as const;

/** Pilihan berbentuk tab: filter tampilan atau pilihan di form. Tab aktif berwarna gelap. */
export function SegmentedTabs<T extends string>({
  tabs,
  value,
  onChange,
  label,
  kind = "tabs",
  describedBy,
}: SegmentedTabsProps<T>) {
  const roles = ROLES[kind];
  return (
    <div
      role={roles.group}
      aria-label={label}
      aria-describedby={describedBy}
      className="rounded-control bg-surface-control flex gap-1 overflow-x-auto p-1"
    >
      {tabs.map((tab) => {
        const active = tab.value === value;
        const Icon = tab.icon;
        return (
          <button
            key={tab.value}
            type="button"
            role={roles.item}
            {...{ [roles.state]: active }}
            disabled={tab.disabled}
            onClick={() => onChange(tab.value)}
            className={cn(
              "text-body-lg focus-visible:ring-ring flex flex-1 items-center justify-center gap-2 rounded-sm px-4 py-2 whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-40",
              active
                ? "text-text-inverse shadow-raised bg-(image:--gradient-raised)"
                : "text-text-secondary enabled:hover:text-text-primary",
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
