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
import {
  GLASS_TILE,
  TONE_TINT,
  ToneIconBox,
  type IconTone,
} from "@/components/shared/tone-icon-box";

const RULE_STYLE: Record<GlobalRuleKey, { icon: LucideIcon; tone: IconTone }> = {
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
  const { icon, tone } = RULE_STYLE[rule.key];
  return (
    <article className={cn(GLASS_TILE, "flex flex-col gap-4", TONE_TINT[tone])}>
      <div className="flex items-center gap-2">
        <ToneIconBox icon={icon} tone={tone} />
        <h3 className="text-caption text-text-secondary">{rule.label}</h3>
      </div>
      <p className="text-body text-text-primary">{rule.value}</p>
    </article>
  );
}
