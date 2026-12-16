import { ChevronRight } from "lucide-react";
import Link from "next/link";

type PanelLinkProps = { label: string; href: string };

/** Tombol kecil "History ›" / "Calendar ›" di kanan judul panel. */
export function PanelLink({ label, href }: PanelLinkProps) {
  return (
    <Link
      href={href}
      className="bg-surface-control rounded-control text-caption text-text-primary hover:bg-surface-muted focus-visible:ring-ring flex h-10 items-center gap-1 pr-2.5 pl-3.5 font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
    >
      {label}
      <ChevronRight className="text-icon-secondary size-4" aria-hidden />
    </Link>
  );
}
