import { FileText, X } from "lucide-react";
import { formatFileSize } from "@/lib/format";
import { cn } from "@/lib/utils";

type FileRowProps = {
  file: File;
  /** Ditolak = baris merah (Figma 04d) */
  rejected: boolean;
  onRemove: () => void;
};

/** Baris file terpilih di bawah kotak upload, dengan tombol hapus. */
export function FileRow({ file, rejected, onRemove }: FileRowProps) {
  const size = formatFileSize(file.size);
  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-sm",
        rejected
          ? "bg-surface-danger-tint text-destructive py-2 pr-2 pl-3"
          : "border-border bg-card border py-3 pr-3 pl-4",
      )}
    >
      {rejected ? null : (
        <FileText className="text-icon-primary size-5 shrink-0" strokeWidth={2} aria-hidden />
      )}
      {rejected ? (
        <p className="text-body min-w-0 flex-1 truncate font-medium">
          {file.name} · {size}
        </p>
      ) : (
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p className="text-body text-text-primary truncate">{file.name}</p>
          <p className="text-caption text-text-secondary">{size}</p>
        </div>
      )}
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${file.name}`}
        className={cn(
          "flex size-8 shrink-0 items-center justify-center rounded-full transition-colors",
          rejected ? "hover:bg-surface-danger-soft" : "text-icon-primary hover:bg-surface-muted",
        )}
      >
        <X className="size-4" strokeWidth={2} aria-hidden />
      </button>
    </div>
  );
}
