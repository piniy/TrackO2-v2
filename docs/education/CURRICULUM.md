# Jalur belajar penggunaan AI yang bijak

## Arah rework

Tiga course dikelompokkan menurut kemampuan. Versi pertama dari 11 pelajaran tersedia di katalog Education dalam ID, EN dan zh-CN.

| Course | Kemampuan yang dilatih | Bahan lama yang perlu dipetakan |
| --- | --- | --- |
| Kapan perlu AI? | Pilih alat yang cocok untuk suatu tugas dan jelaskan alasannya. | Perjalanan permintaan AI sebagai pengantar, bagian pemilihan alat dari course Kapan AI membantu? |
| Berapa jejaknya? | Bandingkan skenario energi, emisi atau air dan jelaskan batas estimasinya. | Course energi dan jejak karbon serta air, eksperimen perbandingan, dan contoh CarbsCulator. |
| Bagaimana memakai AI dengan bijak? | Susun permintaan, periksa klaim dalam jawaban, lalu pilih satu kebiasaan yang bisa diterapkan. | Course prompt dan kebiasaan, bagian pemeriksaan jawaban dari course Kapan AI membantu? |

Prototipe pertama: [Listrik sama, emisi sama?](../../case-emisi-listrik.html) dari course **Berapa jejaknya?**. Pembaca memprediksi hasil, menguji pemakaian listrik yang sama di Jakarta dan Singapura, lalu menjelaskan bagaimana perubahan konsumsi dapat membalik hasil. Faktor jaringan berasal dari [kasus Jakarta dan Singapura](REWORK_SOURCES.md#kasus-prototipe-jakarta-dan-singapura).

Lihat [arah produk](PRODUCT.md#arah-rework-kurikulum) dan [peta aset, data, dan aktivitas](REWORK_SOURCES.md). Enam course lama tetap tersedia dalam arsip katalog.

### Struktur halaman dan pelajaran

Gunakan [course Linux di roadmap.sh](https://roadmap.sh/courses/linux-and-the-command-line) sebagai acuan navigasi. Halaman **Education** menampilkan daftar course. Ringkasan course menampilkan kemampuan yang akan dilatih, daftar pelajaran, dan satu aksi utama untuk membuka pelajaran pertama atau melanjutkan ke posisi baca tersimpan. Di pembaca, tandai pelajaran aktif dan beri tautan ke pelajaran berikutnya. Semua pelajaran tetap bisa dibuka langsung. Posisi baca menunjukkan tempat untuk melanjutkan. Status latihan selesai memerlukan hasil pengerjaan.

Gunakan [Understanding Convolutions on Graphs di Distill](https://distill.pub/2021/understanding-gnns/#interactive) sebagai acuan penulisan pelajaran. Artikel itu membawa pembaca dari contoh konkret ke mekanisme, lalu menaruh kontrol, visual, dan rumus yang berubah dalam konteks yang sama. Untuk TraCkO₂, buka dengan sebuah kasus, kenalkan satu konsep yang dibutuhkan, beri satu tindakan untuk dicoba, lalu jelaskan hasil dan batasnya. Berikan kasus baru di akhir course untuk menguji apakah pembaca bisa menerapkan cara berpikir yang sama.

Di desktop, jaga kolom teks nyaman dibaca dan beri ruang lebih lebar pada grafik bila diperlukan. Di ponsel, urutkan pertanyaan, kontrol, hasil, dan penjelasan dalam satu kolom. Gunakan tombol atau kontrol formulir yang bisa dioperasikan lewat sentuhan dan keyboard. Tampilkan perubahan visual ketika nilainya berubah. Sediakan angka dan penjelasan yang sama saat reduced motion aktif. Tempatkan video berbahasa Inggris yang terkurasi dekat konsep yang dibantu, sebagai sumber pilihan.

| Course | Urutan pelajaran | Bukti penerapan |
| --- | --- | --- |
| Kapan perlu AI? | Pilih alat untuk sebuah tugas → telusuri apa yang terjadi ketika menekan Kirim → kenali kapan jawaban perlu dicek. | Pilih antara kalkulator, AI, atau sumber resmi untuk tugas baru dan jelaskan alasan. |
| Berapa jejaknya? | Bandingkan emisi listrik dua region → bedakan intensitas jaringan dan jumlah listrik yang dipakai → telusuri air untuk pendinginan dan pasokan listrik → tafsirkan hasil CarbsCulator. | Bandingkan dua skenario, sebutkan faktor yang mengubah hasil, dan jelaskan data yang masih dibutuhkan. |
| Bagaimana memakai AI dengan bijak? | Pilih fakta dan singkirkan data pribadi → susun permintaan → cek dan revisi hasil → pilih kebiasaan yang akan dicoba. | Perbaiki permintaan dan koreksi satu klaim yang belum didukung sumber pada kasus baru. |

Pada [pelajaran Jakarta–Singapura](../../course-berapa-jejaknya.html#listrik-dan-emisi), pertanyaan, pemilih skenario, grafik, dan rumus berada dalam satu bagian. Skenario awal memakai 1 kWh di kedua region. Tantangan menurunkan Jakarta ke 0,5 kWh sementara Singapura tetap 1 kWh. Faktor jaringan 2024 dan batas skenario tercantum di dekat hasil.

## Struktur awal

[Pedoman course v1](COURSE_MODELS.md) mencatat pola aktivitas, sumber dan struktur MDX yang dipakai pada versi awal.

Usulan lima jalur untuk [Sustainable AI Literacy](PRODUCT.md). Pengguna bebas masuk lewat pertanyaan mana pun. Nomor course di tabel berikut tetap dipakai sebagai rujukan internal. Untuk menguji pengalaman belajar, mulai pengembangan dari [latihan prompt](F01-S01.md).

| Urutan belajar | Course | Tantangan akhir |
| --- | --- | --- |
| 1. Pahami AI | 1 | Telusuri perjalanan satu permintaan dan temukan klaim yang tidak didukung sumber. |
| 2. Kenali jejak lingkungan AI | 3 dan 4 | Bandingkan dua skenario dan jelaskan batas estimasi energi, emisi dan air. |
| 3. Susun prompt | 2 | Perbaiki instruksi agar fakta penting tetap ada tanpa meminta revisi yang bisa dihindari. |
| 4. Gunakan AI dengan bijak | 5 | Pilih alat untuk satu tugas, lindungi informasi pribadi dan periksa hasilnya. |
| 5. Terapkan sehari-hari | 6 | Pilih perubahan kebiasaan berdasarkan data contoh dan jelaskan cara mengeceknya. |

## Rincian course

| Course | Urutan pelajaran | Praktik dan bukti pemahaman |
| --- | --- | --- |
| 1. Apa yang terjadi saat kamu menekan Kirim? | Perjalanan permintaan → melatih dan memakai model → listrik, panas dan pendinginan | Susun kembali perjalanan permintaan dengan tombol naik/turun. Tandai di mana energi dipakai dan jelaskan satu langkah dengan kata sendiri. |
| 2. Bagaimana meminta hasil yang kamu butuhkan? | Tujuan dan pembaca → konteks dan batas → format jawaban → periksa lalu revisi | Pilih potongan yang memenuhi kebutuhan, buang instruksi berulang, lalu susun prompt untuk kasus baru. |
| 3. Apakah semua tugas AI memakai energi yang sama? | Jenis tugas → membaca grafik → panjang keluaran dan profil model | Prediksi perbedaan dua skenario. Ubah satu variabel, catat satuan dan jelaskan hasil. Ulangi dengan variabel lain tetap. |
| 4. Dari mana emisi dan jejak air berasal? | Sumber listrik → intensitas karbon → pendinginan → air langsung dan tidak langsung | Ubah faktor emisi pada energi tetap. Lalu hilangkan satu faktor air dan jelaskan mengapa totalnya belum diketahui. |
| 5. Kapan AI membantu? | Pilih alat → cek jawaban → perbaiki bagian yang keliru | Tentukan cara menangani tiga pekerjaan, misalnya menghitung total belanja, merangkum catatan dan mencari jadwal resmi. Beri alasan, cek satu hasil dan koreksi informasi yang tidak didukung. |
| 6. Apa yang bisa kamu ubah minggu ini? | Baca estimasi → bandingkan dua kebiasaan → rencanakan tindakan | Gunakan aktivitas fiktif di CarbsCulator. Pilih satu perubahan yang tetap memenuhi kebutuhan dan jelaskan apa yang perlu diamati untuk menilainya. |

## Jalur 3 · Susun prompt

| Pelajaran | Yang dilakukan pembaca | Yang diperiksa |
| --- | --- | --- |
| 1. Tentukan penerima | Pilih instruksi untuk mengubah catatan menjadi pesan grup warga. | Tugas dan penerima sesuai. |
| 2. Pilih fakta | Tambahkan informasi yang dibutuhkan warga untuk hadir. | Hari, waktu, tempat dan perlengkapan tercakup. |
| 3. Jaga batas informasi | Temukan instruksi yang menambahkan tempat berkumpul saat hujan. | Klaim tanpa dasar dihapus dan status belum pasti dipertahankan. |
| 4. Rapikan permintaan | Pilih format yang diminta dan hilangkan pengulangan. | Dua ungkapan setara diterima secara bergantian. |
| 5. Susun prompt | Selesaikan [kasus terpandu dan tantangan baru](F01-S01.md). | Semua syarat tugas terpenuhi tanpa tambahan yang keliru atau berulang. |

Setiap syarat harus ditelusuri ke materi atau instruksi tugas. Jangan menuntut format, gaya, atau urutan yang tidak diajarkan. Refleksi lisan boleh melengkapi latihan, tanpa penilaian otomatis.

## Pola penulisan

Contoh untuk pelajaran intensitas karbon dalam course 4.

- **Sehari-hari.** “Dua komputer memakai listrik yang sama banyak. Apakah emisinya selalu sama?” Minta pembaca membuat prediksi.
- **Berbasis bukti.** Bandingkan dua skenario dengan 1 kWh listrik fasilitas dan faktor ilustratif 100 serta 500 g CO₂e/kWh. Tampilkan hasil 100 dan 500 g CO₂e. Tandai faktor sebagai asumsi latihan, tanpa mengaitkannya dengan negara tertentu.
- **Sedikit teknis.** Tunjukkan satu hubungan, emisi listrik = kWh fasilitas × intensitas karbon. Jelaskan bahwa penghitungan ini belum mencakup pembuatan perangkat. Rujuk [metodologi](../../METHODOLOGY.md).
- **Praktik mandiri.** Pertahankan energi, ganti faktor, lalu minta pembaca menjelaskan hasil kepada teman. Beri contoh pembanding setelah percobaan. Terima penjelasan setara dengan susunan kata berbeda.

## Ketentuan untuk setiap pelajaran

1. Tentukan satu tindakan yang dapat diamati. Mulai dengan contoh yang familier. Beri definisi singkat dan visual hanya jika memperjelas hubungan.
2. Setelah bacaan, minta pembaca menghasilkan sesuatu. Pilih aktivitas sesuai tujuan, misalnya memilih, menyusun, memperkirakan, menyelidiki atau memperbaiki. Kuis boleh menjadi cek singkat.
3. Beri respons berdasarkan tindakan. Tunjukkan yang sudah sesuai dan satu hal yang perlu diperbaiki. Pertahankan percobaan awal untuk perbandingan. Sediakan ulang dan petunjuk tanpa penalti.
4. Beri kasus berbeda tanpa panduan langkah demi langkah. Gunakan pilihan yang sudah ditentukan dan berikan contoh setelah mencoba.
5. Tutup dengan satu tindakan yang dapat diterapkan di luar situs. Sediakan sumber primer untuk klaim, tahun, satuan, konteks pengukuran dan batas generalisasi di dekat data.

## Bahan yang bisa dipakai kembali

| Bahan | Tujuan |
| --- | --- |
| [Artikel](../../src/content/articles.js) dan [perjalanan AI](../../src/components/journey.html) | Pengantar course 1, 2, 3 dan 4 |
| [Data edukasi](../../src/content/education-data.js) dan [referensi](../../src/content/references.js) | Tinjau sumber dan konteks sebelum menggunakan grafik pada course 3 dan 4 |
| [Skenario permainan](../../src/content/game-cards.js) dan [kalkulator](../../kalkulator.html) | Latihan tambahan course 5 dan 6 |

## Video YouTube

Kurasi berdasarkan kecocokan dengan tujuan pelajaran. Catat judul, kanal, URL, durasi, bahasa, subtitle yang diperiksa, menit relevan, alasan pemilihan dan tanggal peninjauan. Cek klaim numerik ke sumber aslinya. Satu video dapat dirujuk dari beberapa pelajaran melalui ID yang sama. Muat pemutar setelah dipilih. Jika video hilang atau tidak dapat diputar, pertahankan bacaan dan latihan serta tawarkan tautan bila tersedia. Daftar video aktual belum dikurasi.
