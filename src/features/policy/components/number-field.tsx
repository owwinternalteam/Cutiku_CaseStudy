import { useId, type ComponentProps } from "react";
import { cn } from "@/lib/utils";

type NumberFieldProps = Omit<ComponentProps<"input">, "type" | "id"> & {
  label: string;
  /** Satuan di kanan kotak: "days", "months", "% of team" */
  unit: string;
  hint?: string;
  error?: string | undefined;
};

/** Isian angka kecil dengan satuan di sampingnya (drawer aturan umum). */
export function NumberField({ label, unit, hint, error, className, ...props }: NumberFieldProps) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-caption text-text-primary">
        {label}
      </label>
      <div className="flex items-center gap-2">
        <input
          id={id}
          type="number"
          aria-invalid={error ? true : undefined}
          className={cn(
            "border-border bg-surface-default text-body text-text-primary focus-visible:ring-ring aria-invalid:border-surface-danger rounded-control h-10 w-22 border px-3.5 outline-none focus-visible:ring-2",
            className,
          )}
          {...props}
        />
        <span className="text-caption text-text-secondary">{unit}</span>
      </div>
      {hint ? <p className="text-caption text-text-secondary">{hint}</p> : null}
      {error ? (
        <p role="alert" className="text-caption text-surface-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
