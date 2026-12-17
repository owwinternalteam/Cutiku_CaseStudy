import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Ukuran teks, radius, dan bayangan kustom dari globals.css perlu didaftarkan,
// kalau tidak tailwind-merge mengira `text-caption` itu warna dan membuangnya.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: ["display", "stat", "number", "title", "body-lg", "body", "caption"] }],
      rounded: [{ rounded: ["control", "banner", "board"] }],
      shadow: [
        {
          shadow: ["raised", "glass", "pill", "bar", "drawer", "dialog", "knob", "popover", "menu"],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
