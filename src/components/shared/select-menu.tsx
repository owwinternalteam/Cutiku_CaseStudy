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
import { FIELD_BOX } from "./form-field";

type SelectMenuProps = {
  id: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  /** Teks saat belum ada yang dipilih */
  placeholder: string;
  invalid?: boolean;
};

/** Pilihan satu nilai bergaya kotak isian, membuka daftar seperti filter (Figma 13c, 13j). */
export function SelectMenu({
  id,
  value,
  onChange,
  options,
  placeholder,
  invalid = false,
}: SelectMenuProps) {
  const selected = options.find((option) => option.value === value);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        id={id}
        aria-invalid={invalid || undefined}
        className={cn(
          FIELD_BOX,
          "focus-visible:border-ring focus-visible:ring-ring/30 aria-invalid:border-destructive data-[state=open]:border-ring flex h-11 w-full items-center gap-2 px-4 text-left outline-none focus-visible:ring-3",
        )}
      >
        <span className={cn("flex-1 truncate", !selected && "text-text-placeholder")}>
          {selected?.label ?? placeholder}
        </span>
        <ChevronDown className="text-icon-secondary size-4 shrink-0" aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="flex w-(--radix-dropdown-menu-trigger-width) flex-col gap-0.5 rounded-lg p-2"
      >
        <DropdownMenuRadioGroup value={value} onValueChange={onChange}>
          {options.map((option) => (
            <DropdownMenuRadioItem
              key={option.value}
              value={option.value}
              className="data-[state=checked]:bg-surface-info-soft rounded-sm"
            >
              {option.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
