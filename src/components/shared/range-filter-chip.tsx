"use client";

import { Check, ChevronDown } from "lucide-react";
import { useState } from "react";
import { DateField } from "@/components/shared/date-range-picker";
import { CHIP_CLASS } from "@/components/shared/filter-bar";
import { FIELD_BOX } from "@/components/shared/form-field";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { SolidRangeFilterChip } from "./solid-range-filter-chip";

export type DateRange = { start: Date; end: Date };

type RangeOption = {
  value: string;
  label: string;
  /** Baris kecil di bawah label, misalnya "Dec 2026" */
  caption?: string;
  /** Jumlah data, tampil di kanan */
  count?: number;
};

export type RangeFilterChipProps = {
  /** Teks chip, misalnya "Period: 2025" atau "Any date" */
  label: string;
  /** Nama filter untuk pembaca layar */
  name: string;
  options: RangeOption[];
  /** Pilihan aktif, atau "custom" kalau memakai rentang bebas */
  value: string;
  onSelect: (value: string) => void;
  /** Rentang awal di isian "Custom range" */
  range: DateRange;
  onApplyRange: (range: DateRange) => void;
  /** solid: chip hitam saat bukan pilihan pertama, daftar bergaris, "Custom range…" (Figma 09s) */
  variant?: "outline" | "solid";
  /** Keterangan kecil di bawah daftar (gaya solid) */
  description?: string;
};

const OPTION =
  "hover:bg-surface-control flex w-full items-center justify-between gap-3 rounded-sm px-3 py-2.5 text-left";

/** Chip filter tanggal: pilihan cepat + rentang bebas di popover (rekap 14c, antrian 09s). */
export function RangeFilterChip(props: RangeFilterChipProps) {
  return props.variant === "solid" ? (
    <SolidRangeFilterChip {...props} />
  ) : (
    <OutlineRangeFilterChip {...props} />
  );
}

/** Gaya bawaan: chip putih, pilihan cepat, dan isian rentang selalu tampil (rekap 14c). */
function OutlineRangeFilterChip({
  label,
  name,
  options,
  value,
  onSelect,
  range,
  onApplyRange,
}: RangeFilterChipProps) {
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState<DateRange>(range);
  const invalid = custom.end < custom.start;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        aria-label={`${name}: ${label}`}
        className={cn(CHIP_CLASS, "data-[state=open]:bg-surface-control pr-3.5 pl-4")}
      >
        {label}
        <ChevronDown className="text-text-secondary size-4" aria-hidden />
      </PopoverTrigger>
      <PopoverContent className="flex w-80 flex-col gap-1 p-2">
        <div role="listbox" aria-label={name}>
          {options.map((option) => {
            const selected = option.value === value;
            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => {
                  onSelect(option.value);
                  setOpen(false);
                }}
                className={cn(OPTION, selected && "bg-surface-info-soft")}
              >
                <span className="flex flex-col">
                  <span className="text-body text-text-primary">{option.label}</span>
                  {option.caption ? (
                    <span className="text-caption text-text-secondary">{option.caption}</span>
                  ) : null}
                </span>
                <span className="text-caption text-text-secondary flex items-center gap-2">
                  {option.count}
                  {selected ? (
                    <Check className="text-text-primary size-4" strokeWidth={2.5} aria-hidden />
                  ) : null}
                </span>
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
      </PopoverContent>
    </Popover>
  );
}
