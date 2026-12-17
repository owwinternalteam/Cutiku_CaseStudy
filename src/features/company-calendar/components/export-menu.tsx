"use client";

import { CalendarDays, ChevronDown, FileSpreadsheet, FileText } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

export type ExportFormat = "csv" | "ics";

const ITEMS = [
  { format: "csv" as const, label: "CSV (.csv)", hint: "Spreadsheet", icon: FileSpreadsheet },
  { format: "ics" as const, label: "iCal (.ics)", hint: "Calendar feed", icon: CalendarDays },
];

/** Tombol Export: unduh isi kalender yang sedang dilihat (Figma 10i). */
export function ExportMenu({ onExport }: { onExport: (format: ExportFormat) => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          <FileText aria-hidden />
          Export
          <ChevronDown aria-hidden />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="flex min-w-64 flex-col gap-0.5 rounded-lg p-2">
        {ITEMS.map((item) => (
          <DropdownMenuItem key={item.format} onSelect={() => onExport(item.format)}>
            <item.icon aria-hidden />
            <span className="flex-1">{item.label}</span>
            <span className="text-caption text-text-secondary">{item.hint}</span>
          </DropdownMenuItem>
        ))}
        <p className="text-caption text-text-secondary px-2 pt-1">
          Exports current view &amp; filters.
        </p>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
