"use client";

import { Check, CircleAlert } from "lucide-react";
import { Toaster as Sonner, type ToasterProps } from "sonner";

// Dari shadcn/ui (sonner), tanpa next-themes karena aplikasi hanya tema terang.
// Gaya dari Figma (toast admin 09j): pil gelap di bawah tengah layar.
function Toaster(props: ToasterProps) {
  return (
    <Sonner
      position="bottom-center"
      icons={{
        success: <Check className="text-surface-success-bright size-5" aria-hidden />,
        error: <CircleAlert className="text-surface-danger size-5" aria-hidden />,
      }}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "bg-surface-inverse border-border text-text-inverse text-body flex items-center gap-2 rounded-full border py-3 pr-4 pl-5 backdrop-blur-md",
          icon: "flex size-5 shrink-0 items-center justify-center",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
