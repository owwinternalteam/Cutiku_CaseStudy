import { DoorOpen } from "lucide-react";
import { RingCard } from "@/components/shared/ring-card";
import { StatFooter } from "@/components/shared/stat-footer";
import { formatCount, formatPercent } from "@/lib/format";

type OutOfOfficeCardProps = { count: number; total: number; href: string };

/** Kartu ungu besar: berapa persen tim tidak di kantor hari ini. */
export function OutOfOfficeCard({ count, total, href }: OutOfOfficeCardProps) {
  return (
    <RingCard
      title="Out of office"
      description="Today"
      icon={DoorOpen}
      ratio={total > 0 ? count / total : 0}
      ringValue={formatPercent(count, total)}
      ringCaption={`${count} of ${total} people`}
      footer={
        <StatFooter
          value={formatCount(count)}
          caption="Team out of office"
          href={href}
          linkLabel="See who is out of office"
        />
      }
    />
  );
}
