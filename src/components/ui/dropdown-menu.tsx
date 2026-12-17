"use client";

import { Check } from "lucide-react";
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

// Dari shadcn/ui (new-york), di-theme pakai token globals.css. Tambah bagian lain kalau dibutuhkan.

function DropdownMenu(props: ComponentProps<typeof DropdownMenuPrimitive.Root>) {
  return <DropdownMenuPrimitive.Root data-slot="dropdown-menu" {...props} />;
}

function DropdownMenuTrigger(props: ComponentProps<typeof DropdownMenuPrimitive.Trigger>) {
  return <DropdownMenuPrimitive.Trigger data-slot="dropdown-menu-trigger" {...props} />;
}

function DropdownMenuContent({
  className,
  sideOffset = 8,
  ...props
}: ComponentProps<typeof DropdownMenuPrimitive.Content>) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        data-slot="dropdown-menu-content"
        sideOffset={sideOffset}
        className={cn(
          "bg-popover text-popover-foreground border-border rounded-control shadow-bar z-50 min-w-52 origin-(--radix-dropdown-menu-content-transform-origin) overflow-hidden border p-1.5",
          "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=top]:slide-in-from-bottom-2",
          className,
        )}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  );
}

function DropdownMenuItem({
  className,
  ...props
}: ComponentProps<typeof DropdownMenuPrimitive.Item>) {
  return (
    <DropdownMenuPrimitive.Item
      data-slot="dropdown-menu-item"
      className={cn(
        "text-body text-text-primary focus:bg-surface-muted [&_svg]:text-icon-secondary relative flex cursor-default items-center gap-3 rounded-sm px-3 py-2.5 outline-hidden transition-colors select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
        className,
      )}
      {...props}
    />
  );
}

function DropdownMenuRadioGroup(props: ComponentProps<typeof DropdownMenuPrimitive.RadioGroup>) {
  return <DropdownMenuPrimitive.RadioGroup data-slot="dropdown-menu-radio-group" {...props} />;
}

/**
 * Item pilihan tunggal: yang terpilih diberi latar dan tanda centang di kanan.
 * `indicator={false}` kalau centangnya digambar sendiri di dalam isi item.
 */
function DropdownMenuRadioItem({
  className,
  children,
  indicator = true,
  ...props
}: ComponentProps<typeof DropdownMenuPrimitive.RadioItem> & { indicator?: boolean }) {
  return (
    <DropdownMenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      className={cn(
        "text-body text-text-primary focus:bg-surface-control data-[state=checked]:bg-surface-control relative flex cursor-default items-center justify-between gap-3 rounded-sm px-3 py-2.5 outline-hidden transition-colors select-none data-disabled:pointer-events-none data-disabled:opacity-50 data-[state=checked]:font-medium",
        className,
      )}
      {...props}
    >
      {children}
      {indicator ? (
        <DropdownMenuPrimitive.ItemIndicator>
          <Check className="size-4 shrink-0" strokeWidth={2.5} aria-hidden />
        </DropdownMenuPrimitive.ItemIndicator>
      ) : null}
    </DropdownMenuPrimitive.RadioItem>
  );
}

export {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
};
