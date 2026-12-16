import type { LucideIcon } from "lucide-react";
import { useId } from "react";
import { Switch } from "@/components/ui/switch";
import { ToneIconBox, type IconTone } from "@/components/shared/tone-icon-box";

type ToggleRowProps = {
  icon: LucideIcon;
  tone: IconTone;
  title: string;
  description: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
};

/** Baris pengaturan on/off di drawer jenis cuti: ikon, judul, penjelasan, dan toggle. */
export function ToggleRow({
  icon,
  tone,
  title,
  description,
  checked,
  onCheckedChange,
}: ToggleRowProps) {
  const titleId = useId();
  return (
    <div className="border-border flex items-center gap-4 rounded-md border px-4 py-3">
      <ToneIconBox icon={icon} tone={tone} size="md" />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p id={titleId} className="text-body text-text-primary">
          {title}
        </p>
        <p className="text-caption text-text-secondary">{description}</p>
      </div>
      <Switch checked={checked} onCheckedChange={onCheckedChange} aria-labelledby={titleId} />
    </div>
  );
}
