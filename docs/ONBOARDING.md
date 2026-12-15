# Onboarding tim HR Cuti (untuk pemula)

## Mulai dari sini

Panduan ini buat **Anton, Udin, dan Dono**: kalian gak perlu jadi developer untuk ikut ngoding aplikasi HR Cuti. Kalian cukup bisa copy-paste perintah, ngobrol dengan Claude Code, dan cek hasilnya di browser, persis seperti review desain.

Udin sudah menyiapkan repo dan struktur folder awalnya. Tugas kalian: ambil (pull) project itu sekali, lalu kerjakan bagian masing-masing tanpa saling tabrakan.

Repo tim: **`https://github.com/owwinternalteam/Cutiku_CaseStudy`**.

Setelah selesai baca dan ikuti panduan ini, kamu bisa:

- [ ] Buka aplikasi HR Cuti di laptop sendiri
- [ ] Minta Claude Code mengerjakan satu layar sesuai desain Figma
- [ ] Kirim hasilnya ke tim untuk di-review (Pull Request)
- [ ] Tahu bagian mana yang jadi tanggung jawabmu

## Kamus Git ala desainer

Git itu mirip version history di Figma, tapi untuk kode. Istilah yang bakal sering kamu dengar:

| Istilah           | Artinya                                                                               | Kalau di Figma                                  |
| ----------------- | ------------------------------------------------------------------------------------- | ----------------------------------------------- |
| Repo (repository) | Folder project bersama yang disimpan di GitHub                                        | File Figma tim                                  |
| Clone             | Download repo ke laptop pertama kali                                                  | Duplicate file ke drafts                        |
| Pull              | Ambil perubahan terbaru dari GitHub ke laptop                                         | Buka file dan lihat update dari teman           |
| `main`            | Versi utama yang sudah disetujui dan jadi aplikasi asli                               | Halaman "Final / Ready for dev"                 |
| Branch            | Salinan kerja pribadi untuk satu tugas, gak ganggu `main`                             | Branch di Figma                                 |
| Commit            | Simpan satu titik perubahan dengan catatan singkat                                    | Save to version history dengan nama             |
| Push              | Upload commit dari laptop ke GitHub                                                   | Publish perubahan                               |
| Pull Request (PR) | Minta teman review branch-mu sebelum digabung ke `main`                               | Request review / merge branch                   |
| Merge             | Gabungkan branch yang sudah disetujui ke `main`                                       | Merge branch ke main file                       |
| Conflict          | Dua orang ubah baris yang sama, Git bingung pilih yang mana                           | Dua orang edit frame yang sama                  |
| Terminal          | Aplikasi tempat ngetik perintah (di Mac: app **Terminal**)                            | —                                               |
| Claude Code       | AI yang ngoding di laptopmu lewat Terminal, bisa juga menjalankan perintah Git buatmu | Asisten yang bisa langsung bikin dan edit frame |

Yang penting diingat: kamu selalu kerja di **branch sendiri**, gak pernah langsung di `main`. `main` cuma berubah lewat PR yang sudah di-review.

## Persiapan sekali (sekitar 45 menit)

Bagian ini cuma dilakukan sekali di awal. Caranya: buka app **Terminal** (Cmd + Spasi, ketik "Terminal"), lalu copy-paste perintah satu per satu dan tekan Enter. Tunggu sampai selesai sebelum perintah berikutnya. Kalau diminta password, itu password login Mac kamu (hurufnya memang gak kelihatan saat diketik).

### 1. Terima undangan

1. **GitHub:** buka email undangan dari GitHub, klik **View invitation** → **Accept**. Belum punya akun? Daftar dulu di github.com pakai email yang sama dengan undangan. Undangan hangus dalam 7 hari.
2. **Supabase** (database aplikasi): buka email undangan dari Supabase dan terima. Di sini nanti kamu ambil "kunci" untuk menyambungkan aplikasi ke database.
3. Kirim username GitHub kamu ke Udin.

### 2. Pasang aplikasi

Pasang **VS Code** dari code.visualstudio.com (editor buat lihat file). Lalu di Terminal:

```bash
# Homebrew: "App Store" versi Terminal
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

Di akhir instalasi Homebrew ada tulisan **Next steps** berisi 2–3 perintah. Copy-paste dan jalankan perintah itu juga, lalu tutup dan buka lagi Terminal.

```bash
brew install git gh

# nvm: pengatur versi Node (mesin yang menjalankan aplikasi)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash

# Claude Code
curl -fsSL https://claude.ai/install.sh | bash
```

Tutup dan buka lagi Terminal setelah semua selesai.

### 3. Login GitHub dari laptop

```bash
gh auth login
```

Jawab pertanyaannya pakai panah dan Enter: **GitHub.com** → **HTTPS** → **Yes** → **Login with a web browser**. Terminal akan menampilkan kode 8 huruf: tekan Enter, browser terbuka, tempel kodenya, klik **Authorize**. Lalu kenalkan dirimu ke Git:

```bash
git config --global user.name "Nama Kamu"
git config --global user.email "email-github-kamu@contoh.com"
```

### 4. Ambil project dari GitHub

```bash
cd ~/Documents
gh repo clone owwinternalteam/Cutiku_CaseStudy
cd Cutiku_CaseStudy
nvm install
corepack enable
pnpm install
cp .env.example .env.local
```

Artinya: masuk ke folder Documents, download project, masuk ke foldernya, pasang Node versi yang dipakai tim, lalu pasang semua bahan aplikasi. Baris terakhir membuat file rahasia `.env.local`.

### 5. Isi kunci rahasia (`.env.local`)

Buka VS Code → **File → Open Folder** → pilih folder `Documents/Cutiku_CaseStudy`. Klik file `.env.local` di panel kiri. Isi nilainya dari dashboard Supabase: buka project-nya, klik tombol **Connect** di atas, lalu copy **Project URL** dan **Publishable key** ke baris yang sesuai. Simpan (Cmd + S).

File ini rahasia: jangan dikirim ke grup chat, jangan di-screenshot, dan jangan diubah namanya. Git sudah diatur supaya file ini gak ikut ter-upload.

### 6. Jalankan aplikasinya

```bash
pnpm dev
```

Buka **http://localhost:3000** di browser. Kalau aplikasinya muncul, setup kamu beres. Untuk mematikan, klik Terminal lalu tekan **Ctrl + C**.

Repo masih kosong atau error waktu langkah 4? Bisa jadi Udin belum push struktur awalnya. Kabari Udin, tunggu, lalu ulangi.

## Alur kerja harian

Semua orang kerja dan push ke **repo yang sama**, gak perlu fork. Yang di-push selalu branch-mu, lalu digabung ke `main` lewat Pull Request.

Setiap tugas ikut 7 langkah yang sama. Kamu gak perlu hafal perintah Git: cukup minta ke Claude Code pakai bahasa biasa, contoh kalimatnya ada di bawah. Mulai Claude Code dengan buka Terminal, lalu:

```bash
cd ~/Documents/Cutiku_CaseStudy
claude
```

Pertama kali, Claude Code minta login pakai akun Claude kamu. Setelah itu, ketik permintaanmu langsung di situ.

1. **Ambil tugas.** Lihat tab **Issues** di GitHub repo, pilih yang ditugaskan ke kamu. Satu issue = satu hal kecil, misalnya satu layar atau satu komponen.
2. **Update dan bikin branch.** Minta ke Claude: _"Pindah ke main, ambil update terbaru, lalu bikin branch baru feat/K-03-form-pengajuan."_ Nama branch: `feat/` untuk fitur baru, `fix/` untuk perbaikan, lalu kode PRD dan nama singkat.
3. **Kerjakan bareng Claude.** Kasih konteks yang jelas, contoh: _"Kerjakan layar K-03 Form Pengajuan di features/leave-request sesuai desain Figma ini \[link\]. Pakai komponen yang sudah ada di COMPONENTS.md. Untuk tugas sebesar ini, kasih rencana dulu, jangan langsung ngoding."_ Baca rencananya, setujui, baru suruh eksekusi.
4. **Cek hasilnya seperti review desain.** Jalankan `pnpm dev` di jendela Terminal lain, buka http://localhost:3000. Cek di lebar HP (375px, pakai Inspect → mode device di Chrome) dan desktop. Ada yang meleset dari Figma? Bilang ke Claude spesifik: _"Jarak antar kartu terlalu rapat, harusnya sama dengan BalanceCard."_
5. **Cek kualitas.** Minta: _"Jalankan pnpm check dan perbaiki sampai hijau."_ Ini mengecek kerapian kode, kode dobel, dan test secara otomatis.
6. **Simpan dan kirim.** Minta: _"Commit perubahan ini dengan pesan Conventional Commits, push branch-nya, lalu buka Pull Request pakai template repo. Tulis ringkasannya dalam bahasa Indonesia."_ Setelah PR terbuka, tempel screenshot HP dan desktop di kolom deskripsi PR (drag-and-drop gambar di GitHub).
7. **Review lalu merge.** Reviewer akan kasih komentar di PR. Komentar `wajib:` harus diperbaiki, `saran:` boleh dipertimbangkan, `tanya:` cukup dijawab. Minta Claude: _"Perbaiki komentar review di PR #12, lalu push lagi."_ Setelah ada 1 approval dan centang hijau, klik **Squash and merge** di GitHub. Selesai, kembali ke langkah 1.

Commit di sini artinya "save version". Kalau commit ditolak dengan pesan error, itu tanda pengecek otomatis menemukan masalah. Jangan panik dan jangan dilewati: copy pesan errornya ke Claude dan minta diperbaiki.

## Siapa mengerjakan apa

Pembagian mengikuti PRD: task **Abi** dipegang Anton, task **Iko** dipegang Udin, task **Imam** dipegang Dono, dan task **Mirna** (K-03 s/d K-08) dibagi ke ketiganya sesuai fitur yang paling nyambung. Anggap seperti masing-masing pegang halaman sendiri di file Figma: selama kerja di bagian sendiri, gak akan tabrakan.

| Orang | Dari PRD                              | Fitur                                                 | Kode PRD                                    | Layar yang dikerjakan                                                                                                                                                                              |
| ----- | ------------------------------------- | ----------------------------------------------------- | ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Udin  | Iko + 1 task Mirna, plus pemilik repo | Kebijakan dan data admin; ringkasan dan validasi form | A-07 s/d A-14, K-04                         | Jenis cuti dan kebijakan, preview saldo, hari libur dan cuti bersama, data karyawan, jatah WFH, koreksi saldo, riwayat aktivitas, rekap dan ekspor; panel ringkasan dan validasi di form pengajuan |
| Anton | Abi + 3 task Mirna                    | Approval, pemantauan, dan mengajukan                  | A-01 s/d A-06, K-03, K-05, K-08             | Dashboard hari ini, antrian dan kartu approval, setujui atau tolak, pengingat, kalender perusahaan; form pengajuan, peringatan kapasitas tim, batalkan pengajuan                                   |
| Dono  | Imam + 2 task Mirna                   | Akses, saldo, komponen bersama, dan riwayat           | B-01 s/d B-05, K-01, K-02, K-09, K-06, K-07 | Login, notifikasi, beranda dan rincian saldo, kalender tim, riwayat pengajuan, detail pengajuan; semua komponen bersama                                                                            |

Alasan task Mirna dibagi begini:

- **K-03 form pengajuan dan K-05 kapasitas tim ke Anton.** Isian form langsung tampil di kartu approval milik Anton, dan peringatan kapasitas tim muncul di form maupun kartu approval. Satu orang pegang dua ujungnya, jadi gak perlu saling sinkron.
- **K-08 batalkan ke Anton.** Berpasangan dengan pembatalan oleh admin yang memang bagian Anton.
- **K-04 ringkasan dan validasi ke Udin.** Aturannya (jatah, lampiran, kuota WFH) datang dari kebijakan jenis cuti yang Udin atur.
- **K-06 riwayat dan K-07 detail ke Dono.** Isinya badge status, timeline status, dan notifikasi, semuanya bagian Dono.

Titik sambung yang perlu dikomunikasikan:

- **Anton ↔ Udin:** form (Anton) menampilkan panel ringkasan dan validasi (Udin). Isian form disepakati di `features/leave-request/schema.ts`: Anton pemiliknya, Udin wajib ikut review kalau berubah.
- **Anton ↔ Dono:** form dan kartu approval pakai komponen bersama Dono (date picker, upload lampiran, badge status, kartu saldo). Keputusan admin dan pembatalan memicu notifikasi milik Dono.
- **Udin ↔ Dono:** angka saldo di ringkasan form harus sama dengan beranda saldo. Keduanya ambil dari `features/balance`, jangan hitung ulang.
- **Folder `features/leave-request` dipakai bertiga.** Masing-masing bikin file komponen sendiri di dalam `components/`, jangan edit file komponen orang lain.
- **Database, `src/domain`, dan `src/lib`** wajib di-review Udin.

## Alur masing-masing

Urutan pentingnya: **fondasi dulu, komponen bersama kedua, baru fitur.** Kalau semua langsung bikin layar, tiap AI akan bikin tombol dan kartu versinya sendiri, dan hasilnya gak konsisten.

### Udin: pemilik repo, fondasi, dan kebijakan

1. Push struktur awal ke `main`: token warna dan font dari Figma di `globals.css`, `AppShell`, koneksi Supabase, tabel database awal, dan aturan hitung saldo/hari kerja di `src/domain` beserta test.
2. Atur GitHub: proteksi branch `main` (wajib PR + 1 approval + CI hijau), isi username Anton dan Dono di `.github/CODEOWNERS`, sesuaikan pemilik folder di `ARCHITECTURE.md` dengan tabel di atas, dan undang semua ke Supabase.
3. Bikin Issues untuk setiap layar dari PRD, assign ke pemiliknya sesuai tabel.
4. Kabari Anton dan Dono kalau fondasi sudah di `main`, supaya mereka mulai Persiapan sekali.
5. Kerjakan kebijakan duluan: jenis cuti, preview saldo, hari libur (A-07 s/d A-09), karena aturan ini dipakai form Anton. Lalu panel ringkasan dan validasi (K-04).
6. Lanjut data admin: data karyawan, jatah WFH, koreksi saldo, riwayat aktivitas (A-10 s/d A-13), lalu rekap dan ekspor CSV (A-14).
7. Sepanjang jalan: jadi reviewer utama untuk PR yang menyentuh database, `src/domain`, atau `src/lib`.

**Cara push struktur awal (sekali saja, langsung ke `main`).** Ini satu-satunya push yang boleh langsung ke `main`, karena belum ada yang perlu di-review. Dari folder project di laptop Udin:

```bash
cd ~/Documents/Cutiku_CaseStudy
git remote add origin https://github.com/owwinternalteam/Cutiku_CaseStudy.git
git add .
git commit -m "chore: setup awal project"
git branch -M main
git push -u origin main
```

Kalau push ditolak karena repo di GitHub sudah berisi README, jalankan dulu `git pull origin main --allow-unrelated-histories`, lalu push lagi. Atau minta Claude Code: _"Hubungkan folder ini ke repo owwinternalteam/Cutiku_CaseStudy dan push sebagai commit pertama ke main."_

Setelah push berhasil, langsung nyalakan proteksi: di GitHub buka **Settings → Rules → Rulesets** (atau **Settings → Branches** di tampilan lama), buat aturan untuk `main`: wajib Pull Request dengan 1 approval, wajib status check `ci` lolos, dan blokir force push. Mulai dari sini Udin juga wajib lewat branch dan PR.

### Anton: approval, pemantauan, dan mengajukan

1. Setelah Udin kabari, ikuti Persiapan sekali.
2. Mulai dari form pengajuan (K-03) dengan data contoh. Pakai komponen bersama dari Dono begitu tersedia, dan sisakan tempat untuk panel ringkasan milik Udin.
3. Dashboard hari ini dan antrian approval (A-01, A-02), lalu kartu approval, setujui atau tolak, dan pengingat pengajuan lama (A-03 s/d A-05). Data di kartu sama dengan isian form yang kamu buat.
4. Peringatan kapasitas tim (K-05): bikin satu komponen yang dipakai di form dan kartu approval.
5. Batalkan pengajuan (K-08) beserta pembatalan oleh admin, lalu kalender perusahaan (A-06).
6. Keputusan admin dan pembatalan harus memicu notifikasi: pakai fungsi dari fitur notifikasi Dono, jangan bikin sendiri.

### Dono: akses, saldo, komponen bersama, dan riwayat

1. Setelah Udin kabari, ikuti Persiapan sekali.
2. **Prioritas pertama:** komponen bersama di `src/components/shared`: badge status, kartu saldo, dialog konfirmasi, toast, state kosong, date picker, upload lampiran. Satu komponen satu PR biar cepat di-review, dan catat setiap komponen di `COMPONENTS.md`. Anton dan Udin menunggu komponen ini.
3. Login dan arahkan sesuai role (B-01, B-02).
4. Beranda dan rincian saldo (K-01, K-02), lalu riwayat dan detail pengajuan (K-06, K-07).
5. Notifikasi in-app dan email (B-03, B-04), lalu kalender tim (K-09).
6. Responsif dan bahasa (B-05) berlaku untuk semua layar: saat review PR teman, cek tampilannya di HP 375px dan desktop.

### Ritme tim

- **Sinkron harian 10 menit** (chat atau call): kemarin apa, hari ini apa, ada yang menyentuh komponen bersama atau database?
- **Review PR teman maksimal 1 hari kerja.** Cara review buat pemula: buka PR, klik link preview Vercel di komentar PR, cek layarnya seperti review desain, lalu tulis komentar dengan awalan `wajib:`, `saran:`, atau `tanya:`.
- Butuh ubah file di folder orang lain? Bilang dulu ke pemiliknya.

## Aturan emas

1. **Jangan kerja langsung di `main`.** Selalu bikin branch dulu. GitHub juga sudah memblokirnya.
2. **Jangan bagikan isi `.env.local`.** Kalau kelepasan ter-upload atau terkirim, bilang ke Udin saat itu juga supaya kuncinya diganti.
3. **Baca dulu hasil AI sebelum dikirim.** Minimal cek tampilannya di browser. Yang tanggung jawab kamu, bukan AI.
4. **Kerjakan hanya folder milikmu.** Mau ubah punya orang lain? Bilang dulu.
5. **Jangan lewati pengecek otomatis.** Kalau Claude menyarankan `--no-verify`, `--force`, atau menghapus test supaya lolos, tolak.
6. **PR kecil.** Satu layar atau satu komponen per PR. Lebih cepat di-review, lebih kecil risikonya.

## Kalau ada masalah

Langkah pertama selalu sama: copy pesan error dari Terminal, tempel ke Claude Code, lalu tanya _"Ini kenapa dan gimana benerinnya?"_ Kalau masih buntu, kirim screenshot error ke grup tim (pastikan gak ada isi `.env.local` di screenshot).

| Yang kamu lihat                                     | Artinya                                                    | Yang dilakukan                                                                                          |
| --------------------------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `command not found: brew` / `gh` / `nvm` / `claude` | Terminal belum mengenali aplikasinya                       | Tutup dan buka lagi Terminal. Masih gagal? Ulangi langkah "Next steps" Homebrew                         |
| `Repository not found` atau `403`                   | Undangan GitHub belum diterima, atau login pakai akun lain | Terima undangan, lalu jalankan `gh auth status`                                                         |
| `pnpm: command not found`                           | pnpm belum aktif                                           | Jalankan `corepack enable` di folder project                                                            |
| Halaman putih atau error soal Supabase              | `.env.local` belum diisi atau salah                        | Cek ulang nilainya, lalu matikan (Ctrl + C) dan jalankan lagi `pnpm dev`                                |
| Commit atau push ditolak                            | Pengecek otomatis menemukan masalah                        | Copy pesan errornya ke Claude dan minta diperbaiki                                                      |
| Ada tulisan `CONFLICT`                              | Kamu dan teman mengubah bagian yang sama                   | Minta Claude: _"Ada konflik, jelaskan bedanya dulu sebelum diperbaiki."_ Kalau ragu, tanya pemilik file |

## Contekan kalimat untuk Claude Code

| Mau apa                 | Bilang ke Claude                                                                                                       |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Mulai tugas baru        | "Pindah ke main, ambil update terbaru, lalu bikin branch feat/K-xx-nama-tugas."                                        |
| Ambil update dari teman | "Ambil update terbaru dari main dan gabungkan ke branch saya."                                                         |
| Kerjakan layar          | "Kerjakan layar K-xx di features/nama-fitur sesuai Figma \[link\]. Pakai komponen yang sudah ada. Kasih rencana dulu." |
| Cek kualitas            | "Jalankan pnpm check dan perbaiki sampai hijau."                                                                       |
| Kirim untuk review      | "Commit, push, lalu buka Pull Request pakai template repo."                                                            |
| Perbaiki hasil review   | "Perbaiki komentar review di PR #xx, lalu push lagi."                                                                  |
| Lihat posisi sekarang   | "Saya lagi di branch apa, dan ada perubahan apa yang belum disimpan?"                                                  |
| Coba PR teman           | "Checkout PR #xx supaya saya bisa coba di localhost."                                                                  |

Mau tahu lebih dalam? Aturan lengkap untuk AI ada di `AGENTS.md`, peta folder di `ARCHITECTURE.md`, daftar istilah di `CONTEXT.md`, dan alur PR detail di `CONTRIBUTING.md`.
