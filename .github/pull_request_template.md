## Apa yang berubah

<!-- 1-3 kalimat. Sertakan kode PRD, misal K-03 -->

Kode PRD:
Issue: closes #

## Screenshot / video

<!-- Wajib untuk perubahan UI: HP (375px) dan desktop -->

## Checklist

- [ ] `pnpm check` hijau di lokal
- [ ] Sudah cek `COMPONENTS.md`, `src/lib`, `src/domain`: tidak bikin kembaran
- [ ] Tidak ada dead code, `console.log`, atau kode yang di-comment
- [ ] Nama sesuai `CONTEXT.md`; istilah baru sudah ditambahkan
- [ ] Logika bisnis di `src/domain` dan ada test
- [ ] Warna/spacing pakai token, tidak hardcode
- [ ] State loading, kosong, dan error ada, copy sesuai PRD
- [ ] Komponen shared baru dicatat di `COMPONENTS.md`
- [ ] Migration DB (kalau ada) punya RLS policy dan `pnpm db:types` sudah dijalankan
- [ ] Sudah baca ulang diff hasil AI baris per baris

## Catatan untuk reviewer

<!-- Bagian yang perlu dicek lebih teliti, keputusan yang diambil, atau yang sengaja belum dikerjakan -->
