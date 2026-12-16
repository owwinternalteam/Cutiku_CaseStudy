"use client";

import { Check, ChevronDown } from "lucide-react";
import { useState } from "react";
import { CHIP_CLASS } from "@/components/shared/filter-bar";
import { DateField } from "@/components/shared/date-range-picker";
import { FIELD_BOX } from "@/components/shared/form-field";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { periodLabel, type PeriodPreset } from "../report";
import type { DateRange } from "../types";

type PeriodPickerProps = {
  value: DateRange;
  presets: PeriodPreset[];
  onChange: (range: DateRange) => void;
};

/** Chip "Period: …" yang membuka pilihan cepat dan rentang bebas (Figma 14c). */
export function PeriodPicker({ value, presets, onChange }: PeriodPickerProps) {
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState<DateRange>(value);
  const label = periodLabel(value, presets);
  const invalid = custom.end < custom.start;

  function choose(range: DateRange) {
    onChange(range);
    setCustom(range);
    setOpen(false);
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        className={cn(CHIP_CLASS, "data-[state=open]:bg-surface-control pr-3.5 pl-4")}
      >
        Period: {label}
        <ChevronDown className="text-text-secondary size-4" aria-hidden />
      </PopoverTrigger>
      <PopoverContent className="flex w-80 flex-col gap-1 p-2">
        <div role="listbox" aria-label="Period">
          {presets.map((preset) => {
            const selected = preset.caption === label;
            return (
              <button
                key={preset.key}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => choose(preset.range)}
                className={cn(
                  "hover:bg-surface-control flex w-full items-center justify-between rounded-sm px-3 py-2.5 text-left",
                  selected && "bg-surface-info-soft",
                )}
              >
                <span className="flex flex-col">
                  <span className="text-body text-text-primary">{preset.label}</span>
                  <span className="text-caption text-text-secondary">{preset.caption}</span>
                </span>
                {selected ? <Check className="size-4" strokeWidth={2.5} aria-hidden /> : null}
              </button>
            );
          })}
        </div>
        <div className="border-border flex flex-col gap-3 border-t px-1 pt-3 pb-1">
          <div className="flex gap-2">
            <DateField
              label="Custom range: from"
              value={custom.start}
              className={`${FIELD_BOX} h-11`}
              onChange={(start) => setCustom({ ...custom, start })}
            />
            <DateField
              label="to"
              value={custom.end}
              className={`${FIELD_BOX} h-11`}
              onChange={(end) => setCustom({ ...custom, end })}
            />
          </div>
          {invalid ? (
            <p role="alert" className="text-caption text-surface-danger">
              The end date is before the start date.
            </p>
          ) : null}
          <Button size="sm" className="self-end" disabled={invalid} onClick={() => choose(custom)}>
            Apply
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
