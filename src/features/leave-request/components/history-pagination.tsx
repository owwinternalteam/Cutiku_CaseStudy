import Link from "next/link";
import { cn } from "@/lib/utils";

type HistoryPaginationProps = {
  shown: number;
  total: number;
  page: number;
  pageCount: number;
  /** Search params filter yang sedang aktif, dipertahankan saat pindah halaman */
  query: Record<string, string>;
};

const BUTTON =
  "rounded-control border-border bg-card text-body flex h-11 items-center border px-4.5 font-medium";

function pageHref(query: Record<string, string>, page: number) {
  const params = new URLSearchParams(query);
  if (page > 1) params.set("page", String(page));
  else params.delete("page");
  const search = params.toString();
  return search ? `/riwayat?${search}` : "/riwayat";
}

function PageButton(props: { label: string; href: string; disabled: boolean }) {
  if (props.disabled) {
    return (
      <span aria-disabled className={cn(BUTTON, "text-text-placeholder")}>
        {props.label}
      </span>
    );
  }
  return (
    <Link
      href={props.href}
      className={cn(BUTTON, "text-text-primary hover:bg-surface-muted transition-colors")}
    >
      {props.label}
    </Link>
  );
}

/** "Showing 8 of 14 requests" + Previous/Next (Figma 05). */
export function HistoryPagination({
  shown,
  total,
  page,
  pageCount,
  query,
}: HistoryPaginationProps) {
  return (
    <nav aria-label="Pagination" className="flex items-center justify-between gap-3">
      <p className="text-caption text-text-secondary">
        Showing {shown} of {total} requests
      </p>
      <div className="flex gap-2">
        <PageButton label="Previous" href={pageHref(query, page - 1)} disabled={page <= 1} />
        <PageButton label="Next" href={pageHref(query, page + 1)} disabled={page >= pageCount} />
      </div>
    </nav>
  );
}
