"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

type MonthPickerProps = {
  /** Teks tombol: nama bulan atau rentang minggu */
  label: string;
  month: Date;
  today: Date;
  onChange: (month: Date) => void;
  /** Lebar tetap tombol judul, supaya panah di kiri-kanannya tidak bergeser saat label berganti */
  className?: string;
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const YEAR_BUTTON =
  "hover:bg-surface-control text-icon-primary flex size-8 items-center justify-center rounded-full";

/** Klik judul bulan untuk lompat ke bulan dan tahun lain (Figma 10h). */
export function MonthPicker({ label, month, today, onChange, className }: MonthPickerProps) {
  const [open, setOpen] = useState(false);
  const [year, setYear] = useState(month.getFullYear());

  function pick(next: Date) {
    onChange(next);
    setOpen(false);
  }

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) setYear(month.getFullYear());
      }}
    >
      <PopoverTrigger
        className={cn(
          "text-body-lg text-text-primary hover:bg-surface-control truncate rounded-md px-2 py-1 text-center whitespace-nowrap tabular-nums",
          className,
        )}
      >
        {label}
      </PopoverTrigger>
      <PopoverContent align="center" className="flex w-72 flex-col gap-3">
        <div className="flex items-center justify-between">
          <button
            type="button"
            aria-label="Previous year"
            className={YEAR_BUTTON}
            onClick={() => setYear(year - 1)}
          >
            <ChevronLeft className="size-4" aria-hidden />
          </button>
          <span className="text-body-lg text-text-primary font-medium">{year}</span>
          <button
            type="button"
            aria-label="Next year"
            className={YEAR_BUTTON}
            onClick={() => setYear(year + 1)}
          >
            <ChevronRight className="size-4" aria-hidden />
          </button>
        </div>
        <ul className="grid grid-cols-4 gap-1">
          {MONTHS.map((name, index) => {
            const selected = year === month.getFullYear() && index === month.getMonth();
            return (
              <li key={name}>
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => pick(new Date(year, index, 1))}
                  className={cn(
                    "text-body w-full rounded-md py-2",
                    selected
                      ? "text-text-inverse shadow-raised bg-(image:--gradient-raised)"
                      : "text-text-primary hover:bg-surface-control",
                  )}
                >
                  {name}
                </button>
              </li>
            );
          })}
        </ul>
        <div className="border-surface-divider flex items-center justify-between border-t pt-3">
          <span className="text-caption text-text-secondary">
            {MONTHS[today.getMonth()]} {today.getFullYear()} · current month
          </span>
          <button
            type="button"
            className="text-body text-text-primary font-medium hover:underline"
            onClick={() => pick(new Date(today.getFullYear(), today.getMonth(), 1))}
          >
            Go to today
          </button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
