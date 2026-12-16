import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type StatFooterProps = {
  value: string;
  caption?: string;
  href: string;
  linkLabel: string;
  /** inline: angka besar + keterangan sebaris. stacked: kalimat + keterangan di bawahnya */
  layout?: "inline" | "stacked";
};

/** Bagian bawah kartu ringkasan: angka (atau kalimat) dan tombol panah. */
export function StatFooter({
  value,
  caption,
  href,
  linkLabel,
  layout = "inline",
}: StatFooterProps) {
  const stacked = layout === "stacked";
  return (
    <div className="bg-surface-glass flex items-center gap-3 rounded-md py-2 pr-2 pl-5 backdrop-blur-xl">
      <div className={cn("flex min-w-0 flex-1 gap-3", stacked ? "flex-col gap-1" : "items-center")}>
        <p className={stacked ? "text-body text-text-primary" : "text-number text-text-primary"}>
          {value}
        </p>
        {caption ? <p className="text-caption text-text-secondary truncate">{caption}</p> : null}
      </div>
      <Link
        href={href}
        aria-label={linkLabel}
        className="rounded-control bg-primary text-primary-foreground flex size-10 shrink-0 items-center justify-center transition-opacity hover:opacity-80"
      >
        <ArrowRight className="size-5" strokeWidth={2.25} />
      </Link>
    </div>
  );
}
