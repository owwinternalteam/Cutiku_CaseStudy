"use client";

import { useState } from "react";

/**
 * Jalankan `adopt` setiap kali nilai dari URL berubah ke nilai baru (misalnya `?employee=` dari
 * pencarian global saat halamannya sudah terbuka). Nilai awal tidak dijalankan: pakai sebagai state awal.
 */
export function useAdoptParam(param: string | null, adopt: (value: string) => void) {
  const [last, setLast] = useState(param);
  if (param !== last) {
    setLast(param);
    if (param) adopt(param);
  }
}
