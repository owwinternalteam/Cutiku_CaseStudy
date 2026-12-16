import Image from "next/image";
import { cn } from "@/lib/utils";

type PersonAvatarProps = {
  name: string;
  src?: string;
  size?: "md" | "lg";
  className?: string;
};

/** "Rina Anggraini" → "RA" */
export function getInitials(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();
}

/** Foto karyawan. Tanpa foto, tampil inisial nama. */
export function PersonAvatar({ name, src, size = "md", className }: PersonAvatarProps) {
  const box = size === "md" ? "size-10" : "size-11";
  if (!src) {
    return (
      <span
        aria-hidden
        className={cn(
          box,
          "rounded-control bg-surface-neutral text-caption text-text-secondary flex shrink-0 items-center justify-center",
          className,
        )}
      >
        {getInitials(name)}
      </span>
    );
  }
  return (
    <Image
      src={src}
      alt=""
      width={44}
      height={44}
      className={cn(box, "rounded-control shrink-0 object-cover", className)}
    />
  );
}
