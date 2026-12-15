import { Ellipsis, ListOrdered } from "lucide-react";
import { Panel } from "@/components/shared/panel";
import { PersonRow } from "@/components/shared/person-row";
import { Pill } from "@/components/shared/pill";
import { SquareButton } from "@/components/shared/square-button";
import type { QueueItem } from "../types";

function Trailing({ item }: { item: QueueItem }) {
  if (item.overdueDays) return <Pill tone="overdue">Menunggu {item.overdueDays} hari</Pill>;
  return <span className="text-caption text-text-secondary shrink-0">{item.submittedLabel}</span>;
}

/** Panel "Antrian berikutnya": pengajuan teratas yang menunggu keputusan. */
export function NextInQueuePanel({ items }: { items: QueueItem[] }) {
  return (
    <Panel
      title="Antrian berikutnya"
      icon={ListOrdered}
      actions={<SquareButton icon={Ellipsis} label="Opsi lain" />}
    >
      {items.length === 0 ? (
        <p className="text-body text-text-secondary px-3 py-8 text-center">
          Tidak ada pengajuan yang menunggu.
        </p>
      ) : (
        <ul className="flex flex-col">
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
