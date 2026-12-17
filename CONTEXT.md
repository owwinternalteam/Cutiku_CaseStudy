# CONTEXT.md — Glosarium domain

Satu istilah, satu arti, satu nama di kode. UI pakai **Label UI**, kode pakai **Nama di kode**.
AI: kalau nemu istilah baru, tambahkan di sini dulu sebelum dipakai.

## Peran

| Istilah  | Label UI   | Nama di kode | Arti                                                             |
| -------- | ---------- | ------------ | ---------------------------------------------------------------- |
| Karyawan | Karyawan   | `employee`   | Pengguna yang mengajukan. Lihat datanya sendiri dan kalender tim |
| Admin HR | Admin / HR | `admin`      | Satu-satunya pemberi keputusan. Approval satu tingkat            |
| Tim      | Tim        | `team`       | Kelompok karyawan untuk kalender tim dan peringatan kapasitas    |

## Akses

| Istilah           | Label UI   | Nama di kode                         | Arti                                                                                                                                                                         |
| ----------------- | ---------- | ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Masuk             | Sign in    | `signInAction`                       | Masuk dengan email kerja + password dari HR. Belum punya akun atau lupa password: hubungi HR                                                                                 |
| Halaman awal role | —          | `getRoleHomePath`                    | Setelah masuk: admin ke `/admin`, karyawan ke `/`                                                                                                                            |
| Profil saya       | My profile | `AccountProfile` (`getAdminProfile`) | Data akun yang login (nama, email kerja, ID, tim, tanggal gabung, peran), pilihan bahasa, dan tombol keluar. Dibuka dari kartu user di menu samping (admin: `/admin/profil`) |
| Keluar            | Log out    | `signOutAction`                      | Hapus sesi lalu kembali ke `/login`                                                                                                                                          |
| Penjaga halaman   | —          | `getAccessRedirect`                  | Belum masuk ke `/login`; karyawan tidak bisa membuka `/admin`, admin diarahkan ke `/admin`                                                                                   |

## Pengajuan

| Istilah                  | Label UI                                        | Nama di kode                                                                | Arti                                                                                                                                                                                                 |
| ------------------------ | ----------------------------------------------- | --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pengajuan                | Pengajuan                                       | `LeaveRequest` / `leave_requests`                                           | Satu permohonan cuti, izin telat, izin pulang cepat, atau WFH                                                                                                                                        |
| Jenis pengajuan          | Jenis                                           | `RequestKind`                                                               | `leave` (cuti), `late` (izin telat), `early_leave` (izin pulang cepat), `wfh`                                                                                                                        |
| Jenis cuti               | Jenis cuti                                      | `LeaveType` / `leave_types`                                                 | Tahunan, sakit, melahirkan, menikah, khusus, tidak dibayar. Diatur admin                                                                                                                             |
| Cuti khusus              | Cuti khusus                                     | `special_leave`                                                             | Pakai kuota per peristiwa, bukan saldo tahunan                                                                                                                                                       |
| Peristiwa                | Peristiwa                                       | `event`                                                                     | Alasan cuti khusus (menikah, anak lahir, duka) dengan kuota hari sendiri                                                                                                                             |
| Kelompok pengajuan       | Type (Leave / Late arrival / early leave / WFH) | `RequestGroup` (`leave`, `permit`, `wfh`)                                   | Tiga kartu di atas form pengajuan. Kelompok menentukan isian yang muncul; jenis pengajuan (`RequestType`) dipilih di dalamnya                                                                        |
| Satuan durasi            | —                                               | `DurationUnit`                                                              | `full_day`, `half_day_morning`, `half_day_afternoon`                                                                                                                                                 |
| Izin telat               | Izin telat                                      | `late`                                                                      | Dicatat sebagai cuti setengah hari pagi, potong 0,5 hari                                                                                                                                             |
| Izin pulang cepat        | Izin pulang cepat                               | `early_leave`                                                               | Cuti setengah hari siang                                                                                                                                                                             |
| WFH                      | WFH                                             | `wfh`                                                                       | Tidak memotong saldo cuti, dibatasi jatah WFH bulanan                                                                                                                                                |
| Lampiran                 | Lampiran                                        | `attachment`                                                                | JPG/PNG/PDF, maks 5 MB. Wajib untuk cuti sakit di atas batas hari                                                                                                                                    |
| Peringatan kapasitas tim | —                                               | `teamCapacityWarning`                                                       | Muncul bila ≥30% tim off di tanggal sama. Tidak memblokir                                                                                                                                            |
| Pengajuan aktif          | Active requests                                 | `LeaveRequestSummary` (`getActiveRequests`)                                 | Pengajuan milik sendiri yang menunggu, disetujui dan belum lewat, sedang berjalan, atau menunggu pembatalan (beranda K-01)                                                                           |
| Pilihan pembatalan       | Cancel request / Request cancellation           | `CancellationOption` (`getCancellationOption`)                              | Menunggu = batal langsung (`cancel`). Disetujui dan belum mulai = minta pembatalan ke HR (`request_cancellation`). Sudah mulai = hubungi HR (`contact_hr`). K-08                                     |
| Permintaan pembatalan    | Cancellation request                            | `CancellationRequest`                                                       | Alasan dan waktu karyawan minta batal cuti yang sudah disetujui. Status jadi `cancellation_pending` sampai HR memutuskan                                                                             |
| Riwayat pengajuan        | Request history                                 | `getRequestHistory`, `RequestType`                                          | Semua pengajuan milik sendiri, filter status/jenis/tahun lewat URL (`?status=&type=&year=&page=`), 8 per halaman (K-06). Filter jenis "Late arrival / early leave" mencakup `late` dan `early_leave` |
| Detail pengajuan         | Request detail                                  | `LeaveRequestDetail` (`getRequestDetail`), `StatusStep`, `BalanceImpactRow` | Isi halaman `/riwayat/[id]` (K-07): rincian, catatan HR, langkah status, dan dampak saldo (angka dari database)                                                                                      |

## Status pengajuan

| Label UI            | Nama di kode           | Efek ke saldo                                   |
| ------------------- | ---------------------- | ----------------------------------------------- |
| Menunggu            | `pending`              | Hari ditahan                                    |
| Disetujui           | `approved`             | Hari dipotong                                   |
| Ditolak             | `rejected`             | Dikembalikan                                    |
| Dibatalkan          | `cancelled`            | Dikembalikan                                    |
| Menunggu pembatalan | `cancellation_pending` | Masih dipotong, cuti tetap berlaku              |
| Sedang cuti         | `ongoing`              | Turunan (dihitung dari tanggal), tidak disimpan |
| Selesai             | `completed`            | Turunan (dihitung dari tanggal), tidak disimpan |

`ongoing` dan `completed` **dihitung** dari `approved` + tanggal hari ini, bukan kolom di DB.
Transisi yang sah ada di `src/domain/request-status.ts`. Jangan ubah status di tempat lain.

## Saldo

| Istilah                | Label UI                           | Nama di kode                                                | Arti                                                                                                                  |
| ---------------------- | ---------------------------------- | ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Saldo                  | Saldo                              | `Balance`                                                   | Hari cuti tahunan yang bisa dipakai                                                                                   |
| Jatah                  | Jatah                              | `entitlement`                                               | 12 hari tiap 1 Januari, atau prorata untuk karyawan baru                                                              |
| Prorata                | —                                  | `proratedEntitlement`                                       | 1 hari per bulan penuh setelah bulan masuk                                                                            |
| Tersedia               | Tersedia / Sisa                    | `available`                                                 | Jatah − terpakai − ditahan ± koreksi                                                                                  |
| Terpakai               | Terpakai                           | `used`                                                      | Dari pengajuan disetujui dan cuti bersama yang memotong                                                               |
| Ditahan                | Menunggu persetujuan               | `held`                                                      | Dari pengajuan berstatus Menunggu                                                                                     |
| Koreksi saldo          | Koreksi saldo                      | `BalanceAdjustment`                                         | Input manual admin, alasan wajib, tercatat di log                                                                     |
| Saldo awal             | Saldo awal                         | `openingBalance`                                            | Untuk migrasi dari sistem lama                                                                                        |
| Status karyawan        | Active / Waiting period / Inactive | `EmployeeStatus` (`employeeStatus`)                         | Waiting period = masih masa tunggu (gabung + N bulan, aturan A-07). Inactive = dinonaktifkan, tidak bisa login (A-10) |
| Jatah WFH              | WFH allowance                      | `WfhAllowance` (`wfhLabel`)                                 | Unlimited, N / month, atau No WFH per karyawan (A-11)                                                                 |
| Riwayat aktivitas      | Activity log                       | `ActivityEntry`                                             | Siapa melakukan apa ke karyawan ini, kapan, dan alasannya (A-13)                                                      |
| Ringkasan saldo        | —                                  | `BalanceSummary`                                            | Isi kartu saldo di beranda karyawan: tahunan, WFH bulan ini, sakit, cuti lain (K-01)                                  |
| Rincian saldo (drawer) | Annual leave balance breakdown     | `BalanceBreakdown` / `BalanceEntry` (`getBalanceBreakdown`) | Asal saldo tahunan: jatah, cuti bersama, terpakai, koreksi HR, ditahan, hangus (K-02). Dari `balance_ledger`          |
| Hangus                 | Hangus                             | `expired`                                                   | Sisa saldo hilang 31 Desember, tanpa carry-forward                                                                    |
| Mutasi saldo           | Rincian saldo                      | `balance_ledger`                                            | Setiap perubahan saldo dicatat sebagai baris (ADR 0002)                                                               |
| Jatah WFH              | Jatah WFH                          | `wfhQuota`                                                  | Per bulan: angka, `0`, atau `null` = tanpa batas                                                                      |
| Masa tunggu            | Masa tunggu                        | `probation`                                                 | 3 bulan pertama. Cuti dan izin telat belum bisa, WFH boleh                                                            |

## Kalender

| Istilah             | Label UI                    | Nama di kode                                  | Arti                                                                                                              |
| ------------------- | --------------------------- | --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Hari kerja          | Hari kerja                  | `workingDay`                                  | Bukan Sabtu/Minggu, libur nasional, atau cuti bersama                                                             |
| Ringkasan pengajuan | Summary                     | `RequestSummary` (`buildRequestSummary`)      | Panel kanan form pengajuan (K-04): saldo sesudah, rincian, peringatan saldo/kuota WFH/tim. Merah = Submit dikunci |
| Libur nasional      | Libur nasional              | `public_holiday`                              | Diatur admin per tahun                                                                                            |
| Cuti bersama        | Cuti bersama                | `collective_leave`                            | Bisa memotong saldo tahunan bila admin centang                                                                    |
| Tanggal libur       | Holidays & collective leave | `Holiday` / `HolidayKind` / `HolidayCalendar` | Satu tanggal libur nasional atau cuti bersama, diatur di `/admin/hari-libur` (A-09). Satu tanggal satu entri      |
| Kalender tim        | Kalender tim                | `TeamCalendar`                                | Untuk karyawan. Tanpa alasan atau jenis sakit                                                                     |
| Kalender perusahaan | Kalender perusahaan         | `CompanyCalendar`                             | Untuk admin. Semua karyawan                                                                                       |
| Tim hari ini        | <Tim> team today            | `TeamToday` / `TeamAbsenceKind`               | Rekan setim yang cuti/telat/WFH hari ini. Sakit tampil sebagai "Leave"                                            |
| Ketidakhadiran tim  | Leave / WFH / Late / Early  | `TeamAbsence` / `TeamAbsenceType`             | Satu jadwal cuti/WFH/telat/pulang cepat anggota tim di kalender tim. Akhir pekan dan libur tidak digambar         |
| Tampilan kalender   | Grid / List                 | `CalendarView`                                | Grid = kalender bulanan; List = baris per anggota dengan batang L/W/P (P = izin telat atau pulang cepat)          |

## Admin

| Istilah                | Label UI              | Nama di kode                                                | Arti                                                                                                                                                                                                   |
| ---------------------- | --------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Antrian persetujuan    | Approval queue        | `ApprovalQueue` / `ApprovalRequest` (`getApprovalQueue`)    | Pengajuan dan permintaan batal yang menunggu keputusan, bawaan urut tanggal mulai terdekat (A-02 s/d A-05). Lewat 3 hari = waiting too long                                                            |
| Riwayat approval       | Approval history      | `DecidedRequest` / `DecisionOutcome` (`getApprovalHistory`) | Pengajuan yang sudah diputuskan: disetujui, ditolak, pembatalan disetujui/ditolak, beserta siapa, kapan, dan catatannya                                                                                |
| Keputusan              | Setujui / Tolak       | `Decision`                                                  | Setujui catatan opsional, tolak alasan wajib                                                                                                                                                           |
| Menunggu terlalu lama  | —                     | `isOverdue`                                                 | Menunggu lebih dari N hari kerja (default 2)                                                                                                                                                           |
| Kebijakan              | Kebijakan             | `Policy`                                                    | Aturan per jenis cuti. Ada preview sebelum aktif                                                                                                                                                       |
| Log aktivitas          | Log aktivitas         | `activity_logs`                                             | Koreksi saldo, keputusan, perubahan jatah WFH + pelaku + waktu                                                                                                                                         |
| Rekap                  | Leave report          | `ReportData` / `LeaveRecord` (`getReportData`)              | Per karyawan atau per jenis, dalam periode, jenis, dan tim yang dipilih. Ekspor CSV (A-14). Telat/pulang cepat ikut kolom Annual                                                                       |
| Kalender perusahaan    | Company calendar      | `CompanyCalendar` / `CompanyAbsence` (`getCompanyCalendar`) | Semua karyawan yang off per hari (Month/Week/List), filter jenis & tim, detail + alasan (khusus HR), ekspor CSV/iCal (A-06)                                                                            |
| Tidak di kantor        | Tidak di kantor       | `Absentee`                                                  | Karyawan yang cuti, izin telat, atau WFH hari ini (A-01)                                                                                                                                               |
| Jenis ketidakhadiran   | —                     | `AbsenceKind`                                               | `annual`, `sick`, `late`, `wfh`. Untuk label di dashboard                                                                                                                                              |
| Ringkasan hari ini     | Ringkasan             | `TodayOverview`                                             | Isi dashboard admin hari ini (A-01)                                                                                                                                                                    |
| Aturan umum            | Global rules          | `GlobalRule`                                                | Aturan yang berlaku untuk semua jenis cuti (A-07)                                                                                                                                                      |
| Pengaturan aturan umum | Global rules (drawer) | `GlobalSettings`                                            | Angka dan saklar aturan umum yang diubah admin: jatah, masa tunggu, dst (A-07)                                                                                                                         |
| Status kebijakan       | Active / Not active   | `PolicyStatus` (`usePolicyDraft`)                           | `inactive` = belum pernah diaktifkan, `active` = aktif tanpa perubahan, `changed` = aktif tapi ada perubahan yang belum diterapkan. Aktivasi selalu lewat Balance preview ("Review & activate") (A-07) |

## Notifikasi

| Istilah          | Label UI      | Nama di kode                        | Arti                                                                                                                                                                                                            |
| ---------------- | ------------- | ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Notifikasi       | Notifications | `AppNotification` / `notifications` | Kabar in-app (B-03). Karyawan: pengajuan terkirim/diputuskan, pembatalan, koreksi saldo. Admin: pengajuan baru, permintaan batal, pengingat antrian                                                             |
| Jenis notifikasi | —             | `NotificationKind`                  | Menentukan ikon: `request_submitted`, `request_approved`, `request_rejected`, `cancellation_sent`, `balance_adjusted`; admin: `late_requested`, `sick_requested`, `cancellation_requested`, `approval_reminder` |

## Nilai default (dari "Pertanyaan terbuka" PRD, bisa berubah)

| Aturan                      | Default                                   | Konstanta                                  |
| --------------------------- | ----------------------------------------- | ------------------------------------------ |
| Batas menunggu terlalu lama | 2 hari kerja                              | `overdueReminderWorkdays` (kebijakan A-07) |
| Cuti sakit wajib lampiran   | lebih dari 1 hari                         | disimpan di `leave_types`, bukan konstanta |
| Ambang peringatan kapasitas | 30% tim                                   | `TEAM_CAPACITY_THRESHOLD`                  |
| Pengajuan tanggal lampau    | hanya cuti sakit, maks 3 hari ke belakang | `MAX_BACKDATE_DAYS`                        |

Konstanta ini tinggal di `src/domain/constants.ts`. Jangan tulis angkanya langsung di komponen.
