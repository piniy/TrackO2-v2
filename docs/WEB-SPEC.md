# Spesifikasi pilot web TraCkO₂

Revisi tiket 18 dan kontrak pelaksanaan tiket 20–24. [Arah desain](WEB-REDESIGN.md) · [Alat dan API](WEB-STACK.md) · [Urutan](../ROADMAP.md). Sasaran pilot adalah agar pengunjung dapat memprediksi, melihat penyebab selisih emisi, mencoba skenario baru dan kembali ke bacaan tanpa wajib masuk.

## S1 Desain yang ditinjau pada tiket 18

Buat pasangan tampilan 390 dan 1440 px untuk katalog baru, katalog dengan posisi baca, prediksi, hasil dan soal lanjutan. Periksa juga lebar 320 px. Gunakan satu header dengan posisi merek, navigasi, bahasa dan akun Edukasi yang stabil. Pada ponsel ringkas navigasi ke menu berlabel, pertahankan akses bahasa dan tombol kembali. Saat menu ditutup fokus kembali ke pemicu.

Pakai [pedoman UI](UI-DEVELOPMENT.md) dan [token](../src/styles/tokens.css). Tata teks pada bidang terang, gambar percobaan pada bidang gelap, aksen limau untuk nilai yang berubah. Beri label dan nilai langsung agar warna tidak menjadi satu-satunya pembeda. Hindari dua judul berturut-turut, kartu bersarang dan animasi dekoratif. Pertahankan materi lama lewat tautan yang jelas.

## S2 Katalog dan perpindahan

- Kunjungan pertama menampilkan pertanyaan dan dua masukan energi 1 kWh yang sama. Pilihan Jakarta, Singapura atau sama besar membuka kasus dengan pilihan terisi. Pengguna masih harus mengonfirmasi sebelum hasil terbuka.
- Kunjungan dengan posisi valid mendahulukan tautan lanjut berisi judul dan bab. Tampilkan percobaan di bawahnya. Selama memuat progres, pencarian tetap berfungsi. Jangan pindahkan fokus ketika data tiba.
- Pertahankan pencarian tiga course, 11 pelajaran dan arsip. Saat nihil tampilkan aksi hapus pencarian. Kembali dari kasus memulihkan kueri dan fokus pemicu.
- Rute usulan /pilot/{locale}/education dan /pilot/{locale}/electricity menerima id, en, zh-CN. Locale asing kembali ke id. Hanya terima parameter prediction bernilai jakarta, singapore atau equal. Tautan tanpa pilihan membuka pertanyaan kosong. Ganti bahasa mempertahankan tahap, jawaban dan energi dalam sesi. Jangan taruh data akun di URL.

## S3 Percobaan

Desktop menempatkan kontrol di kiri dan grafik di kanan. Ponsel menyusun pertanyaan, grafik, kontrol dan umpan balik. Sebelum konfirmasi hanya tampilkan energi. Konfirmasi tanpa pilihan meminta pilihan dan memfokuskan grup. Setelah konfirmasi tampilkan jawaban, alasan, grafik emisi bersumbu nol, rumus, tahun, region dan sumber. Dua batang emisi berbagi skala tetap sampai nilai maksimum 2 kWh. Pisahkan sumbu energi dan emisi.

Gunakan [fungsi dan sumber 2024](../src/content/grid-case.js). Nilai berikut dalam g CO₂e sebelum pembulatan. Tampilkan maksimal dua desimal sesuai locale. Bandingkan nilai mentah.

| Tahap | kWh Jakarta / Singapura | Jakarta | Singapura | Lebih rendah |
| --- | --- | --- | --- | --- |
| Awal | 1 / 1 | 560.55 | 366.85 | Singapura |
| Eksplorasi | 2 / 2 | 1121.10 | 733.70 | Singapura |
| Soal lanjutan | 0.5 / 1 | 280.275 | 366.85 | Jakarta |

Setelah hasil awal, usulan rentang bersama 0.5–2 kWh dengan langkah 0.5 lewat slider dan input angka. Panggil gridCaseResults(kWh, kWh) secara eksplisit. Saat masukan kosong atau tidak valid, tampilkan batas dan jangan hitung. Faktor hilang memblokir build. Bila data tidak lengkap saat runtime, tampilkan status tidak tersedia. Estimasi listrik fasilitas ini tidak mengukur satu prompt aktual.

Soal lanjutan mengunci energi pada pasangan terakhir di tabel dan menyembunyikan hasil baru sampai jawaban kedua. Jelaskan mengapa urutan berubah. Coba lagi mengulang tahap sekarang. Mulai ulang membersihkan prediksi termasuk parameter URL dan mengembalikan 1 / 1. Sediakan jalan kembali ke katalog dan tautan pelajaran terkait.

## S4 Respons dan progres

Perubahan nilai memperbarui angka secara lokal tanpa menunggu jaringan. Transisi grafik 180–250 ms dapat diinterupsi. Reduced motion langsung menampilkan nilai akhir. Umumkan ringkasan sekali setelah perubahan selesai. Sediakan hasil teks, kontrol native dan fokus terlihat.

Pertahankan posisi baca terakhir melalui adaptor lama. Kasus belum memiliki checkpoint baru. Setelah percobaan, lanjutkan bacaan valid sebelumnya atau tampilkan pilihan belajar bila kosong. Jangan menyimpulkan kelulusan. Konflik lintas perangkat mengikuti adaptor yang ada. Jika penyimpanan gagal, izinkan membaca dan jelaskan batas penyimpanan.

## S5 Verifikasi

Mulai perubahan perilaku dari tes gagal. Uji jalur utama di 320, 390 dan 1440 px untuk ID, EN dan zh-CN. Catat browser, ukuran, keyboard, emulasi sentuh atau perangkat nyata. Pastikan tanpa gulir horizontal, semua kontrol terjangkau, grafik dapat dipahami tanpa warna, fokus kembali benar dan reduced motion bekerja. Uji ulang reload, Back, parameter asing, data hilang, offline, akun berbeda dan konflik. Bandingkan HTML awal tanpa JavaScript.

Pada tiket 24 minta pengguna mencoba prediksi, menjelaskan perubahan urutan dan menemukan posisi baca tanpa arahan. Catat kesulitan dan keputusan. Hasil otomatis tidak menggantikan penerimaan manusia. Blokir perluasan bila ada kesalahan angka, kehilangan progres, akses keyboard terputus, regresi performa yang belum diputuskan atau penolakan desain.
