# Arsitektur Akun Edukasi TraCkO₂

## Situs aktif Next.js di apps/web

[Halaman masuk](https://tracko2-web.vercel.app/id/masuk) memakai email dan kata sandi melalui Supabase Tracker (`jvvfskotiwgzgovxsvpb`). Di proyek Vercel `tracko2-web`, pastikan lingkungan yang akan dirilis memiliki kedua variabel berikut sebelum build.

- `NEXT_PUBLIC_TRACKER_SUPABASE_URL` berisi URL proyek Tracker.
- `NEXT_PUBLIC_TRACKER_SUPABASE_PUBLISHABLE_KEY` berisi kunci publik `sb_publishable_` dari proyek yang sama. Jangan pakai kunci rahasia.

Jika pesan layanan akun tidak tersedia muncul begitu halaman dibuka, [klien akun](../../apps/web/src/features/account/auth.ts) gagal dibuat sebelum ada permintaan ke Supabase. Periksa variabel pada proyek dan lingkungan yang tepat, lalu build ulang setelah perubahan. Buka halaman masuk sebagai tamu dan pastikan pesan hilang. Verifikasi masuk dan keluar secara terpisah dengan akun uji. Untuk tautan email, periksa izin redirect ke `https://tracko2-web.vercel.app/login.html`.

### Sinkronisasi akun

Migrasi [learning_state](../../supabase/tracker/migrations/20261229053000_account_learning_state.sql) khusus proyek Tracker. Satu baris per akun dan kunci menyimpan data beserta nomor revisi. Kebijakan RLS membatasi akses ke pemilik. Jika revisi berubah, klien membaca ulang sebelum menggabungkan perubahan. Penyelesaian pelajaran dan game digabung, catatan dibandingkan per ID, jurnal per hari. Jika dua perangkat mengubah bidang yang sama, perubahan yang disinkronkan terakhir berlaku.

- Saat masuk, progres, rencana, posisi baca, catatan, jurnal, badge, kemenangan, dan perubahan profil disinkronkan. Untuk profil lama, buka editor dan simpan. Percobaan latihan sementara tetap di tab.
- Tamu tetap memakai kunci asli. Di profil, salin data tamu hanya jika itu milikmu. Salinan tamu tetap ada di browser. Data akun disimpan juga di cache lokal per ID untuk melanjutkan perubahan yang tertunda saat situs dibuka kembali.
- Ekstensi 0.3.0 menghubungkan akun lewat https://tracko2-web.vercel.app. Muat ulang ekstensi dan situs setelah memperbarui berkas. Aktifkan sinkronisasi di bagian pemakaian untuk menyalin hingga 5.000 estimasi terbaru saat situs terbuka. Teks percakapan tidak ikut disimpan. Mematikan opsi menghentikan unggahan dari browser itu. Penghapusan memakai batas waktu agar catatan lama dari perangkat lain tidak muncul lagi di dasbor. Salinan lokal ekstensi di perangkat lain perlu dihapus di sana.

## Situs lama Vite dengan OTP Edukasi

**Keputusan** — gunakan [TraCkO₂ Edukasi](https://supabase.com/dashboard/project/wihnraoqcwykvabatgkz), proyek Supabase hosted paket Free di Singapura. Identitas dan data belajar dimulai dari basis data kosong. Situs tetap memakai Vite, materi MDX, dan latihan di browser. Bahasa akun adalah ID, EN, dan 简体中文.

## Pengalaman pengguna

- Pengunjung membaca course dan menyelesaikan latihan sebagai tamu. Posisi terakhir dapat tersimpan di browser.
- Dari Edukasi atau pelajaran, pengguna membuka **Akun belajar**, memilih **Daftar** atau **Masuk**, lalu memverifikasi kode email Supabase. Pendaftaran membuka sesi setelah verifikasi. Masuk meminta kode untuk akun yang sudah ada.
- Tautan kembali hanya menerima rute, bahasa, dan bagian pelajaran yang dikenal aplikasi. Membatalkan proses kembali ke konteks pelajaran. Akses langsung ke halaman akun menyediakan tautan Edukasi dan aksi keluar.
- Setelah login, akun dapat melanjutkan belajar pada perangkat lain. Impor posisi tamu harus dipilih secara eksplisit. Konflik menampilkan pilihan progres perangkat ini atau progres akun.

## Komponen dan batas akses

| Komponen | Tanggung jawab |
| --- | --- |
| Vite dan pembaca MDX | Menyajikan materi, menjalankan latihan lokal, dan memvalidasi rute kembali. Halaman akun menggunakan SDK resmi Supabase. |
| Supabase Auth | Mengirim dan memverifikasi kode, menerbitkan sesi, serta menyediakan ID pengguna stabil. Kunci publik dan URL proyek Edukasi disetel lewat variabel build. |
| PostgreSQL | Menyimpan posisi belajar per pengguna, pelajaran, dan versi. Kebijakan RLS mengikat akses ke identitas Supabase Auth. |
| Penyimpanan perangkat | Posisi tamu berada pada kunci tersendiri. Draf sinkronisasi yang tertunda hanya tersedia untuk akun yang membuatnya. |
| Tracker | Situs dan klien Tracker yang sudah terbit masih memiliki layanan dan rutenya sendiri. Akun belajar berada di rute dan proyek baru. |

~~~mermaid
flowchart LR
  P[Pelajaran Vite dan MDX] --> T[Posisi baca perangkat]
  P --> A[Akun belajar]
  A --> S[Supabase Auth]
  S --> R[Postgres dengan RLS]
  R --> P
~~~

## Kontrak sinkronisasi

Rekam ID pelajaran, versi materi, posisi, dan revisi server. Pengguna hanya boleh membaca dan menulis progres miliknya. Perubahan yang sama dapat diulang tanpa membuat catatan baru. Pembaruan dengan revisi usang meminta pengguna memilih versi. Posisi usang menghasilkan aksi mulai belajar. Data progres berisi posisi baca dan status minimum.

## Konfigurasi dan verifikasi

Migrasi [progres Edukasi](../../supabase/migrations/20261227154645_education_progress.sql) sudah diterapkan. RLS aktif pada kedua tabel Edukasi. **Site URL** sudah tersimpan sebagai `https://track-o2-project.vercel.app` di [URL Configuration](https://supabase.com/dashboard/project/wihnraoqcwykvabatgkz/auth/url-configuration).

1. [SMTP Settings](https://supabase.com/dashboard/project/wihnraoqcwykvabatgkz/auth/smtp) memakai Gmail tim di `smtp.gmail.com:587` untuk uji coba. [Template kode](../../supabase/templates/code.html) yang memakai `{{ .Token }}` sudah disimpan pada **Confirm sign up** dan **Magic link or OTP**. Kedua template diverifikasi setelah dashboard dimuat ulang. Pertahankan konfirmasi email aktif. Hosted memakai delapan digit, sedangkan Supabase lokal memakai enam digit. Formulir akun menerima kedua panjang. [Pengiriman email Supabase Auth](https://supabase.com/docs/guides/auth/auth-smtp) · [Template email](https://supabase.com/docs/guides/auth/auth-email-templates).
2. Pada Vercel **Settings → Environment Variables**, isi kedua variabel berikut pada lingkungan yang akan di-deploy. Gunakan nilai yang sama di `.env.local` untuk pratinjau pengembangan yang terhubung ke Supabase hosted. Tanpa konfigurasi, pengunjung dapat kembali ke mode tamu. [Variabel lingkungan Vercel](https://vercel.com/docs/environment-variables/managing-environment-variables).

| Variabel | Nilai |
| --- | --- |
| `VITE_EDUCATION_SUPABASE_URL` | `https://wihnraoqcwykvabatgkz.supabase.co` |
| `VITE_EDUCATION_SUPABASE_PUBLISHABLE_KEY` | Kunci `sb_publishable_` dari [API Keys proyek Edukasi](https://supabase.com/dashboard/project/wihnraoqcwykvabatgkz/settings/api-keys) |

3. Jalankan `npm.cmd run build` untuk menghasilkan `dist/`. [Skrip verifikasi akun](../../scripts/verify-education-accounts.mjs) memeriksa endpoint Auth hosted, formulir dan pembatalan tanpa mengirim email. Dengan Playwright dan Chrome terpasang, jalankan `node scripts/verify-education-accounts.mjs`. Tambahkan `--guest` untuk memeriksa akses tanpa variabel Supabase.
4. Mode `--local` pada skrip yang sama memakai URL, kunci publik Supabase lokal, dan Mailpit. Uji Chrome mencakup kode keliru, daftar, masuk, kembali ke pelajaran, keluar, dan isolasi progres dengan alamat fiktif. Setelah kredensial Gmail diperbarui, endpoint OTP hosted menerima permintaan pendaftaran. Uji hosted dengan alamat yang diizinkan masih perlu memeriksa kode delapan digit yang tiba, tujuan kembali, sesi dan isolasi akun.
