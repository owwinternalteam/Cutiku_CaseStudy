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

export type FilterOption = {
  value: string;
  label: string;
  /** Jumlah data untuk opsi ini, tampil di menu sebagai "Approved (1)" */
  count?: number;
};

export type FilterDefinition = {
  key: string;
  /** Nama filter untuk pembaca layar, misalnya "Status" */
  label: string;
  /** Opsi pertama adalah nilai bawaan (misalnya "All statuses") */
  options: FilterOption[];
  /** Keterangan kecil di bawah daftar pilihan (gaya `solid`, Figma 10j) */
  description?: string;
};

/**
 * outline: chip putih, opsi tertulis "Approved (1)".
 * solid (halaman admin, Figma 09/10): chip aktif hitam "Team: Marketing", angka rata kanan, garis antar opsi.
 */
export type FilterVariant = "outline" | "solid";

export const CHIP_CLASS =
  "rounded-control border-border bg-surface-default text-body text-text-primary focus-visible:ring-ring hover:bg-surface-control inline-flex h-11 shrink-0 items-center justify-center gap-2 border font-medium whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:outline-none";

function optionText(option: FilterOption) {
  return option.count === undefined ? option.label : `${option.label} (${option.count})`;
}

const SOLID_CHIP =
  "rounded-control text-body focus-visible:ring-ring inline-flex h-11 shrink-0 items-center gap-1 border pr-3 pl-4 whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:outline-none";

type FilterChipProps = {
  filter: FilterDefinition;
  value: string;
  onChange: (value: string) => void;
  variant?: FilterVariant;
};

/** Chip gaya solid: hitam kalau bukan opsi bawaan, dropdown bergaris dengan angka dan centang (Figma 10d, 10j). */
function SolidFilterChip({ filter, value, onChange }: Omit<FilterChipProps, "variant">) {
  const selected = filter.options.find((option) => option.value === value) ?? filter.options[0];
  const active = selected !== undefined && selected !== filter.options[0];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`${filter.label}: ${selected?.label ?? ""}`}
        className={cn(
          SOLID_CHIP,
          active
            ? "bg-surface-inverse text-text-inverse border-transparent"
            : "border-border bg-surface-default text-text-primary hover:bg-surface-control data-[state=open]:bg-surface-control",
        )}
      >
        {active ? `${filter.label}: ${selected.label}` : selected?.label}
        <ChevronDown
          className={cn("size-4", active ? "text-text-inverse" : "text-text-secondary")}
          aria-hidden
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="shadow-menu flex w-62.5 flex-col rounded-md p-2"
      >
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
        {filter.description ? (
          <p className="text-caption text-text-secondary px-3 pt-2 pb-1">{filter.description}</p>
        ) : null}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Satu chip filter: menampilkan opsi terpilih dan membuka daftar pilihan. */
export function FilterChip({ filter, value, onChange, variant = "outline" }: FilterChipProps) {
  if (variant === "solid") {
    return <SolidFilterChip filter={filter} value={value} onChange={onChange} />;
  }
  const selected = filter.options.find((option) => option.value === value) ?? filter.options[0];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`${filter.label}: ${selected?.label ?? ""}`}
        className={cn(CHIP_CLASS, "data-[state=open]:bg-surface-control pr-3.5 pl-4")}
      >
        {selected?.label}
        <ChevronDown className="text-text-secondary size-4" aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="flex min-w-60 flex-col gap-0.5 rounded-lg p-2">
        <DropdownMenuRadioGroup value={value} onValueChange={onChange}>
          {filter.options.map((option) => (
            <DropdownMenuRadioItem key={option.value} value={option.value}>
              {optionText(option)}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
