# Status TraCkO₂

Diperbarui: 29 Desember 2026. Baca berkas ini dulu sebelum melanjutkan pekerjaan.

## Posisi sekarang

- **Pekerjaan aktif:** memindahkan situs dari Vite ke Next.js di `apps/web`, cabang `rapikan-web`.
- **Terakhir dikerjakan:** delapan pelajaran Course 01 sudah ditulis ulang dan berstatus In Review. Chrome otomatis di `/id/belajar/memahami-ai/kenali` dan padanannya lulus pada 390 px (ID, EN, zh-CN) dan 320 px (ID). Penggeser lewat keyboard mencapai 8/8. Jawaban 20, 16, dan 9 memberi petunjuk berbeda tanpa menandai selesai. Jawaban 26 menandai selesai dan progres tamu bertahan setelah muat ulang tanpa memutar video.
- **Berikutnya:** uji `contoh` di 390 px sesuai [rencana course](docs/education/COURSE_PLAN.md). Enam pelajaran masih menunggu uji browser. Typecheck gagal di `tests/account.test.ts:10` (TS2559), lint di `concept-scenes.tsx:173` (aktivitas `generatif`). Course 01 menunggu tinjauan pemilik.
- **Commit:** perubahan Course 01, jalur belajar, beranda, akun, dan dokumentasi disimpan di cabang `rapikan-web`. Tangkapan layar dan skrip sementara di `.scratch/` tetap lokal. `main` tidak berubah.
- **Situs lama** di root tetap berjalan dan tidak diubah sampai langkah 9.

Rancangan lengkap, temuan audit, dan peta course lama ada di [spec](.scratch/rapikan-web/spec.md).

## Langkah

| # | Hasil | Menunggu | Status |
| --- | --- | --- | --- |
| 1 | Pekerjaan lokal di-commit di cabang baru | - | Selesai (`fdf2ef8`) |
| 2 | Kerangka Next.js: token, header, footer, tiga bahasa, pengalihan URL | 1 | Selesai |
| 3 | Pembaca course, Course 01 lengkap, progres tamu | 2 | Dibuat. Tampilan ditinjau pemilik |
| 4 | Course 02–07 dan penggabungan 9 course lama | 3 | Pemilik meminta perombakan materi. 8 pelajaran Course 01 memakai standar baru, course lain belum |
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
- Katalog `/belajar` dan pembaca course untuk tujuh course. Semuanya berisi materi dalam ID, EN, dan zh-CN.
- Course 01 lengkap: delapan aktivitas dalam ID, EN, dan zh-CN, bacaan, serta tombol Dengarkan. Progres memakai kunci lokal yang sama dengan situs lama.
- Materi course ada di `src/content/courses/<id>/<bahasa>.mdx` dan latihannya di `src/features/course/activities/`. Lima pelajaran `jejak-lingkungan-ai` (tugas, lokasi, air, prompt, klaim) memakai halaman Jalur Inti, jadi tidak ada di MDX.

**Langkah 7 dan 8, 28 Desember 2026:** build, lint, tipe, dan 20 tes lulus. Hasil kalkulator sama dengan situs lama untuk semua model. Chrome otomatis membuka Beranda, CarbsCulator, dan Tim di lebar 1280 px serta Beranda, CarbsCulator, dan Game di 390 px, dan memainkan satu game sampai skor. Belum diuji: seluruh alur dengan keyboard, pemutaran video, mode gerak dikurangi, tampilan EN dan zh-CN secara menyeluruh, dan perangkat fisik.

**Langkah 3, 28 Desember 2026:** build, lint, dan tes lulus. Chrome otomatis menyelesaikan delapan aktivitas pada lebar 1366, 390, dan 320 px, termasuk jawaban salah, lanjut baca, tautan `#bab` lama, menu bab, dan ganti bahasa di tengah aktivitas. Belum diuji: suara Dengarkan, penyimpanan browser yang diblokir, dan perangkat fisik.

**Langkah 2, 28 Desember 2026:** build, lint, dan 2 tes lulus. Pengalihan, status 404, navigasi keyboard, dan lebar 320 px diperiksa di Chrome otomatis. Belum diuji di perangkat fisik.

Cara menjalankan ada di [README](README.md#situs-baru-nextjs).

**Beranda dan CarbsCulator, 29 Desember 2026 · In Review.** Perjalanan prompt kini enam tahap. Etalase tujuh course membuka Course 01 dan pelajaran prompt Course 03. Lima lainnya masih ditandai sedang dipindahkan. Beranda memakai ilustrasi kuis, potret bersiluet untuk Rafi, Vania, Hisyam, dan bumi COBE yang berputar saat digulir. Formulir beranda tetap mengarah ke halaman hasil CarbsCulator V2. Lihat [asal aset](docs/asset-sources.md).

Tes enam tahap ID/EN/zh-CN gagal sebelum perubahan dan lulus sesudahnya. Di gstack /browse lokal, halaman ID 1275 × 702 menampilkan etalase yang bergeser lewat tombol, umpan balik kuis salah, dan adegan Vania. Pada 390 × 844, tombol Air menampilkan pendinginan dan bumi WebGL muncul tanpa halaman melebar. Penyesuaian lebar kartu desktop dan tepi potret setelah tinjauan belum diperiksa ulang. Build, typecheck, lint pada berkas beranda dan CarbsCulator, serta 24 tes lulus pada 29 Desember. Di /browse, seluruh adegan EN 1440 × 800, pengiriman formulir beranda ke hasil, serta hero, CarbsCulator dan adegan Rafi ID 390 × 844 diperiksa. Perangkat fisik dan mode gerak dikurangi belum diuji. Menunggu tinjauan pemilik.

**Alur beranda · In Review, 29 Desember 2026.** Menggantikan enam tahap dan adegan tim di beranda. Perjalanan prompt kini empat langkah. Urutan sesudahnya: tebakan, CarbsCulator, course, tim, penutup. Adegan tim bertema peran dipertahankan atas permintaan pemilik, dengan jarak gulir lebih pendek (`250svh`, ponsel `220svh`) dan tautan ke `/tim`. Lint berkas beranda dan 35 tes lulus. Typecheck gagal hanya di `concept-scenes.tsx`, yang sedang dikerjakan terpisah. Belum diperiksa: `/tim`, EN dan zh-CN secara visual, gerak dikurangi, dan perangkat fisik.

**Visual beranda · In Review, 29 Desember 2026.** Mockup ponsel di hero dipertahankan atas keputusan pemilik. Perbandingan listrik teks dan gambar yang sempat menggantikannya disimpan di `.scratch/prompt-meter`. Adegan perjalanan prompt diperbesar dan menampilkan kotak listrik yang terisi sebagai ilustrasi, bukan ukuran. Gerak hover course dan game hanya untuk penunjuk mouse. Lint berkas beranda dan 37 tes lulus. Diperiksa di /browse: ID 1366 × 768 dan EN 390 × 844. Belum diperiksa: zh-CN, keyboard, gerak dikurangi, dan perangkat fisik.

**Penyesuaian ponsel · In Review.** Hero, kontrol bab, etalase course dan formulir dibuat lebih ringkas. Jarak gulir adegan dipersingkat, animasi mengikuti sentuhan langsung, dan resolusi bumi dibatasi sesuai ukuran tampilan. Pada gstack /browse lokal EN 320 × 640, tinggi hero berubah dari 754 menjadi 567 px, dua tombol sejajar, dan 16 permintaan pendek GPT-4o Indonesia menghasilkan estimasi 6,77 Wh dan 4,77 g CO₂e. Pemisahan faktor listrik dari nama negara dilakukan sesudahnya. Pemeriksaan ID 390 × 844 terhenti sebelum halaman dimuat karena memori virtual Windows tidak cukup. Penyesuaian pemilih negara, performa, mode hemat data, dan sentuhan perangkat fisik belum terverifikasi.

**Animasi prompt dan peta · In Review.** Enam tahap memakai satu bingkai responsif. Tes posisi laptop dan server lulus sepanjang tahap Data. Di gstack /browse lokal ID 693 × 1230, klik Data menampilkan kedua perangkat utuh. Sematan Google Maps di footer menampilkan penanda SMA Negeri 2 Semarang. Peta dimuat saat mendekati footer dan tautan eksternal tetap tersedia. Belum diperiksa di perangkat fisik atau pada lebar lain untuk revisi ini.

**CarbsCulator dan logo footer · In Review.** Ringkasan hasil kini menampilkan energi, emisi serta faktor listrik dari negara yang dipilih. Grafik menandai panjang permintaan aktif. Footer menggunakan logo yang sama dengan header. Typecheck lulus. Pada gstack /browse lokal 693 × 1230 (ID), pilihan Sedang memperbarui hasil dan penanda grafik, logo serta peta tampil. Skenario 27 permintaan (EN) ditinjau pada 360 × 800 dan 1366 × 850. Perataan akhir label hasil di bawah lebar 368 px, zh-CN, dan perangkat fisik belum diperiksa.

**CarbsCulator baru · Disetujui pemilik, 29 Desember 2026.** Halaman `/kalkulator` dirancang ulang: pilihan di kiri dengan hasil langsung di kanan, dan bilah hasil yang menempel di bawah pada ponsel. Penjelasan animasi tiga tahap (Permintaan, Listrik, Emisi) memakai angka pengguna dan bisa dijeda. "Ubah satu pilihan" membandingkan panjang, model dari penelitian yang sama, dan negara. Baris yang ditekan langsung menjadi pilihan. Pembanding ponsel 19 Wh berasal dari EPA. Dependensi baru: `@number-flow/react` (MIT). Beranda memakai kontrol yang sama tanpa angka hasil. Tombol "Lihat hasil" membuka CarbsCulator dengan pilihan yang dibawa. Tahap Permintaan kini memperlihatkan satu permintaan: prompt dibaca, server memakai listrik, jawaban ditulis. Rumus hasil tidak berubah. Typecheck, lint berkas kalkulator dan 35 tes lulus. Pada gstack /browse lokal ditinjau ID 1366 × 900 dan 390 × 844, serta EN 360 × 740 dengan 1.000.000 permintaan. Belum diuji: zh-CN secara visual, pengurangan gerak, pembaca layar, dan perangkat fisik.

**Belajar · In Review.** Kuis shadcn/ui memakai Motion dan efek Tilt dari Animate UI. Jalur inti memakai cincin progres adaptasi Magic UI (MIT) dan warna per topik. Lab Jejak dan Pendalaman memakai aset 3D yang sudah ada. Piala muncul saat pelajaran inti selesai. Pada gstack /browse lokal, indikator mulai 0/4 dan panah kiri sesudah klik mengubah jawaban (ID 693 × 1230). Ditinjau juga di EN 360 × 800 dan ID 1366 × 890. Koreksi garis jalur ganda dan warna nomor aktif diperiksa pada ID 693 × 1230. Bukti lokal di `.scratch/vivid-visual-evidence.json`. Belum diuji dengan progres tersimpan, pada akhir pelajaran, zh-CN, pengurangan gerak atau perangkat fisik. Typecheck belum dijalankan untuk revisi ini.

**Tampilan dalam course · In Review.** Pembaca delapan bab Mesin di balik AI, empat pelajaran inti dan Lab Jejak memakai ilustrasi, warna, kontrol shadcn/ui serta navigasi responsif. Course yang belum dipindahkan tetap menampilkan pemberitahuan. Typecheck lulus sebelum koreksi terakhir pada pembaruan urutan tugas. Di gstack /browse lokal, klik Kirim menampilkan draf, pemilihan empat tugas dalam satu giliran membuka langkah grafik setelah Lanjut, dan panah kanan mengubah penggeser. Sampel ID 693 × 1230, 1366 × 900 dan 360 × 800, EN 360 × 800. Bukti lokal di `.scratch/study-visual-evidence.json`. Belum semua bab, alur sampai selesai, zh-CN, suara dan perangkat fisik diuji.

**Pelajaran inti 8, air · In Review.** "Air yang mana?" tersedia di `/belajar/jejak-lingkungan-ai/air` dalam ID, EN, dan zh-CN, di antara pelajaran lokasi dan klaim. Jalur Inti kini berisi lima dari 12 pelajaran. Angkanya memakai Tabel 1 Li dkk. (arXiv 2304.03271v5). Tes data gagal sebelum perubahan dan lulus sesudahnya. Seluruh 25 tes, pemeriksaan tipe, dan lint berkas terkait lulus pada 29 Desember 2026. Alurnya belum diperiksa di browser, dan terjemahan zh-CN belum ditinjau penutur asli.

**Course 02–07 · In Review.** 51 bab terisi: 46 bab dari MDX dan lima dari halaman Jalur Inti. Pemilik meminta seluruh course diisi sebelum pola pelajaran diuji dengan pelajar. Materi berasal dari situs lama dengan empat perubahan. Lab pusat data masuk ke bab `pusat-data` tanpa pemutar video tertanam. Bab `kalkulator` memakai data CarbsCulator V2. Tautan dashboard lama di bab `tracker` dihapus karena `/akun` belum ada. Bacaan zh-CN ditulis ulang karena terjemahan lamanya kaku. Akhir pelajaran inti kini punya tautan ke bab course berikutnya. Pada 29 Desember 2026, 30 tes, pemeriksaan tipe, dan lint lulus. Sebanyak 159 halaman ID, EN, dan zh-CN terbuka di server lokal. Di gstack /browse 390 × 844 (ID), rakit prompt, rencana pribadi, dan diagnosis pusat data diselesaikan sampai progres tersimpan. Belum diuji: build produksi, bab lain sampai selesai, keyboard, dan perangkat fisik.

**Penggabungan course lama · In Review.** Klaim penduduk BPS menjadi latihan tambahan di `ai-efisien/verifikasi` dengan jawaban tersendiri. Pelajaran `tugas` punya sakelar skala logaritmik. Tautan NIST masuk ke `memahami-ai/generatif`, video 3Blue1Brown ke `memahami-ai/prediksi`, dan panduan prompt Google ke `ai-efisien/rakit`. Keempat tautan sumber terbuka saat diperiksa. Materi air dan proyeksi listrik sudah tercakup di pelajaran inti. Sebanyak 31 tes, pemeriksaan tipe, dan lint lulus pada 29 Desember 2026. Di gstack /browse 390 × 844 (ID), latihan BPS tidak menandai pelajaran selesai, sedangkan soal utamanya menandai. Skala logaritmik juga ditinjau. EN dan zh-CN hanya diperiksa sampai halamannya terbuka.

**Perombakan materi · In Review.** `prediksi` kini menjelaskan token, embedding, attention, softmax, dan KV cache lewat empat visual interaktif, dua video YouTube, dua gambar paper berlisensi terbuka, dan satu hitungan. YouTube baru dihubungi setelah tombol putar ditekan. Katalog memakai satu jalur lima bagian. Sebanyak 35 tes, tipe, dan lint lulus pada 29 Desember 2026. Di gstack /browse ID 390 × 844, visual attention, pengambilan token, animasi putaran, jawaban salah, dan jawaban benar berjalan tanpa halaman melebar. Video dengan takarir Indonesia berputar di 1280 × 800. EN dan zh-CN hanya diperiksa sampai halamannya terbuka. Belum diuji: build produksi, keyboard, mode gerak dikurangi, dan perangkat fisik.

**Course 01 · In Review.** Tujuh pelajaran lain kini berisi teori, rumus, delapan visual interaktif baru, lima video, satu gambar paper, dan satu hitungan akhir per pelajaran. Latihan lama `send`, `tokens`, `training`, dan `energy` dihapus. Latihan `patterns`, `editor`, dan `pipeline` tetap dipakai di tengah pelajaran, dan pelajaran selesai lewat hitungan akhir. Pada 29 Desember 2026, 14 tes di `course.test.ts` lulus dan halaman `kenali` terbuka dalam tiga bahasa. Lint menemukan satu kesalahan yang sudah diperbaiki, tetapi lint dan tipe belum dijalankan ulang sampai selesai. Atas permintaan pemilik, ketujuh pelajaran belum dimainkan di browser: tampilan visual, ukuran ponsel, dan penyelesaian pelajaran belum diperiksa.

## Masalah terbuka

- Progres 7 course utama hanya tersimpan di browser (langkah 6).
- Sumber Edge Function `tracko2` tidak ada di repo ini. Salinannya ada di `../Iostc undip 2026/TrackO2Android/supabase/`.
- Untuk akun hosted, SMTP khusus, verifikasi email, dan migrasi identitas lama belum selesai. Fungsi SQL, Edge Function, dan web harus dirilis bersama (langkah 5 dan 9).
- `country-cif.json` memuat sepuluh negara dua kali dengan angka yang sama. CarbsCulator sudah menyaringnya, datanya sendiri belum dibersihkan.
- Terjemahan zh-CN di halaman langkah 4, 7, dan 8 belum diperiksa penutur asli.
- Materi 7 course belum diuji dengan pelajar, dan sumber eksternalnya belum diverifikasi ulang.

## Cara memperbarui

Perbarui "Posisi sekarang", tabel langkah, dan "Masalah terbuka" setiap satu langkah selesai atau pekerjaan berhenti di tengah. Ganti isi yang lama, jangan menumpuk catatan. Riwayat sebelum 28 Desember 2026 bisa dibaca dengan `git show fdf2ef8:PROGRESS.md`.

**Profil bergaya game · In Review, 29 Desember 2026.** `/profil` menampilkan foto, nama, level, XP, dan jumlah pelajaran, course, serta badge. Gelar mengikuti badge terbaru. XP dihitung dari progres yang sudah tersimpan: 10 per pelajaran dan 50 per badge. Nama dan foto disimpan di browser (`tracko2:profile:v1`), foto dipotong menjadi 256 × 256 di perangkat. Avatar juga tampil di header. 40 tes, typecheck, dan lint berkas terkait lulus. Di gstack /browse lokal, unggah foto dan simpan diperiksa pada ID 1366 × 900, tampilan EN pada 390 × 844. Belum diperiksa: tampilan zh-CN, seluruh alur keyboard, dan perangkat fisik.
