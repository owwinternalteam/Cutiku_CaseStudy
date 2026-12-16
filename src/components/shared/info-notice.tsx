import type { ReactNode } from "react";

type InfoNoticeProps = {
  title?: string;
  children: ReactNode;
};

/** Kotak keterangan krem (Figma "Alert / Info"), misalnya status pembatalan atau batasan aksi. */
export function InfoNotice({ title, children }: InfoNoticeProps) {
  return (
    <div
      role="status"
      className="border-surface-warning bg-surface-warning-soft flex flex-col gap-1 rounded-md border px-4.5 py-3.5"
    >
      {title ? <p className="text-body text-text-primary font-medium">{title}</p> : null}
      <p className="text-caption text-text-secondary">{children}</p>
    </div>
  );
}
