# 0004. Notifikasi email lewat Resend (REST API, tanpa SDK)

- Status: diusulkan
- Tanggal: 2026-12-16
- Pengusul: Dono

## Konteks

B-04 meminta kabar penting juga dikirim lewat email, bukan hanya in-app (B-03). Copy di Figma sudah
menjanjikannya, misalnya "We'll notify you in-app and by email" di konfirmasi pembatalan. Kejadian
yang perlu email sama dengan notifikasi in-app:

- **Karyawan:** pengajuan disetujui/ditolak, pembatalan diputuskan, saldo dikoreksi HR.
- **Admin:** pengajuan baru, permintaan batal, pengingat antrian yang menunggu lebih dari 2 hari kerja.

Supabase hanya mengirim email Auth (undangan, reset password). Untuk email transaksional seperti ini
kita butuh layanan pengirim sendiri, beserta API key. Itu termasuk keputusan stack, jadi perlu ADR
sebelum ada kode.

## Keputusan

Kirim email transaksional lewat **Resend**, dipanggil dengan `fetch` ke REST API-nya dari server.
Tidak memakai SDK, jadi tidak ada dependency npm baru.

- **Pengiriman:** satu fungsi `sendEmail({ to, subject, text, html })` di `src/lib/email.ts`, hanya
  dipanggil dari server.
- **Pemicu:** server action yang membuat notifikasi in-app memanggilnya setelah baris `notifications`
  tersimpan. Jadi satu kejadian menghasilkan in-app dan email sekaligus.
- **Template:** teks email ada di `features/notification/email-templates.ts`, memakai pesan yang sama
  dengan notifikasi in-app. Setiap email berisi tautan ke halaman terkait (detail pengajuan atau
  antrian).
- **Rahasia:** API key ada di env server `RESEND_API_KEY` (Vercel + `.env.local`), tidak pernah
  memakai prefix `NEXT_PUBLIC_`. `.env.example` diberi nama variabelnya saja.

## Alternatif yang ditolak

- **Nodemailer + SMTP:** menambah dependency. Koneksi SMTP juga kurang cocok untuk fungsi serverless
  di Vercel (lambat dan sering timeout).
- **SDK `resend` atau React Email:** menambah dependency. Untuk beberapa template teks sederhana,
  `fetch` biasa sudah cukup. Bisa ditinjau ulang lewat ADR baru kalau butuh email berdesain.
- **SendGrid / Postmark:** fungsinya setara. Resend dipilih karena API-nya paling ringkas, ada
  integrasi Vercel, dan ada paket gratis untuk skala tim kecil.
- **Email dari trigger database (Supabase Edge Function):** logikanya terpecah ke tempat kedua
  (Deno). Sulit dites bersama kode Next.js.

## Konsekuensi

- **Domain pengirim harus diverifikasi di Resend** (record DNS). Ini tugas pemilik repo/infra
  (Udin). Sebelum verifikasi, email hanya bisa dikirim ke alamat pemilik akun Resend.
- **Gagal kirim email tidak boleh menggagalkan aksi utama.** Approval tetap tersimpan dan
  notifikasi in-app tetap ada. Kegagalan dicatat untuk dikirim ulang.
- **Tanpa `RESEND_API_KEY`** (lokal, preview PR), `sendEmail` tidak mengirim apa pun. Pengembangan
  tetap jalan tanpa akun Resend.
- **Pengiriman tidak dites ke layanan asli.** Yang dites adalah isi template (teks, tautan) dan
  bahwa aksi tetap berhasil saat pengiriman gagal.
- **Aturan untuk AI dan tim:**
  - Jangan panggil API email dari Client Component.
  - Jangan menambah layanan email lain.
  - Teks email mengikuti aturan copy UI (bahasa Inggris, menyapa dengan "you").
