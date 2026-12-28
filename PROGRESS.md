# Status TraCkO₂

**Pembaca tujuh course · In Review.** Langsung buka bab tujuan, posisi terakhir atau bab pertama. Tombol panah kembali ke katalog, sidebar dapat ditutup dan penghitung lencana disembunyikan. 142 tes dan build lulus. Chrome otomatis pada Infrastruktur AI ID 1155 × 967, EN 390 × 844 dan zh-CN 320 × 700 menguji klik, Enter di desktop, Escape di layar sempit, pindah bab, lanjut baca dan kembali ke katalog. Belum diuji di perangkat fisik.

**Education · [Course 01](docs/education/v2/COURSE-01.md) · In Review.** Tujuh latihan interaktif dan satu tantangan menggantikan kuis dasar dalam ID, EN dan zh-CN. ID bab dan progres lokal v1 dipertahankan. Chrome otomatis pada EN 1280 × 800 (Enter), ID 390 × 844 dan zh-CN 320 × 700 (klik) menyelesaikan alur, mencoba kesalahan, mengganti bahasa dan memuat ulang progres tanpa luapan horizontal. 141 tes dan build lulus. Revisi diuji dengan koreksi label, prediksi konteks baru, dua volume inferensi, langkah ditolak, pembatalan transkripsi dan audit unggahan gagal. Simulasi lokal, belum diuji di perangkat fisik atau dengan pelajar. Tinjau apakah pelajar bisa menjelaskan kapan inferensi baru terjadi.

**Tracker · Supabase Auth · In Review.** Daftar, masuk, keluar dan pemulihan email memakai SDK Supabase Tracker. OTP Edukasi tetap terpisah. [Konfigurasi dan batas rilis](README.md#akun-dan-koneksi-android). Pengujian lokal Supabase dan Mailpit berhasil sampai masuk dengan kata sandi baru. Simulasi Chrome menguji formulir dan dashboard. URL lokal serta batas delapan karakter disimpan di Supabase Tracker. SMTP khusus, verifikasi email hosted, migrasi identitas lama dan penerbitan bersama fungsi SQL, Edge Function dan web masih terbuka.

**UI bersama · Migrasi shadcn/ui · In Review.** Formulir masuk dan daftar kini memakai satu kartu tanpa pratinjau ponsel. 131 tes dan build lulus setelah revisi. Chrome otomatis ID 1293 × 1047, EN 390 × 844 dan zh-CN 320 × 700 menguji tampilan, ketikan, Enter, klik, kata sandi berbeda dan perpindahan mode tanpa mengirim kredensial. Menunggu review pengguna.

**Verifikasi awal migrasi.** [Pedoman](docs/UI-DEVELOPMENT.md) dan [uji build](tests/shadcn.test.js). Semua 30 halaman memakai tema dan atribut hasil render shadcn. Alpine, elemen HTML native dan CSS khusus halaman tetap digunakan. Pendaftaran pustaka mendahului startup Alpine. 130 tes dan build lulus. Chrome otomatis 390 × 844 dan 1366 × 844 tanpa luapan horizontal saat muat. Alur ID, EN, zh-CN meliputi pencarian dan reset pustaka, dialog jalur belajar, kalkulator, navigasi course dan koleksi pusat data dengan klik, ketikan, Enter serta Escape. Belum ada penerimaan pengguna, uji perangkat fisik atau pengujian autentikasi langsung. Review pustaka ditunda selama review UI.

**Education v2 · [Pustaka belajar](edukasi.html#library) · Review ditunda selama review UI.** Pencarian dan filter jenis serta topik meliputi 6 artikel, 21 publikasi galeri, 2 kalkulator, 4 eksperimen dan 1 halaman permainan. Koleksi tujuh referensi bab tetap terpisah. 128 tes dan build lulus. Chrome otomatis ID dan zh-CN 390 × 844 serta EN 1366 × 768 dengan klik, ketikan dan Escape menguji pencarian penulis, hasil kosong, reset, filter air, dialog artikel dan tautan eksperimen. Tujuh tujuan interaktif terbuka dalam EN. Belum ada uji perangkat fisik, penerimaan pelajar atau pemeriksaan ulang tautan eksternal. Tinjau apakah pelajar bisa menemukan alat dan publikasi dengan filter.

**Education v2 · Bacaan terintegrasi course 01–07 · Review ditunda selama review pustaka.** [Peta sumber](docs/education/v2/LESSON-RESOURCES.md). Enam artikel dan tujuh sumber tersedia di 15 bab termasuk tantangan taman. 127 tes dan build lulus. Chrome otomatis ID dan zh-CN 390 × 844 serta EN 1366 × 768 menguji tujuh bab tambahan dengan Enter dan klik, lebar layar, kuis inferensi dan progres setelah muat ulang. Belum ada uji perangkat fisik, penerimaan pelajar atau verifikasi ulang sumber eksternal. Tinjau kegunaan bacaan saat mengerjakan soal.

**Education v2 · Pilot course 03 · Digabung dalam review bacaan.** [Peta dan uji penerimaan](docs/education/v2/LESSON-RESOURCES.md). Empat artikel, lima sumber dan percobaan CarbsCulator. 126 tes dan build lulus. Chrome otomatis ID dan zh-CN 390 × 844 serta EN 1366 × 768, klik bacaan bab air dan tombol panah pada penggeser. Empat gambar menghasilkan estimasi 18 g CO₂e di pelajaran dan kalkulator. Belum diuji pelajar atau perangkat fisik. Tautan eksternal dan isi ilmiah belum diverifikasi ulang.

**Education v2 · Beranda dan katalog · Review ditunda selama pilot 03.** Dua latihan mandiri dihapus dari [Education](edukasi.html). Tautan course lama menuju bab infrastruktur dan pemilihan alat. Katalog bernomor dan empat kelompok materi lipat. 124 tes dan build lulus. Chrome otomatis dengan klik di 1355 × 1047 ID serta 390 × 844 EN dan zh-CN memeriksa empat tautan, lebar halaman dan ketiadaan dua latihan. Tautan langsung ke eksperimen energi membuka grupnya. Belum diuji di perangkat fisik atau oleh pelajar.

**Education v2 · Redesign Education · In Review.** [Beranda](edukasi.html) menampilkan progres lokal 52 pelajaran dan 7 tantangan, Essentials terpisah (7 soal dan tautan bab), simulasi kampanye (5 keputusan), serta sertifikat cetak setelah jalur lengkap dan kampanye. Review course 07 ditunda. Narasi memakai suara lokal bila tersedia. 123 tes dan build lulus. Chrome otomatis ID 390 × 844 klik dan Escape, draf setelah kembali, kelulusan dua latihan dan muat ulang, sertifikat terkunci. Pada 1366 × 768 status course disimulasikan dan tampilan cetak diperiksa. Belum diuji suara, hasil PDF, perangkat fisik, EN/zh-CN atau penerimaan pelajar. Lanjutkan pengembangan visual tiap topik dan tinjau durasi Essentials.

**Education v2 · 07 AI untuk Keberlanjutan · In Review.** [Course](course-ai-untuk-keberlanjutan.html) berisi tujuh pelajaran dan audit taman ID/EN/zh-CN. Build lulus. Chrome otomatis 390 × 844 px versi ID dari katalog dengan klik, pilihan dan penggeser. Simulasi surya, deteksi burung dan energi bersih, rancangan kantin serta tantangan selesai. Setelah muat ulang status 7/7, penghargaan course dan pilihan pembanding tersimpan. Belum ada verifikasi perangkat fisik, bahasa lain atau penerimaan pelajar. Ketujuh course mencakup 52 pelajaran versi awal. Tantangan lintas course masih direncanakan.

**Education v2 · 06 Membangun Kebiasaan Berkelanjutan · Review ditunda selama course 07.** [Course](course-kebiasaan-berkelanjutan.html) berisi enam pelajaran dan tantangan rencana pribadi ID/EN/zh-CN. Build lulus. Chrome otomatis 390 × 844 px versi ID dari katalog dengan klik, isian angka dan pilihan. Satu entri uji jurnal bertahan setelah muat ulang, lalu tantangan selesai dengan status 6/6 dan pilihan tugas tersimpan. Jurnal di browser, Tracker hanya tautan. Belum diuji pada bahasa lain, perangkat fisik atau pelajar selama tujuh hari.

**Education v2 · 05 Menggunakan AI secara Efisien · Review ditunda selama course 06.** [Course](course-ai-efisien.html) berisi delapan pelajaran, dua kasus perakitan prompt termasuk tantangan akhir, dan simulasi revisi. Tersedia ID/EN/zh-CN. Build lulus. Chrome otomatis 390 × 844 px versi ID dari katalog memakai klik, pilihan dan penggeser. Pilihan lokasi hujan tanpa sumber memicu petunjuk. Setelah koreksi, simulasi dua revisi (240 vs 210 Wh), tantangan dan muat ulang, status 8/8 dan penghargaan course tampil. Bahasa lain, perangkat fisik dan penerimaan pelajar belum diuji.

**Education v2 · 04 Memilih Alat yang Tepat · Review ditunda selama course 05.** [Course](course-memilih-alat.html) berisi enam pelajaran dan tantangan akhir ID/EN/zh-CN. Build lulus. Chrome otomatis 390 × 844 px versi ID dari katalog dengan klik dan pilihan. Percobaan membagikan berkas mentah pada skenario privasi memunculkan umpan balik spesifik. Setelah revisi, tantangan dan muat ulang, status 6/6 dan penghargaan course tampil. Bahasa lain, perangkat fisik dan penerimaan pelajar belum diuji.

**Education v2 · 03 Jejak Lingkungan AI · Review ditunda selama course 04.** [Course](course-jejak-lingkungan-ai.html) memuat 11 pelajaran dan satu audit akhir ID/EN/zh-CN. Build lulus. Satu alur otomatis Chrome 390 × 844 px versi ID dari katalog dengan klik, pilihan dan penggeser. CarbsCulator dibuka pada tab uji dengan tautan dari materi. Lima gambar menghasilkan estimasi prototipe 22,50 g CO₂e dan satu gambar 4,50 g CO₂e. Setelah audit dan muat ulang, lencana lokal 11/11 dan penghargaan course tampil. Belum diuji pada perangkat fisik, bahasa lain, atau dengan pelajar.

**Education v2 · 02 Infrastruktur AI · Review ditunda selama course 03.** [Course](course-infrastruktur-ai.html) berisi tujuh pelajaran termasuk lab 2.2, empat simulasi ilustratif dan tantangan akhir ID/EN/zh-CN. Build lulus. Alur Chrome otomatis 390 × 844 px versi ID dari katalog dengan klik, pilihan dan slider. Skrip awal melewatkan tombol Lanjut di tengah misi. Setelah skrip disesuaikan, progres 2/7 saat kembali dari lab, 7/7 dan penghargaan course setelah tantangan serta muat ulang. Versi lain, perangkat fisik, validasi pelajar dan sinkronisasi akun belum diuji.

**Education v2 · 01 Memahami AI · Review ditunda selama course 02.** [Course](course-memahami-ai.html) dari katalog, tujuh pelajaran dan tantangan akhir ID/EN/zh-CN. Build lulus. Satu alur Chrome otomatis 390 × 844 px menggunakan klik di versi ID, dari katalog hingga ketiga eksperimen, semua jawaban benar dan muat ulang. Status lokal 7/7 dan Dasar AI bertahan. EN, zh-CN, perangkat fisik dan penerimaan pelajar belum diuji. Belum ada sinkronisasi akun.

**Education v2 · 2.2 Inside a Data Center · Review ditunda selama pengembangan course 01.** [Pelajaran](inside-data-center.html) dari katalog, enam bagian ID/EN/zh-CN, diagram SVG, simulasi ilustratif, misi dan lencana perangkat. [Hasil uji dan batas](docs/education/v2/DATA-CENTER.md#uji-prototipe).

**Tiket 19 — Tiga course utama · Review ditunda selama revisi 18.** Katalog Education menyediakan 11 pelajaran dalam ID, EN dan zh-CN. Uji Chrome lokal mencakup pencarian, latihan, perubahan grafik, pergantian bahasa dan lanjut dari posisi baca. [Kurikulum](docs/education/CURRICULUM.md#struktur-halaman-dan-pelajaran) · [Bukti dan batas verifikasi](.scratch/edukasi/issues/19-tiga-course-utama.md).

**Tiket 18 — Konsistensi UI TraCkO₂ · Review ditunda selama prototipe 2.2.** Katalog dan eksperimen Vite kini berbagi navigasi, prediksi dan jalur kembali. Build dan 116 tes lulus. [Bukti Chrome, batas dan penerimaan](.scratch/edukasi/issues/18-konsistensi-ui-web.md#bukti-revisi-vite).

**Tiket 17 — Prototipe emisi listrik · Review ditunda selama review UI.** [Kasus Jakarta dan Singapura](docs/education/REWORK_SOURCES.md#kasus-prototipe-jakarta-dan-singapura) tersedia dari katalog Edukasi. Uji lokal mencakup prediksi, grafik, percobaan ulang dan reduced motion.

**Tiket 14 — Akun Edukasi baru · Ditunda selama review prototipe.** Alur akun diterima pada pratinjau dengan [Supabase hosted](docs/education/ACCOUNT.md). Uji lokal Chrome dan Mailpit juga lulus. Tiket 01–13 tersedia untuk penerimaan pengguna.

**Bahasa web** — Bahasa Indonesia (ID), English (EN), dan Mandarin Sederhana (简体中文, zh-CN). Terapkan pada materi, navigasi, instruksi, dan umpan balik baru. [Arah produk](docs/education/PRODUCT.md).

## Tiket pengembangan

Satu berkas per tiket di [backlog Edukasi](.scratch/edukasi/issues). Setiap berkas memuat dependensi dan kriteria penerimaan.

| Tiket | Lingkup | Status |
| --- | --- | --- |
| [01](.scratch/edukasi/issues/01-susun-prompt.md) | Pelajaran Susun prompt | Implementasi tersedia, penerimaan ditunda |
| [02](.scratch/edukasi/issues/02-katalog.md) | Katalog | Implementasi tersedia, penerimaan ditunda |
| [03](.scratch/edukasi/issues/03-lanjutkan.md) | Lanjutkan belajar | Implementasi tersedia, penerimaan ditunda |
| [04](.scratch/edukasi/issues/04-eksperimen-energi.md)–[05](.scratch/edukasi/issues/05-eksperimen-karbon-air.md) | Eksperimen energi, karbon dan air | Implementasi tersedia, penerimaan ditunda |
| [06](.scratch/edukasi/issues/06-urutan-permintaan.md) | Urutan permintaan | Implementasi tersedia, penerimaan ditunda |
| [07](.scratch/edukasi/issues/07-pilih-alat.md) | Pilih alat | Implementasi tersedia, penerimaan ditunda |
| [08](.scratch/edukasi/issues/08-course-permintaan.md)–[13](.scratch/edukasi/issues/13-course-kebiasaan.md) | Enam course | Implementasi tersedia, penerimaan ditunda |
| [14](.scratch/edukasi/issues/14-akun-kembali.md) | Akun kembali ke pelajaran | Review ditunda |
| [15](.scratch/edukasi/issues/15-akun-transisi.md)–[16](.scratch/edukasi/issues/16-sinkronisasi.md) | Lingkungan akun Edukasi baru dan sinkronisasi | Backlog |
| [17](.scratch/edukasi/issues/17-prototipe-emisi-listrik.md) | Prototipe emisi listrik | Review ditunda |
| [18](.scratch/edukasi/issues/18-konsistensi-ui-web.md) | Konsistensi UI TraCkO₂ | In Review |
| [19](.scratch/edukasi/issues/19-tiga-course-utama.md) | Tiga course utama dengan aktivitas, visual, dan data nyata | Ditunda |

## Konteks

**D7 — Navigasi Edukasi.** Halaman utama Edukasi menjadi [pengantar dan navigasi](docs/education/NAVIGATION.md). [Simulasi lokal dan MDX tanpa admin](docs/education/ARCHITECTURE.md) sudah dipilih. [Pedoman course](docs/education/COURSE_MODELS.md) dan [jalur belajar](docs/education/CURRICULUM.md) masih berupa usulan.

Halaman [Edukasi](edukasi.html) saat ini memakai artikel, visualisasi, tautan ke permainan dan kalkulator. Enam bacaan awal ada di [articles.js](src/content/articles.js). [Verifikasi terdahulu](docs/verification-education-campaign-2026-10-27.md) membahas halaman lama. Efektivitas latihan, penggunaan pada perangkat nyata dan integrasi progres akun belum diuji untuk rancangan ini.

[Akun dan database](docs/education/ACCOUNT.md) — pratinjau web menggunakan proyek Supabase Edukasi hosted. Panduan konfigurasi memuat variabel build Vercel dan template OTP.

**Fondasi** — [pertahankan Vite](docs/education/ARCHITECTURE.md) untuk tahap awal. Belum ada perbandingan performa dengan Next.js.

**Berikutnya** — tinjau hasil [tiket 18](docs/WEB-SPEC.md) untuk katalog, prediksi, hasil dan lanjut belajar. [Tiket 20–29](ROADMAP.md#f07--redesign-dan-pilot-nextjs) masih backlog. Sinkronisasi posisi baca di lingkungan hosted memerlukan migrasi titik baca baru sebelum dapat diuji. Urutan pekerjaan lanjutan ada di [roadmap](ROADMAP.md).
