# Status TraCkO₂

Diperbarui: 28 Desember 2026. Baca berkas ini dulu sebelum melanjutkan pekerjaan.

## Posisi sekarang

- **Pekerjaan aktif:** memindahkan situs dari Vite ke Next.js di `apps/web`, cabang `rapikan-web`.
- **Terakhir selesai:** langkah 3, pembaca course dan Course 01. Tampilan menunggu tinjauan pemilik proyek di `/id/belajar`.
- **Berikutnya:** Lab Jejak, Jalur Inti, dan Course 03 menurut [rancangan kurikulum](docs/education/CONCEPT.md), dikerjakan di chat "Kurikulum dan konsep halaman edukasi". Course 02 dan 04–07 dipindahkan di chat "langkah 3" setelah pola pelajarannya lolos uji.
- **Commit:** `apps/web`, dokumen, dan spec sudah di-commit di `rapikan-web`. Tangkapan layar dan skrip sementara di `.scratch/` tetap lokal. `main` tidak berubah.
- **Situs lama** di root tetap berjalan dan tidak diubah sampai langkah 9.

Rancangan lengkap, temuan audit, dan peta course lama ada di [spec](.scratch/rapikan-web/spec.md).

## Langkah

| # | Hasil | Menunggu | Status |
| --- | --- | --- | --- |
| 1 | Pekerjaan lokal di-commit di cabang baru | - | Selesai (`fdf2ef8`) |
| 2 | Kerangka Next.js: token, header, footer, tiga bahasa, pengalihan URL | 1 | Selesai |
| 3 | Pembaca course, Course 01 lengkap, progres tamu | 2 | Dibuat. Tampilan ditinjau pemilik |
| 4 | Course 02–07 dan penggabungan 9 course lama | 3 | Course 03 berjalan. Course 02 dan 04–07 menunggu pola pelajaran lolos uji |
| 5 | Satu akun: masuk, daftar, lupa kata sandi, dashboard | 2 | Belum |
| 6 | Progres belajar tersimpan ke akun, diuji di Supabase lokal | 3, 5 | Belum |
| 7 | CarbsCulator dan Games | 2 | Dibuat. Tampilan ditinjau pemilik |
| 8 | Beranda ringkas, Referensi, Tim | 2 | Dibuat. Tampilan ditinjau pemilik |
| 9 | Rilis, hapus kode Vite dan docs usang | 4, 6, 7, 8 | Belum. Perlu izin rilis |

## Keputusan

- **Akun:** satu akun email dan kata sandi di Supabase Tracker. Akun Edukasi dihentikan, penggunanya daftar ulang.
- **Kurikulum:** hanya 7 course utama. Materi unik dari 9 course lama digabung.
- **Kalkulator:** hanya CarbsCulator V2. Kalkulator per aktivitas tidak dipindahkan. Lihat [pilah konten lama](.scratch/rapikan-web/konten-lama.md).
- **Fondasi:** Next.js App Router.
- **Desain:** gaya pembaca course, yaitu Inter, latar krem, kartu putih, dan tombol hijau tua.
- **Penghargaan:** badge di `/profil` menggantikan sertifikat. Sudah dipasang, rincian di [spec badge](.scratch/badges/spec.md). ID badge tidak boleh diganti karena tersimpan di browser pelajar.
- **Android:** diabaikan selama pengembangan ini. File yang ada tidak dihapus.

Keputusan ini menggantikan tiket 18–29, `docs/WEB-SPEC.md`, serta aturan "tetap Vite" dan "akun terpisah" di docs Edukasi.

## Yang tidak boleh rusak

- Penerusan `/v1/*` ke Edge Function dengan `private, no-store`. Dashboard memakainya.
- Tautan `/downloads/*` dan semua URL `.html` lama.
- Belajar tanpa login. Progres lokal `tracko2:<course>:v1` harus terbaca di situs baru.
- Hasil hitung CarbsCulator V2 sama dengan sekarang.

Minta izin sebelum push, mengubah database hosted, mengatur Vercel, atau merilis.

## Yang sudah ada di `apps/web`

- Header, footer, menu samping, dan pemilih bahasa untuk `/id`, `/en`, dan `/zh-CN`.
- Pengalihan 30 URL `.html` lama. `android.html` sementara menuju beranda.
- Beranda dengan animasi "Di balik satu prompt" dan satu ronde game, CarbsCulator V2, dua game, Referensi, Tim, dan halaman 404. Hanya `/masuk` dan `/akun` yang masih penanda dari `src/app/[locale]/[...slug]/page.tsx`. Hapus berkas itu setelah semua halaman aslinya ada.
- Katalog `/belajar` dan pembaca course untuk tujuh course. Hanya Course 01 yang berisi materi, enam lainnya bertanda "Sedang dipindahkan".
- Course 01 lengkap: delapan aktivitas dalam ID, EN, dan zh-CN, bacaan, serta tombol Dengarkan. Progres memakai kunci lokal yang sama dengan situs lama.
- Untuk memindahkan course: taruh `src/content/courses/<id>/<bahasa>.mdx`, tambahkan aktivitasnya di `src/features/course/activities/`, lalu beri `ready: true` di `src/content/courses/index.ts`.

**Langkah 7 dan 8, 28 Desember 2026:** build, lint, tipe, dan 20 tes lulus. Hasil kalkulator sama dengan situs lama untuk semua model. Chrome otomatis membuka Beranda, CarbsCulator, dan Tim di lebar 1280 px serta Beranda, CarbsCulator, dan Game di 390 px, dan memainkan satu game sampai skor. Belum diuji: seluruh alur dengan keyboard, pemutaran video, mode gerak dikurangi, tampilan EN dan zh-CN secara menyeluruh, dan perangkat fisik.

**Langkah 3, 28 Desember 2026:** build, lint, dan tes lulus. Chrome otomatis menyelesaikan delapan aktivitas pada lebar 1366, 390, dan 320 px, termasuk jawaban salah, lanjut baca, tautan `#bab` lama, menu bab, dan ganti bahasa di tengah aktivitas. Belum diuji: suara Dengarkan, penyimpanan browser yang diblokir, dan perangkat fisik.

**Langkah 2, 28 Desember 2026:** build, lint, dan 2 tes lulus. Pengalihan, status 404, navigasi keyboard, dan lebar 320 px diperiksa di Chrome otomatis. Belum diuji di perangkat fisik.

Cara menjalankan ada di [README](README.md#situs-baru-nextjs).

## Masalah terbuka

- Progres 7 course utama hanya tersimpan di browser (langkah 6).
- Sumber Edge Function `tracko2` tidak ada di repo ini. Salinannya ada di `../Iostc undip 2026/TrackO2Android/supabase/`.
- Untuk akun hosted, SMTP khusus, verifikasi email, dan migrasi identitas lama belum selesai. Fungsi SQL, Edge Function, dan web harus dirilis bersama (langkah 5 dan 9).
- `country-cif.json` memuat sepuluh negara dua kali dengan angka yang sama. CarbsCulator sudah menyaringnya, datanya sendiri belum dibersihkan.
- Terjemahan zh-CN di halaman langkah 7 dan 8 belum diperiksa penutur asli.
- Materi 7 course belum diuji dengan pelajar, dan sumber eksternalnya belum diverifikasi ulang.

## Cara memperbarui

Perbarui "Posisi sekarang", tabel langkah, dan "Masalah terbuka" setiap satu langkah selesai atau pekerjaan berhenti di tengah. Ganti isi yang lama, jangan menumpuk catatan. Riwayat sebelum 28 Desember 2026 bisa dibaca dengan `git show fdf2ef8:PROGRESS.md`.

**CarbsCulator baru · Disetujui pemilik, 29 Desember 2026.** Halaman `/kalkulator` dirancang ulang: pilihan di kiri dengan hasil langsung di kanan, dan bilah hasil yang menempel di bawah pada ponsel. Penjelasan animasi tiga tahap (Permintaan, Listrik, Emisi) memakai angka pengguna dan bisa dijeda. "Ubah satu pilihan" membandingkan panjang, model dari penelitian yang sama, dan negara. Baris yang ditekan langsung menjadi pilihan. Pembanding ponsel 19 Wh berasal dari EPA. Dependensi baru: `@number-flow/react` (MIT). Tahap Permintaan kini memperlihatkan satu permintaan: prompt dibaca, server memakai listrik, jawaban ditulis. Rumus hasil tidak berubah. Typecheck, lint berkas kalkulator dan 35 tes lulus. Pada gstack /browse lokal ditinjau ID 1366 × 900 dan 390 × 844, serta EN 360 × 740 dengan 1.000.000 permintaan. Belum diuji: zh-CN secara visual, pengurangan gerak, pembaca layar, dan perangkat fisik.
