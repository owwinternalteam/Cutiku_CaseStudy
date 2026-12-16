import { CalendarCheck, User } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type PreviewMetricProps = {
  icon: ReactNode;
  iconClass: string;
  cardClass: string;
  label: string;
  value: string;
  note: string;
};

function PreviewMetric({ icon, iconClass, cardClass, label, value, note }: PreviewMetricProps) {
  return (
    <div
      className={cn("border-card/80 flex flex-1 flex-col gap-3.5 rounded-md border p-5", cardClass)}
    >
      <span
        className={cn(
          "text-text-inverse rounded-control flex size-9 items-center justify-center",
          iconClass,
        )}
      >
        {icon}
      </span>
      <span className="text-caption text-text-secondary font-medium">{label}</span>
      <span className="text-display text-text-primary font-medium">{value}</span>
      <span className="text-caption text-text-secondary">{note}</span>
    </div>
  );
}

/** Panel kiri halaman login: logo, pratinjau produk, dan tagline (Figma 01). Dekoratif saja. */
export function BrandPanel() {
  return (
    <div className="hidden flex-col justify-between gap-10 bg-(image:--gradient-auth-brand) px-14 py-12 lg:flex">
      <Image src="/logo.svg" alt="Cutiku" width={138} height={44} priority />
      <div
        aria-hidden
        className="rounded-board bg-card/90 shadow-bar border-card flex flex-col gap-3 border p-4"
      >
        <div className="flex gap-2.5">
          <PreviewMetric
            icon={<User className="size-4" strokeWidth={2.25} />}
            iconClass="bg-(image:--gradient-kind-annual)"
            cardClass="bg-(image:--gradient-preview-annual)"
            label="Annual leave remaining"
            value="6 days"
            note="of 12 days · expires 31 Dec"
          />
          <PreviewMetric
            icon={<CalendarCheck className="size-4" strokeWidth={2.25} />}
            iconClass="bg-(image:--gradient-kind-wfh)"
            cardClass="bg-(image:--gradient-kpi-info)"
            label="WFH this month"
            value="2 / 4"
            note="Resets 1 Jan 2027"
          />
        </div>
        <div className="bg-surface-control flex items-center justify-between gap-3 rounded-md px-4.5 py-3.5">
          <div className="flex flex-col gap-0.5">
            <span className="text-body text-text-primary font-medium">Annual leave · 2 days</span>
            <span className="text-caption text-text-secondary">
              17–18 Dec 2026 · Synced with HR
            </span>
          </div>
          <span className="text-caption text-text-inverse bg-surface-success-bright rounded-xs px-2.5 py-1 font-medium">
            Approved
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <p className="text-display text-text-primary">
          Leave, late arrivals, and WFH in one place.
        </p>
        <p className="text-body-lg text-text-secondary">
          The balance you see is always the same one HR sees.
        </p>
      </div>
    </div>
  );
}
