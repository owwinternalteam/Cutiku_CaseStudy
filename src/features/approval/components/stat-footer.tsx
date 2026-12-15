import { ArrowRight } from "lucide-react";
import Link from "next/link";

type StatFooterProps = {
  value: string;
  caption?: string;
  href: string;
  linkLabel: string;
};

/** Bagian bawah kartu ringkasan: angka besar dan tombol panah. */
export function StatFooter({ value, caption, href, linkLabel }: StatFooterProps) {
  return (
    <div className="bg-surface-glass flex items-center gap-3 rounded-md py-2 pr-2 pl-5 backdrop-blur-xl">
      <p className="text-number text-text-primary">{value}</p>
      {caption ? (
        <p className="text-caption text-text-secondary flex-1 truncate">{caption}</p>
      ) : (
        <span className="flex-1" />
      )}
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
