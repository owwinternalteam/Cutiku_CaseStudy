import { formatDateTime } from "@/lib/format";
import type { ActivityEntry } from "../types";

/** ` · "Overtime"` atau ` · system` */
function noteText(note: string | undefined): string {
  if (!note) return "";
  return note === "system" ? " · system" : ` · "${note}"`;
}

/** Daftar riwayat aktivitas: titik, kalimat, waktu, dan alasan (Figma 13b, 13h). */
export function ActivityLog({ entries }: { entries: ActivityEntry[] }) {
  if (entries.length === 0) {
    return <p className="text-body text-text-secondary py-6 text-center">No activity yet.</p>;
  }
  return (
    <ol className="flex flex-col gap-4">
      {entries.map((entry) => (
        <li key={entry.id} className="flex gap-3">
          <span
            aria-hidden
            className={
              entry.kind === "balance"
                ? "bg-status-approved mt-2 size-1.5 shrink-0 rounded-full"
                : "bg-text-placeholder mt-2 size-1.5 shrink-0 rounded-full"
            }
          />
          <div className="flex min-w-0 flex-col gap-1">
            <p className="text-body text-text-primary">{entry.message}</p>
            <p className="text-caption text-text-secondary">
              {formatDateTime(entry.at)}
              {noteText(entry.note)}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
