import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type ChoiceChipProps = Omit<ComponentProps<"button">, "type"> & { selected: boolean };

/** Pilihan berbentuk pil di form/drawer: gelap kalau dipilih, putih bergaris kalau tidak. */
export function ChoiceChip({ selected, className, ...props }: ChoiceChipProps) {
  return (
    <button
      type="button"
      className={cn(
        "text-caption focus-visible:ring-ring rounded-full px-3.5 py-2 transition-colors focus-visible:ring-2 focus-visible:outline-none",
        selected
          ? "text-text-inverse shadow-raised bg-(image:--gradient-raised)"
          : "border-border bg-surface-default text-text-primary border",
        className,
      )}
      {...props}
    />
  );
}
