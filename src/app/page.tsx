import { redirect } from "next/navigation";

// Sementara: beranda karyawan belum ada, jadi langsung ke dashboard admin.
// Ganti dengan beranda karyawan (K-01) begitu login dan role sudah jalan.
export default function Home() {
  redirect("/admin");
}
