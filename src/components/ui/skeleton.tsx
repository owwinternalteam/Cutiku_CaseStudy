import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

// Dari shadcn/ui (new-york), di-theme pakai token globals.css.

function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden
      className={cn("bg-surface-muted animate-pulse rounded-md", className)}
      {...props}
    />
  );
}

export { Skeleton };
