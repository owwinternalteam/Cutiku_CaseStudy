import {
  BellRing,
  CalendarPlus,
  CalendarX2,
  History,
  Hourglass,
  SunMoon,
  UserPlus,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { GlobalRule, GlobalRuleKey } from "../types";

type RuleTone = "violet" | "rose" | "orange" | "blue";

// Warna per kolom sesuai Figma: tint tile + gradient ikon dari warna yang sama.
const TONE_STYLE: Record<RuleTone, { tile: string; icon: string }> = {
  violet: {
    tile: "[--tile-tint:var(--gradient-tile-violet)]",
    icon: "bg-(image:--gradient-kind-annual)",
  },
  rose: {
    tile: "[--tile-tint:var(--gradient-tile-rose)]",
    icon: "bg-(image:--gradient-kind-sick)",
  },
  orange: {
    tile: "[--tile-tint:var(--gradient-tile-orange)]",
    icon: "bg-(image:--gradient-kind-late)",
  },
  blue: {
    tile: "[--tile-tint:var(--gradient-tile-blue)]",
    icon: "bg-(image:--gradient-kind-wfh)",
  },
};

const RULE_STYLE: Record<GlobalRuleKey, { icon: LucideIcon; tone: RuleTone }> = {
  "annual-allowance": { icon: CalendarPlus, tone: "violet" },
  "unused-balance": { icon: CalendarX2, tone: "rose" },
  "new-employees": { icon: UserPlus, tone: "orange" },
  "waiting-period": { icon: Hourglass, tone: "blue" },
  "past-dates": { icon: History, tone: "violet" },
  "overdue-reminder": { icon: BellRing, tone: "rose" },
  "team-capacity": { icon: Users, tone: "orange" },
  "half-day-units": { icon: SunMoon, tone: "blue" },
};

/** Satu tile aturan umum: ikon, nama aturan, dan nilainya. */
export function RuleTile({ rule }: { rule: GlobalRule }) {
  const { icon: Icon, tone } = RULE_STYLE[rule.key];
  const style = TONE_STYLE[tone];
  return (
    <article
      className={cn(
        "border-surface-glass flex flex-col gap-4 rounded-md border p-3 [background:var(--tile-tint),var(--surface-glass)]",
        style.tile,
      )}
    >
      <div className="flex items-center gap-2">
        <span
          aria-hidden
          className={cn(
            "rounded-control text-icon-inverse flex size-9 shrink-0 items-center justify-center",
            style.icon,
          )}
        >
          <Icon className="size-4" strokeWidth={2.25} />
        </span>
        <h3 className="text-caption text-text-secondary">{rule.label}</h3>
      </div>
      <p className="text-body text-text-primary">{rule.value}</p>
    </article>
  );
}
