"use client";

import { Ellipsis } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SquareButton } from "./square-button";

export type PanelMenuItem = {
  label: string;
  href: string;
  /** Elemen ikon, misalnya <CalendarDays /> (bukan komponennya, supaya bisa dikirim dari Server Component) */
  icon: ReactNode;
};

/** Tombol titik tiga di pojok panel yang membuka daftar aksi. */
export function PanelMenu({
  items,
  label = "More options",
}: {
  items: PanelMenuItem[];
  label?: string;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <SquareButton icon={Ellipsis} label={label} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {items.map((item) => (
          <DropdownMenuItem key={item.href} asChild>
            <Link href={item.href}>
              {item.icon}
              {item.label}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
