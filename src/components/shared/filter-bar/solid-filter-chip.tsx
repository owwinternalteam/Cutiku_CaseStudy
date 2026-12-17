"use client";

import { Check, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import type { FilterDefinition, FilterOption } from "./filter-chip";

/** Chip gaya solid (Figma 09, 10): putih bergaris, hitam kalau sedang menyaring */
export function solidChipClass(active: boolean) {
  return cn(
    "rounded-control text-body focus-visible:ring-ring inline-flex h-11 shrink-0 items-center gap-1 border pr-3 pl-4 whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:outline-none",
    active
      ? "bg-surface-inverse text-text-inverse border-transparent"
      : "border-border bg-surface-default text-text-primary hover:bg-surface-control data-[state=open]:bg-surface-control",
  );
}

/** Panah di ujung chip solid, putih kalau chip hitam */
export function SolidChevron({ active }: { active: boolean }) {
  return (
    <ChevronDown
      className={cn("size-4", active ? "text-text-inverse" : "text-text-secondary")}
      aria-hidden
    />
  );
}

/** Wadah dropdown gaya solid (Figma 09p, 10j): radius 20, padding 8, bayangan menu */
export const SOLID_MENU_CLASS = "shadow-menu flex w-62.5 flex-col rounded-md p-2";

/** Keterangan kecil di bawah daftar pilihan */
export function SolidMenuDescription({ children }: { children?: string | undefined }) {
  return children ? (
    <p className="text-caption text-text-secondary px-3 pt-2 pb-1">{children}</p>
  ) : null;
}

/** Teks chip: `chipLabel` kalau ada, opsi bawaan apa adanya, selain itu "Nama filter: opsi" */
function chipText(filter: FilterDefinition, option: FilterOption, isDefault: boolean) {
  if (option.chipLabel) return option.chipLabel;
  return isDefault ? option.label : `${filter.label}: ${option.label}`;
}

type SolidFilterChipProps = {
  filter: FilterDefinition;
  value: string;
  onChange: (value: string) => void;
};

/** Chip gaya solid dengan dropdown bergaris, angka rata kanan, dan centang (Figma 09p–09u, 10d, 10j). */
export function SolidFilterChip({ filter, value, onChange }: SolidFilterChipProps) {
  const selected = filter.options.find((option) => option.value === value) ?? filter.options[0];
  const isDefault = selected === filter.options[0];
  const dark = !isDefault && filter.highlightActive !== false;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`${filter.label}: ${selected?.label ?? ""}`}
        className={solidChipClass(dark)}
      >
        {selected ? chipText(filter, selected, isDefault) : null}
        <SolidChevron active={dark} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className={SOLID_MENU_CLASS}>
        <DropdownMenuRadioGroup
          value={value}
          onValueChange={onChange}
          className="flex flex-col gap-1"
        >
          {filter.options.map((option) => (
            <DropdownMenuRadioItem
              key={option.value}
              value={option.value}
              indicator={false}
              className="group focus:bg-surface-muted data-[state=checked]:bg-surface-muted py-0 data-[state=checked]:font-normal"
            >
              {/* Item disorot (hover/keyboard): garisnya dan garis item di atasnya hilang */}
              <span className="border-border flex flex-1 items-center gap-3 border-b py-3 group-data-highlighted:border-transparent [[role=menuitemradio]:has(+[data-highlighted])_&]:border-transparent">
                <span className="flex-1">{option.label}</span>
                {option.count === undefined ? null : (
                  <span className="text-caption text-text-secondary">{option.count}</span>
                )}
                <Check
                  className="text-icon-primary hidden size-4 shrink-0 group-data-[state=checked]:block"
                  aria-hidden
                />
              </span>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
        <SolidMenuDescription>{filter.description}</SolidMenuDescription>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
