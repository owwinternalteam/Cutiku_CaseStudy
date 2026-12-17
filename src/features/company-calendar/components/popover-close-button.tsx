import { X } from "lucide-react";
import { PopoverClose } from "@/components/ui/popover";

/** Tombol × bulat di pojok kanan atas popover kalender (Figma 10b, 10l). Menutup popover terdekat. */
export function PopoverCloseButton() {
  return (
    <PopoverClose
      aria-label="Close"
      className="text-icon-primary hover:bg-surface-muted focus-visible:ring-ring flex size-8 shrink-0 items-center justify-center rounded-full transition-colors focus-visible:ring-2 focus-visible:outline-none"
    >
      <X className="size-4" aria-hidden />
    </PopoverClose>
  );
}
