"use client";

import { X } from "lucide-react";
import type { FormEventHandler, ReactNode } from "react";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type FormDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  /** Kalimat di bawah judul. Kalau `descriptionHidden`, hanya dibaca pembaca layar */
  description: string;
  descriptionHidden?: boolean;
  submitLabel: string;
  onSubmit: FormEventHandler<HTMLFormElement>;
  children: ReactNode;
};

/** Dialog berisi form: judul + tombol tutup, isian, lalu Cancel dan tombol kirim (Figma 12b, 13c). */
export function FormDialog({
  open,
  onOpenChange,
  title,
  description,
  descriptionHidden = false,
  submitLabel,
  onSubmit,
  children,
}: FormDialogProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="max-h-[calc(100dvh-2.5rem)] max-w-130 overflow-y-auto">
        <form noValidate onSubmit={onSubmit} className="flex flex-col gap-5">
          <header className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <AlertDialogTitle className="text-number">{title}</AlertDialogTitle>
              <AlertDialogDescription
                className={cn("text-caption", descriptionHidden && "sr-only")}
              >
                {description}
              </AlertDialogDescription>
            </div>
            <AlertDialogCancel
              aria-label="Close"
              className="bg-surface-muted text-icon-primary focus-visible:ring-ring flex size-8 shrink-0 items-center justify-center rounded-full focus-visible:ring-2 focus-visible:outline-none"
            >
              <X className="size-4" strokeWidth={2.25} />
            </AlertDialogCancel>
          </header>
          {children}
          <footer className="flex justify-end gap-2">
            <AlertDialogCancel asChild>
              <Button variant="outline">Cancel</Button>
            </AlertDialogCancel>
            <Button type="submit">{submitLabel}</Button>
          </footer>
        </form>
      </AlertDialogContent>
    </AlertDialog>
  );
}
