"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { SegmentedTabs } from "@/components/shared/segmented-tabs";
import { SquareButton } from "@/components/shared/square-button";
import { Button } from "@/components/ui/button";
import { MonthPicker } from "./month-picker";

export type CompanyCalendarView = "month" | "week" | "list";

const TABS = [
  { value: "month" as const, label: "Month" },
  { value: "week" as const, label: "Week" },
  { value: "list" as const, label: "List" },
];

type CalendarControlsProps = {
  view: CompanyCalendarView;
  onViewChange: (view: CompanyCalendarView) => void;
  /** Teks periode: "Dec 2026" atau "30 Nov – 6 Dec 2026" */
  periodLabel: string;
  month: Date;
  today: Date;
  /** -1 mundur, 1 maju, satu bulan atau satu minggu sesuai tampilan */
  onStep: (direction: -1 | 1) => void;
  onJump: (date: Date) => void;
};

/** Tab Month/Week/List, panah periode, pemilih bulan, dan tombol Today (Figma 10, 10f, 10h). */
export function CalendarControls(props: CalendarControlsProps) {
  const unit = props.view === "week" ? "week" : "month";
  return (
    <div className="flex shrink-0 flex-wrap items-center gap-3">
      <SegmentedTabs
        tabs={TABS}
        value={props.view}
        onChange={props.onViewChange}
        label="Calendar view"
      />
      <div className="flex items-center gap-1">
        <SquareButton
          icon={ChevronLeft}
          label={`Previous ${unit}`}
          onClick={() => props.onStep(-1)}
        />
        {/* Lebar tetap = label terpanjang + 20%: "May 2026" (Month) dan "28 Dec 2026 – 3 Jan 2027" (Week) */}
        <MonthPicker
          label={props.periodLabel}
          month={props.month}
          today={props.today}
          onChange={props.onJump}
          className={unit === "week" ? "w-61" : "w-26"}
        />
        <SquareButton icon={ChevronRight} label={`Next ${unit}`} onClick={() => props.onStep(1)} />
      </div>
      <Button variant="outline" onClick={() => props.onJump(props.today)}>
        Today
      </Button>
    </div>
  );
}
