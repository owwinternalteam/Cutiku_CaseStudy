"use client";

import { ChevronDown } from "lucide-react";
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
};

export const CHIP_CLASS =
  "rounded-control border-border bg-surface-default text-body text-text-primary focus-visible:ring-ring hover:bg-surface-control inline-flex h-11 shrink-0 items-center justify-center gap-2 border font-medium whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:outline-none";

function optionText(option: FilterOption) {
  return option.count === undefined ? option.label : `${option.label} (${option.count})`;
}

type FilterChipProps = {
  filter: FilterDefinition;
  value: string;
  onChange: (value: string) => void;
};

/** Satu chip filter: menampilkan opsi terpilih dan membuka daftar pilihan. */
export function FilterChip({ filter, value, onChange }: FilterChipProps) {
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
