import { X } from "lucide-react";
import type { FormEventHandler, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { SheetClose, SheetDescription, SheetTitle } from "@/components/ui/sheet";

type DrawerFormShellProps = {
  /** Teks kecil di atas judul, misalnya "Edit leave type" */
  eyebrow: string;
  title: string;
  submitLabel: string;
  onSubmit: FormEventHandler<HTMLFormElement>;
  children: ReactNode;
};

/** Kerangka form di drawer kebijakan: kepala dengan tombol tutup, isi yang bisa di-scroll, dan kaki dengan tombol. */
export function DrawerFormShell({
  eyebrow,
  title,
  submitLabel,
  onSubmit,
  children,
}: DrawerFormShellProps) {
  return (
    <form noValidate onSubmit={onSubmit} className="flex min-h-0 flex-1 flex-col">
      <header className="border-border flex items-start justify-between gap-3 border-b px-6 py-5">
        <div className="flex flex-col gap-1">
          <SheetDescription className="text-caption">{eyebrow}</SheetDescription>
          <SheetTitle className="text-number pr-0 font-normal">{title}</SheetTitle>
        </div>
        <SheetClose
          aria-label="Close"
          className="bg-surface-muted text-icon-primary focus-visible:ring-ring flex size-8 items-center justify-center rounded-full focus-visible:ring-2 focus-visible:outline-none"
        >
          <X className="size-4" strokeWidth={2.25} />
        </SheetClose>
      </header>

      <div className="flex flex-1 flex-col gap-5 overflow-y-auto p-6">{children}</div>

      <footer className="border-border flex justify-end gap-2 border-t px-6 py-4">
        <SheetClose asChild>
          <Button variant="outline">Cancel</Button>
        </SheetClose>
        <Button type="submit">{submitLabel}</Button>
      </footer>
    </form>
  );
}
