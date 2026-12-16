import { toast as sonner } from "sonner";

/** Copy bawaan kalau pemanggil tidak punya pesan error yang lebih spesifik. */
export const DEFAULT_ERROR_MESSAGE = "Something went wrong. Please try again.";

/**
 * Satu pintu untuk toast, supaya gaya dan copy konsisten.
 * Pesan singkat, kalimat lengkap, contoh: "Sari's request approved."
 */
export const toast = {
  success: (message: string) => sonner.success(message),
  error: (message: string = DEFAULT_ERROR_MESSAGE) => sonner.error(message),
};
