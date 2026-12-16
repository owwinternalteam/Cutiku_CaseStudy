"use client";

import { Calendar } from "lucide-react";
import { useId, useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { formatShortDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { MonthCalendar, type CalendarMarks } from "./month-calendar";

type DateFieldProps = CalendarMarks & {
  label: string;
  value?: Date;
  onChange: (date: Date) => void;
  placeholder?: string;
  /** Gaya kotak tambahan, misalnya kotak putih bergaris di dialog admin */
  className?: string;
};

/** Satu kolom tanggal (label + kotak abu) yang membuka kalender di popover. */
export function DateField({
  label,
  value,
  onChange,
  placeholder = "Select date",
  className,
  ...marks
}: DateFieldProps) {
  const [open, setOpen] = useState(false);
  const labelId = useId();

  function handleSelect(date: Date) {
    onChange(date);
    setOpen(false);
  }

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-2">
      <span id={labelId} className="text-caption text-text-secondary">
        {label}
      </span>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          aria-labelledby={labelId}
          aria-describedby={`${labelId}-value`}
          className={cn(
            "bg-surface-control rounded-control focus-visible:ring-ring flex h-12 w-full items-center gap-2 px-4 text-left outline-none focus-visible:ring-2",
            className,
          )}
        >
          <span
            id={`${labelId}-value`}
            className={cn(
              "text-body flex-1 truncate",
              value ? "text-text-primary" : "text-text-placeholder",
            )}
          >
            {value ? formatShortDate(value) : placeholder}
          </span>
          <Calendar className="text-icon-primary size-4 shrink-0" strokeWidth={2.25} aria-hidden />
        </PopoverTrigger>
        <PopoverContent>
          <MonthCalendar
            {...marks}
            {...(value ? { selected: value } : {})}
            onSelect={handleSelect}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
