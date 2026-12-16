"use server";

import { revalidatePath } from "next/cache";
import type { AppRole } from "@/components/shared/app-shell";
import { markAllNotificationsRead } from "./queries";

/**
 * "Mark all as read" di halaman notifikasi dan dropdown lonceng.
 * Sementara role dikirim dari tombol; setelah B-01 tersambung Supabase, user dan role dibaca dari sesi.
 */
export async function markAllNotificationsReadAction(role: AppRole): Promise<void> {
  await markAllNotificationsRead(role === "admin" ? "admin" : "employee");
  // Badge di menu dan lonceng ada di semua halaman
  revalidatePath("/", "layout");
}
