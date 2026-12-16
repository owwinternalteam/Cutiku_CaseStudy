import { ClipboardList } from "lucide-react";
import type { ReactNode } from "react";

/** Info bahwa jenis cuti diisi dari template aturan umum di Indonesia. `action` = tombol reset. */
export function TemplateBanner({ action }: { action: ReactNode }) {
  return (
    <section className="flex flex-col gap-3 rounded-md bg-(image:--gradient-banner-soft) px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-caption text-text-primary flex items-start gap-3 sm:items-center">
        <ClipboardList className="text-icon-primary size-4.5 shrink-0" aria-hidden />
        We&apos;ve prepared leave types based on common rules in Indonesia. Adjust them to your
        company policy.
      </p>
      {action}
    </section>
  );
}
