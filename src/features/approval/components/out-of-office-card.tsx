import { DoorOpen } from "lucide-react";
import { formatCount, formatPercent } from "@/lib/format";
import { StatFooter } from "./stat-footer";

type OutOfOfficeCardProps = { count: number; total: number; href: string };

const RING_RADIUS = 88;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;

/** Kartu ungu besar: berapa persen tim tidak di kantor hari ini. */
export function OutOfOfficeCard({ count, total, href }: OutOfOfficeCardProps) {
  const ratio = total > 0 ? count / total : 0;
  return (
    <article className="rounded-board shadow-glass relative flex min-h-56 flex-col justify-between overflow-hidden bg-(image:--gradient-out-of-office) p-3">
      <div className="flex items-start gap-3">
        <span className="rounded-control border-surface-divider bg-surface-glass-subtle text-icon-primary flex size-9 shrink-0 items-center justify-center border">
          <DoorOpen className="size-4" strokeWidth={2.25} aria-hidden />
        </span>
        <div className="flex flex-col gap-1">
          <h3 className="text-title text-text-primary">Tidak di kantor</h3>
          <p className="text-caption text-text-secondary">Hari ini</p>
        </div>
      </div>

      <div className="text-text-inverse pointer-events-none absolute top-10 right-4 size-40 sm:top-4 sm:right-6 sm:size-48">
        <svg viewBox="0 0 200 200" className="size-full -rotate-90" aria-hidden>
          <circle
            cx="100"
            cy="100"
            r={RING_RADIUS}
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.5"
            strokeDasharray="2 4"
          />
          <circle
            cx="100"
            cy="100"
            r={RING_RADIUS}
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={`${RING_LENGTH * ratio} ${RING_LENGTH}`}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
          <p className="text-stat font-medium">{formatPercent(count, total)}</p>
          <p className="text-caption">
            {count} dari {total} orang
          </p>
        </div>
      </div>

      <div className="relative">
        <StatFooter
          value={formatCount(count)}
          caption="Tim tidak di kantor"
          href={href}
          linkLabel="Lihat siapa saja yang tidak di kantor"
        />
      </div>
    </article>
  );
}
