"use client";

import { Check } from "lucide-react";
import { useState } from "react";
import {
  SOLID_MENU_CLASS,
  SolidChevron,
  SolidMenuDescription,
  solidChipClass,
} from "@/components/shared/filter-bar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { CustomRangeFields } from "./custom-range-fields";

export type DateRange = { start: Date; end: Date };

type RangeOption = {
  value: string;
  label: string;
  /** Keterangan kecil di kanan, misalnya "Dec 2026" */
  caption?: string;
  /** Jumlah data, tampil di kanan (didahulukan dari caption) */
  count?: number;
};

type RangeFilterChipProps = {
  /** Teks chip, misalnya "Any date" atau "1 Jan – 31 Dec 2026" */
  label: string;
  /** Nama filter, dipakai di chip aktif ("Date: …") dan pembaca layar */
  name: string;
  options: RangeOption[];
  /** Pilihan aktif, atau "custom" kalau memakai rentang bebas */
  value: string;
  onSelect: (value: string) => void;
  /** Rentang awal di isian "Custom range" */
  range: DateRange;
  onApplyRange: (range: DateRange) => void;
  /** Keterangan kecil di bawah daftar */
  description?: string;
  /** Pilihan bawaan (chip putih). Kosong = pilihan pertama */
  defaultValue?: string;
  /** Chip selalu bertulis "Nama: label", juga saat bawaan (misalnya "Period: 2026") */
  alwaysShowName?: boolean;
};

// Baris pilihan seperti dropdown filter solid. Hover/fokus: garisnya dan garis baris di atasnya hilang
const ITEM =
  "group/opt hover:bg-surface-muted focus-visible:bg-surface-muted aria-selected:bg-surface-muted flex w-full items-center rounded-sm px-3 text-left outline-none";
const LINE =
  "border-border flex flex-1 items-center gap-3 border-b py-3 group-hover/opt:border-transparent group-focus-visible/opt:border-transparent [[role=option]:has(+[role=option]:hover)_&]:border-transparent";

type RowProps = {
  label: string;
  selected: boolean;
  /** Angka atau keterangan kecil di kanan, misalnya "12" atau "Dec 2026" */
  meta?: number | string | undefined;
  onClick: () => void;
};

function Row({ label, selected, meta, onClick }: RowProps) {
  return (
    <button type="button" role="option" aria-selected={selected} onClick={onClick} className={ITEM}>
      <span className={LINE}>
        <span className="text-body text-text-primary flex-1">{label}</span>
        {meta === undefined ? null : (
          <span className="text-caption text-text-secondary">{meta}</span>
        )}
        {selected ? <Check className="text-icon-primary size-4 shrink-0" aria-hidden /> : null}
      </span>
    </button>
  );
}

/**
 * Chip filter tanggal gaya solid (Figma 09s, 14c): pilihan cepat dengan jumlah/keterangan,
 * "Custom range…" membuka isian tanggal. Chip hitam saat bukan pilihan bawaan.
 */
export function RangeFilterChip({
  label,
  name,
  options,
  value,
  onSelect,
  range,
  onApplyRange,
  description,
  defaultValue,
  alwaysShowName = false,
}: RangeFilterChipProps) {
  const [open, setOpen] = useState(false);
  const [showCustom, setShowCustom] = useState(false);
  const active = value !== (defaultValue ?? options[0]?.value);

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
        {active || alwaysShowName ? `${name}: ${label}` : label}
        <SolidChevron active={active} />
      </PopoverTrigger>
      <PopoverContent className={cn(SOLID_MENU_CLASS, "gap-0")}>
        <div role="listbox" aria-label={name} className="flex flex-col gap-1">
          {options.map((option) => (
            <Row
              key={option.value}
              label={option.label}
              meta={option.count ?? option.caption}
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
          <CustomRangeFields
            initial={range}
            onApply={(next) => {
              onApplyRange(next);
              setOpen(false);
            }}
          />
        ) : null}
        <SolidMenuDescription>{description}</SolidMenuDescription>
      </PopoverContent>
    </Popover>
  );
}
