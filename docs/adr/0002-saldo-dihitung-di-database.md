# 0002. Saldo dihitung di database dari buku mutasi

- Status: diterima
- Tanggal: 2026-12-14

## Konteks

Goal utama PRD: saldo yang dilihat karyawan dan admin selalu sama. Saldo berubah dari banyak sumber: jatah 1 Januari, prorata, cuti bersama, pengajuan (ditahan, dipotong, dikembalikan), koreksi admin, dan hangus. Kalau tiap layar menghitung sendiri, angkanya pasti beda.

## Keputusan

- Setiap perubahan saldo dicatat sebagai baris di tabel `balance_ledger` (jenis, jumlah hari +/-, referensi pengajuan/koreksi, pelaku, waktu).
- Saldo tersedia, terpakai, dan ditahan dihitung oleh **satu** view/fungsi Postgres (`employee_balances`).
- Perubahan status pengajuan dan penulisan ledger terjadi di **satu transaksi** (fungsi Postgres yang dipanggil dari Server Action).
- Rincian saldo (K-02) cukup menampilkan isi ledger.
- Perhitungan hari kerja ada di `src/domain/working-days.ts` dan dipakai untuk menampilkan ringkasan form; angka final yang disimpan tetap divalidasi ulang di server.

## Alternatif yang ditolak

- Kolom `saldo` yang di-update langsung: tidak ada jejak, susah dicek saat angka salah.
- Hitung di client: beranda dan kartu approval bisa beda.

## Konsekuensi

Client tidak boleh menghitung saldo sendiri, hanya membaca `employee_balances`. Koreksi saldo = baris ledger baru, bukan edit baris lama.
