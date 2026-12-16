import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Pilihan bawaan browser dengan gaya kolom isian (kotak abu-abu + panah). */
export function SelectField({ className, children, ...props }: ComponentProps<"select">) {
  return (
    <span className="relative flex">
      <select
        className={cn(
          "bg-surface-control text-body text-text-primary border-surface-divider rounded-control h-11 w-full min-w-0 cursor-pointer appearance-none border pr-10 pl-4 outline-none",
          "focus-visible:border-ring focus-visible:ring-ring/30 aria-invalid:border-destructive focus-visible:ring-3",
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        className="text-icon-secondary pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2"
        aria-hidden
      />
    </span>
  );
}
