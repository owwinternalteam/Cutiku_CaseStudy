"use client";

import { type ComponentProps, useState } from "react";
import { Input } from "@/components/ui/input";

/** Kolom password dengan tombol Show/Hide di kanan. */
export function PasswordInput(props: Omit<ComponentProps<"input">, "type">) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative">
      <Input {...props} type={visible ? "text" : "password"} className="pr-18" />
      <button
        type="button"
        onClick={() => setVisible((value) => !value)}
        aria-pressed={visible}
        aria-label={visible ? "Hide password" : "Show password"}
        className="text-body text-text-secondary hover:text-text-primary focus-visible:ring-ring absolute inset-y-0 right-2 my-auto h-8 rounded-sm px-2 transition-colors focus-visible:ring-2 focus-visible:outline-none"
      >
        {visible ? "Hide" : "Show"}
      </button>
    </div>
  );
}
