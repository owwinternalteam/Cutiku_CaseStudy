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

type SelectOption<T extends string> = {
  value: T;
  label: string;
  /** Baris kecil di bawah label pilihan (Figma 04g: "6 days available · deducts balance") */
  description?: string;
};

type SelectMenuProps<T extends string> = {
  id: string;
  value: T | "";
  onChange: (value: T) => void;
  options: SelectOption<T>[];
  /** Teks saat belum ada yang dipilih */
  placeholder: string;
  /** Teks di kotak kalau beda dari label pilihan, misalnya "Special leave · Own marriage (3 days)" */
  displayValue?: string;
  invalid?: boolean;
  /** outline: kotak putih bergaris (dialog admin). filled: kotak abu di form pengajuan (Figma 04) */
  variant?: "outline" | "filled";
};

const TRIGGER_CLASS = {
  outline: cn(FIELD_BOX, "h-11 data-[state=open]:border-ring aria-invalid:border-destructive"),
  filled:
    "bg-surface-control rounded-control text-body h-12 aria-invalid:ring-2 aria-invalid:ring-destructive",
};

const CHECKED_CLASS = {
  outline: "data-[state=checked]:bg-surface-info-soft",
  filled: "data-[state=checked]:bg-surface-control",
};

/** Pilihan satu nilai bergaya kotak isian, membuka daftar seperti filter (Figma 13c, 13j, 04g). */
export function SelectMenu<T extends string>({
  id,
  value,
  onChange,
  options,
  placeholder,
  displayValue,
  invalid = false,
  variant = "outline",
}: SelectMenuProps<T>) {
  const selected = options.find((option) => option.value === value);
  const shown = selected ? (displayValue ?? selected.label) : undefined;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        id={id}
        aria-invalid={invalid || undefined}
        className={cn(
          TRIGGER_CLASS[variant],
          "focus-visible:border-ring focus-visible:ring-ring/30 flex w-full items-center gap-2 px-4 text-left outline-none focus-visible:ring-3",
        )}
      >
        <span className={cn("flex-1 truncate", !shown && "text-text-placeholder")}>
          {shown ?? placeholder}
        </span>
        <ChevronDown className="text-icon-secondary size-4 shrink-0" aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="flex w-(--radix-dropdown-menu-trigger-width) flex-col gap-0.5 rounded-lg p-2"
      >
        <DropdownMenuRadioGroup
          value={value}
          onValueChange={(next) => {
            const option = options.find((item) => item.value === next);
            if (option) onChange(option.value);
          }}
        >
          {options.map((option) => (
            <DropdownMenuRadioItem
              key={option.value}
              value={option.value}
              className={cn("rounded-sm", CHECKED_CLASS[variant])}
            >
              {option.description ? (
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span>{option.label}</span>
                  <span className="text-caption text-text-secondary font-normal">
                    {option.description}
                  </span>
                </span>
              ) : (
                option.label
              )}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
