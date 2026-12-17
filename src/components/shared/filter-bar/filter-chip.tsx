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
import { SolidFilterChip } from "./solid-filter-chip";

export type FilterOption = {
  value: string;
  label: string;
  /** Jumlah data untuk opsi ini, tampil di menu sebagai "Approved (1)" */
  count?: number;
  /** Teks chip saat opsi ini terpilih (gaya solid), misalnya "Status: Waiting ≤ 3d" */
  chipLabel?: string;
};

export type FilterDefinition = {
  key: string;
  /** Nama filter untuk pembaca layar, misalnya "Status" */
  label: string;
  /** Opsi pertama adalah nilai bawaan (misalnya "All statuses") */
  options: FilterOption[];
  /** Keterangan kecil di bawah daftar pilihan (gaya `solid`, Figma 10j) */
  description?: string;
  /** Gaya solid: `false` = chip tidak menghitam saat bukan bawaan (urutan, bukan filter) */
  highlightActive?: boolean;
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

type FilterChipProps = {
  filter: FilterDefinition;
  value: string;
  onChange: (value: string) => void;
  variant?: FilterVariant;
};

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
