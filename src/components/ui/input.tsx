import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

// Field teks dari Figma: tinggi 44, radius 12, garis tipis.
function Input({ className, type = "text", ...props }: ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "border-border bg-surface-default text-body text-text-primary placeholder:text-text-placeholder focus-visible:ring-ring aria-invalid:border-surface-danger h-11 w-full rounded-sm border px-3 outline-none focus-visible:ring-2",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
