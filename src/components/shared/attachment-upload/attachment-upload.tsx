"use client";

import { useId, useState, type ChangeEvent, type DragEvent } from "react";
import {
  ATTACHMENT_MIME_TYPES,
  checkAttachment,
  MAX_ATTACHMENT_MB,
  type AttachmentProblem,
} from "@/domain/attachment";
import { cn } from "@/lib/utils";
import { FileRow } from "./file-row";

type AttachmentUploadProps = {
  /** Contoh: "Attachment (doctor's note) · Required" */
  label: string;
  /** Baris kecil di kotak upload */
  hint?: string;
  value: File | null;
  onChange: (file: File | null) => void;
  /** Error dari form, misalnya lampiran wajib tapi belum diisi */
  error?: string;
};

// Teks dari Figma 04d. "wrong_type" belum ada di Figma/PRD
const PROBLEM_MESSAGE: Record<AttachmentProblem, string> = {
  too_large: `Maximum file size is ${MAX_ATTACHMENT_MB} MB.`,
  wrong_type: "Only JPG, PNG or PDF files are allowed.",
};

/** Upload lampiran (JPG/PNG/PDF, maks 5 MB): seret atau pilih file. Hanya menyimpan File, upload ke Storage di server action. */
export function AttachmentUpload({
  label,
  hint = `JPG, PNG or PDF, max ${MAX_ATTACHMENT_MB} MB.`,
  value,
  onChange,
  error,
}: AttachmentUploadProps) {
  const id = useId();
  const [dragging, setDragging] = useState(false);
  const [rejected, setRejected] = useState<{ file: File; problem: AttachmentProblem } | null>(null);

  function pick(file: File | undefined) {
    if (!file) return;
    const problem = checkAttachment(file);
    setRejected(problem ? { file, problem } : null);
    onChange(problem ? null : file);
  }

  function handleInput(event: ChangeEvent<HTMLInputElement>) {
    pick(event.target.files?.[0]);
    event.target.value = "";
  }

  function handleDrop(event: DragEvent) {
    event.preventDefault();
    setDragging(false);
    pick(event.dataTransfer.files[0]);
  }

  const message = rejected ? PROBLEM_MESSAGE[rejected.problem] : error;
  const shownFile = rejected?.file ?? value;

  return (
    <div className="flex flex-col gap-2">
      <span id={`${id}-label`} className="text-caption text-text-primary font-medium">
        {label}
      </span>
      <label
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={cn(
          "bg-surface-control rounded-control focus-within:ring-ring flex cursor-pointer flex-col items-center gap-1 border border-dashed px-4 py-3.5 text-center transition-colors focus-within:ring-2",
          message ? "border-destructive" : "border-border",
          dragging && "border-ring bg-palette-primary-bg",
        )}
      >
        <span className="text-body text-text-primary font-medium">
          Drag a file here or choose file
        </span>
        <span className="text-caption text-text-secondary">{hint}</span>
        <input
          id={id}
          type="file"
          aria-labelledby={`${id}-label`}
          accept={ATTACHMENT_MIME_TYPES.join(",")}
          onChange={handleInput}
          aria-invalid={message ? true : undefined}
          aria-describedby={message ? `${id}-error` : undefined}
          className="sr-only"
        />
      </label>
      {shownFile ? (
        <FileRow
          file={shownFile}
          rejected={Boolean(rejected)}
          onRemove={() => {
            setRejected(null);
            onChange(null);
          }}
        />
      ) : null}
      {message ? (
        <p id={`${id}-error`} className="text-caption text-destructive font-medium">
          {message}
        </p>
      ) : null}
    </div>
  );
}
