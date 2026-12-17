import { Clock, ListChecks, ListOrdered } from "lucide-react";
import { Panel } from "@/components/shared/panel";
import { PersonRow } from "@/components/shared/person-row";
import { Pill } from "@/components/shared/pill";
import { PanelMenu } from "@/components/shared/panel-menu";
import type { QueueItem } from "../types";

function Trailing({ item }: { item: QueueItem }) {
  if (item.overdueDays) return <Pill tone="overdue">Waiting {item.overdueDays} days</Pill>;
  return <span className="text-caption text-text-secondary shrink-0">{item.submittedLabel}</span>;
}

/** Panel "Antrian berikutnya": pengajuan teratas yang menunggu keputusan. */
export function NextInQueuePanel({ items }: { items: QueueItem[] }) {
  return (
    <Panel
      title="Next in queue"
      icon={ListOrdered}
      actions={
        <PanelMenu
          items={[
            { label: "Open approvals", href: "/admin/antrian", icon: <ListChecks /> },
            {
              label: "Show waiting too long",
              href: "/admin/antrian?filter=overdue",
              icon: <Clock />,
            },
          ]}
        />
      }
    >
      {items.length === 0 ? (
        <p className="text-body text-text-secondary px-3 py-8 text-center">
          No requests are waiting.
        </p>
      ) : (
        <ul className="flex flex-col gap-2">
          {items.map((item) => (
            <PersonRow
              key={item.id}
              name={item.name}
              subtitle={item.subtitle}
              {...(item.avatarSrc ? { avatarSrc: item.avatarSrc } : {})}
              trailing={<Trailing item={item} />}
            />
          ))}
        </ul>
      )}
    </Panel>
  );
}
