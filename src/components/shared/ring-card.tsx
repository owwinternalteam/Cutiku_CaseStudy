import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

type RingCardProps = {
  title: string;
  description: ReactNode;
  icon: LucideIcon;
  /** Isi cincin, 0 sampai 1 */
  ratio: number;
  ringValue: string;
  ringCaption: string;
  /** Biasanya StatFooter */
  footer: ReactNode;
};

const RING_RADIUS = 88;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;

/** Kartu ungu besar dengan cincin progres: "Out of office" (admin) dan "Annual leave remaining" (karyawan). */
export function RingCard({
  title,
  description,
  icon: Icon,
  ratio,
  ringValue,
  ringCaption,
  footer,
}: RingCardProps) {
  const filled = Math.min(Math.max(ratio, 0), 1);
  return (
    <article className="rounded-board shadow-glass relative flex min-h-56 flex-col justify-between overflow-hidden bg-(image:--gradient-out-of-office) p-3">
      <div className="flex items-start gap-3">
        <span className="rounded-control border-surface-divider bg-surface-glass-subtle text-icon-primary flex size-9 shrink-0 items-center justify-center border">
          <Icon className="size-4" strokeWidth={2.25} aria-hidden />
        </span>
        <div className="flex flex-col gap-1">
          <h3 className="text-title text-text-primary">{title}</h3>
          <div className="text-caption text-text-secondary">{description}</div>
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
            strokeDasharray={`${RING_LENGTH * filled} ${RING_LENGTH}`}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
          <p className="text-stat font-medium">{ringValue}</p>
          <p className="text-caption">{ringCaption}</p>
        </div>
      </div>

      <div className="relative">{footer}</div>
    </article>
  );
}
