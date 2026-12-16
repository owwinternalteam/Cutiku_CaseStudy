"use server";

import { revalidatePath } from "next/cache";
import { markAllNotificationsRead } from "./queries";

/** "Mark all as read" di halaman notifikasi dan dropdown lonceng. */
export async function markAllNotificationsReadAction(): Promise<void> {
  await markAllNotificationsRead();
  // Badge di menu dan lonceng ada di semua halaman karyawan
  revalidatePath("/", "layout");
}
