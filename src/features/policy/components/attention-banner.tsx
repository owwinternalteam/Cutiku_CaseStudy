import { CircleAlert } from "lucide-react";
import Link from "next/link";

type AttentionBannerProps = {
  title: string;
  message: string;
  linkLabel: string;
  href: string;
};

/** Banner gelap untuk satu kasus yang perlu dicek admin sebelum aktivasi. */
export function AttentionBanner({ title, message, linkLabel, href }: AttentionBannerProps) {
  return (
    <div
      role="status"
      className="rounded-banner shadow-raised flex flex-col gap-4 bg-(image:--gradient-banner) p-4 sm:flex-row sm:items-center sm:pl-5"
    >
      <div className="flex flex-1 items-start gap-4">
        <span className="text-text-inverse shadow-pill flex size-9 shrink-0 items-center justify-center rounded-sm bg-(image:--gradient-overdue)">
          <CircleAlert className="size-4" strokeWidth={2.5} aria-hidden />
        </span>
        <div className="flex flex-col gap-1">
          <p className="text-body-lg text-text-inverse">{title}</p>
          <p className="text-caption text-text-inverse/75">{message}</p>
        </div>
      </div>
      <Link
        href={href}
        className="rounded-control bg-surface-default text-body text-text-primary self-start px-4 py-3 sm:self-auto"
      >
        {linkLabel}
      </Link>
    </div>
  );
}
