import { cn } from "@/lib/utils";

const ITEMS = [
  { label: "Leave", swatch: "bg-(image:--gradient-kind-annual)" },
  { label: "Late arrival / early leave", swatch: "bg-(image:--gradient-kind-late)" },
  { label: "WFH", swatch: "bg-(image:--gradient-kind-wfh)" },
  { label: "Pending", swatch: "border-text-secondary border border-dashed" },
  { label: "Public holiday / collective leave", swatch: "bg-surface-muted" },
];

/** Keterangan warna kalender. `note` tampil di kanan, misalnya batasan privasi. */
export function CalendarLegend({ note }: { note?: string }) {
  return (
    <div className="text-caption text-text-secondary flex flex-wrap items-center gap-x-4 gap-y-2 px-3">
      <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
        {ITEMS.map((item) => (
          <li key={item.label} className="flex items-center gap-1.5">
            <span aria-hidden className={cn("h-2.5 w-4 rounded-md", item.swatch)} />
            {item.label}
          </li>
        ))}
      </ul>
      {note ? <p className="sm:ml-auto">{note}</p> : null}
    </div>
  );
}
