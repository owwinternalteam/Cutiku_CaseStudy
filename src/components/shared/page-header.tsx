import type { ReactNode } from "react";

type PageHeaderProps = {
  title: string;
  description?: string;
  actions?: ReactNode;
};

/** Judul besar halaman, deskripsi singkat, dan aksi di kanan. */
export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex flex-col gap-3">
        <h1 className="text-number text-text-primary sm:text-display">{title}</h1>
        {description ? <p className="text-body-lg text-text-secondary">{description}</p> : null}
      </div>
      {actions}
    </header>
  );
}
