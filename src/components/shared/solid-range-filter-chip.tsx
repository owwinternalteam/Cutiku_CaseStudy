"use client";

import { Check } from "lucide-react";
import { useState } from "react";
import { DateField } from "@/components/shared/date-range-picker";
import {
  SOLID_MENU_CLASS,
  SolidChevron,
  SolidMenuDescription,
  solidChipClass,
} from "@/components/shared/filter-bar";
import { FIELD_BOX } from "@/components/shared/form-field";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import type { DateRange, RangeFilterChipProps } from "./range-filter-chip";

// Baris pilihan seperti dropdown filter solid. Hover/fokus: garisnya dan garis baris di atasnya hilang
const ITEM =
  "group/opt hover:bg-surface-muted focus-visible:bg-surface-muted aria-selected:bg-surface-muted flex w-full items-center rounded-sm px-3 text-left outline-none";
const LINE =
  "border-border flex flex-1 items-center gap-3 border-b py-3 group-hover/opt:border-transparent group-focus-visible/opt:border-transparent [[role=option]:has(+[role=option]:hover)_&]:border-transparent";

type RowProps = {
  label: string;
  selected: boolean;
  count?: number | undefined;
  onClick: () => void;
};

function Row({ label, selected, count, onClick }: RowProps) {
  return (
    <button type="button" role="option" aria-selected={selected} onClick={onClick} className={ITEM}>
      <span className={LINE}>
        <span className="text-body text-text-primary flex-1">{label}</span>
        {count === undefined ? null : (
          <span className="text-caption text-text-secondary">{count}</span>
        )}
        {selected ? <Check className="text-icon-primary size-4 shrink-0" aria-hidden /> : null}
      </span>
    </button>
  );
}

/** Chip tanggal gaya solid (Figma 09s): pilihan cepat, "Custom range…" membuka isian tanggal. */
export function SolidRangeFilterChip({
  label,
  name,
  options,
  value,
  onSelect,
  range,
  onApplyRange,
  description,
}: RangeFilterChipProps) {
  const [open, setOpen] = useState(false);
  const [showCustom, setShowCustom] = useState(false);
  const [custom, setCustom] = useState<DateRange>(range);
  const invalid = custom.end < custom.start;
  const active = value !== options[0]?.value;

  const choose = (next: string) => {
    onSelect(next);
    setOpen(false);
  };

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) setShowCustom(value === "custom");
      }}
    >
      <PopoverTrigger aria-label={`${name}: ${label}`} className={solidChipClass(active)}>
        {active ? `${name}: ${label}` : label}
        <SolidChevron active={active} />
      </PopoverTrigger>
      <PopoverContent className={cn(SOLID_MENU_CLASS, "gap-0")}>
        <div role="listbox" aria-label={name} className="flex flex-col gap-1">
          {options.map((option) => (
            <Row
              key={option.value}
              label={option.label}
              count={option.count}
              selected={option.value === value}
              onClick={() => choose(option.value)}
            />
          ))}
          <Row
            label="Custom range…"
            selected={value === "custom"}
            onClick={() => setShowCustom(true)}
          />
        </div>
        {showCustom ? (
          <div className="flex flex-col gap-3 px-3 pt-3 pb-1">
            <DateField
              label="From"
              value={custom.start}
              className={`${FIELD_BOX} h-11`}
              onChange={(start) => setCustom({ ...custom, start })}
            />
            <DateField
              label="To"
              value={custom.end}
              className={`${FIELD_BOX} h-11`}
              onChange={(end) => setCustom({ ...custom, end })}
            />
            {invalid ? (
              <p role="alert" className="text-caption text-surface-danger">
                The end date is before the start date.
              </p>
            ) : null}
            <Button
              size="sm"
              className="self-end"
              disabled={invalid}
              onClick={() => {
                onApplyRange(custom);
                setOpen(false);
              }}
            >
              Apply
            </Button>
          </div>
        ) : null}
        <SolidMenuDescription>{description}</SolidMenuDescription>
      </PopoverContent>
    </Popover>
  );
}
