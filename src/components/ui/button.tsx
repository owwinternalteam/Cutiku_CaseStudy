import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

// Tombol teks dari Figma. Varian baru ditambah di sini, jangan bikin komponen tombol lain.
const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 text-body whitespace-nowrap transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        /** Tombol gelap: aksi utama (Activate policy) */
        primary: "bg-(image:--gradient-raised) text-text-inverse shadow-raised",
        /** Putih bergaris: aksi kedua (View preview, Edit) */
        outline: "border border-border bg-surface-default text-text-primary",
        /** Putih tanpa garis, di atas latar berwarna (Reset to template) */
        soft: "bg-surface-default text-text-primary",
        /** Merah: aksi yang menimpa atau menghapus data (konfirmasi reset) */
        danger: "bg-destructive text-destructive-foreground",
      },
      size: {
        md: "h-11 rounded-control px-5",
        sm: "h-9 rounded-sm px-4",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonProps = ComponentProps<"button"> & VariantProps<typeof buttonVariants>;

function Button({ className, variant, size, type = "button", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };
