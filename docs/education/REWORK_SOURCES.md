# Kandidat sumber rework kurikulum

Inventaris untuk [kurikulum](CURRICULUM.md). Bagian aset dan data memetakan bahan ke pertanyaan belajar, bentuk visual, serta batas klaim sebelum penulisan dan integrasi.

## Aset visual untuk course

| Aset asal | Izin dan kesiapan | Pemakaian dalam pelajaran |
| --- | --- | --- |
| [Rak server NERSC](https://commons.wikimedia.org/wiki/File:Front_of_server_racks_at_NERSC.jpg) · Derrick Coetzee | CC0 1.0. [WebP lokal](../../public/assets/images/education/home-energy.webp). | **Kapan perlu AI?** Gunakan saat menjelaskan perangkat yang memproses permintaan. Foto memperlihatkan rak server di NERSC. Rute dan hasil pemrosesan dijelaskan lewat diagram tugas. |
| [Menara pendingin NERSC](https://commons.wikimedia.org/wiki/File:Marley_cooling_tower_at_NERSC_(1).jpg) · Derrick Coetzee | CC0 1.0. [WebP lokal](../../public/assets/images/education/home-water.webp). | **Berapa jejaknya?** Tunjukkan contoh pendinginan langsung. Buka diagram untuk jalur air fasilitas dan air dari penyediaan listrik. Foto berfungsi sebagai konteks fisik. |
| [Menara transmisi listrik](https://commons.wikimedia.org/wiki/File:Electricity_pylon_File_002.jpg) · Novoklimov | CC0 1.0. [WebP lokal](../../public/assets/images/education/articles/electricity-grid.webp). | **Berapa jejaknya?** Pakai pada pengantar tentang jaringan. Grafik Jakarta–Singapura tetap menjadi visual utama untuk perbandingan angka. Foto tidak mewakili salah satu region. |
| [Students using a computer](https://commons.wikimedia.org/wiki/File:Students_using_a_computer.jpg) · Bright Kwame Ayisi | CC0 1.0. [WebP lokal](../../public/assets/images/education/students-computer.webp). | **Bagaimana memakai AI dengan bijak?** Kandidat foto pembuka konteks belajar. Untuk latihan pemeriksaan, gunakan panel klaim dan sumber dengan teks yang dapat dipilih. Foto tidak mendokumentasikan penggunaan AI. |
| [IEA, grafik konsumsi listrik pusat data 2015–2025](https://www.iea.org/data-and-statistics/charts/data-centre-electricity-consumption-2015-2025) | CC BY 4.0. Halaman sumber menyediakan grafik dan unduhan. Kreditkan IEA dan tandai perubahan bila grafik diadaptasi. | **Berapa jejaknya?** Grafik dan data sekunder untuk membedakan skala global dari skala satu tugas. Buat ulang visual yang lebih sederhana bila fokusnya perbedaan estimasi historis dan proyeksi. |

Rincian pencipta, transformasi, dan sumber aset yang sudah ada tercatat di [panduan aset](../asset-sources.md). Foto pendukung menerangkan benda atau tempat. Grafik dan diagram berlabel menerangkan angka dan hubungan.

## Data yang akan diolah

| Data atau dokumen sumber | Fakta yang bisa dipakai | Cara menyajikan |
| --- | --- | --- |
| [Google Cloud, data region 2024](https://raw.githubusercontent.com/GoogleCloudPlatform/region-carbon-info/main/data/yearly/2024.csv) | Jakarta **560,55**, Singapura **366,85 g CO₂e/kWh**. Faktor ini menggambarkan intensitas jaringan setempat. | Dua batang dengan satu sumbu dan energi fasilitas awal **1 kWh** untuk masing-masing region. Sediakan contoh **0,5 kWh** di Jakarta untuk melihat kapan urutan hasil berbalik. Labeli jumlah kWh sebagai skenario dan hasil sebagai estimasi emisi listrik. |
| [Luccioni dkk., Power Hungry Processing](https://arxiv.org/pdf/2311.16863#page=6) · Tabel 2 versi arXiv | Rata-rata benchmark **0,047 kWh** untuk pembuatan teks dan **2,907 kWh** untuk pembuatan gambar per **1.000 inferensi**. Simpangan baku masing-masing **0,03** dan **3,31 kWh**. | Perbandingan dua tugas dengan penyebut yang sama. Tampilkan nilai numerik di kedua batang agar nilai kecil masih terbaca. Sertakan variasi di rincian sumber. Gunakan hasil untuk membaca benchmark yang diuji, dengan model dan konfigurasi pengujian sebagai pembatas. |
| [IEA, Key Questions on Energy and AI](https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary) · 2026 | Estimasi konsumsi listrik **seluruh pusat data global** pada 2025 sekitar **485 TWh**. Proyeksi IEA untuk 2030 sekitar **950 TWh**. | Dua batang dengan penanda teks **Estimasi 2025** dan **Proyeksi 2030**. Minta pelajar mengidentifikasi angka yang masih bisa berubah karena asumsi. Jangan gabungkan skala ini dalam sumbu yang sama dengan energi sebuah tugas. |
| [Berkeley Lab, 2024 United States Data Center Energy Usage Report](https://escholarship.org/content/qt32d6m0d1/qt32d6m0d1.pdf#page=56) · bagian Water and Emission Impacts | Perkiraan 2023 untuk **pusat data AS** sekitar **66 miliar liter langsung** di fasilitas dan **hampir 800 miliar liter tidak langsung** terkait penyediaan listrik. | Diagram dua jalur dan tombol untuk menampilkan setiap jalur. Uji pembacaan cakupan dengan menyembunyikan satu nilai dan meminta pelajar mengenali bahwa total belum diketahui. Dipakai sebagai estimasi tahunan sektor pusat data AS. |
| [BPS, Hasil Sensus Penduduk 2020](https://sensus.bps.go.id/berita_resmi/detail/sp2020/34/hasil-sensus-penduduk-sp2020-pada-september-2020-mencatat-jumlah-penduduk-sebesar-270-20-juta-jiwa) · rilis 21 Januari 2021 | **270,20 juta jiwa** adalah hasil sensus Indonesia untuk **September 2020**. | Buat kartu dengan angka, wilayah, periode data, dan tanggal rilis. Pasangkan dengan klaim simulasi yang menyebut angka itu sebagai jumlah penduduk “sekarang”. Pembaca menandai bagian yang tidak didukung dan memperbaiki klaim dengan periode yang benar. |
| [NIST AI 600-1, Generative AI Profile](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence) · bagian 2.2, serta [kerangka kompetensi UNESCO](https://www.unesco.org/en/articles/ai-competency-framework-students) | NIST membahas risiko jawaban yang tampak meyakinkan meskipun keliru. UNESCO memasukkan pertimbangan manusia dan etika dalam kompetensi AI. | **Kapan perlu AI?** Gunakan tiga kasus latihan yang ditulis sendiri: menghitung total belanja, merangkum catatan, dan mencari jadwal resmi. Pelajar memilih pendekatan berdasarkan ketepatan, manfaat dan kebutuhan verifikasi. Kasus menguji pertimbangan, tanpa membuat klaim akurasi untuk produk AI tertentu. |

## Contoh yang sudah dipetakan ke aktivitas

1. **Kapan perlu AI?** Buka dengan “Kamu butuh jadwal resmi hari ini. Ke mana kamu melihat?” Tawarkan sumber resmi, kalkulator, dan AI. Setelah pengguna memilih, jelaskan kapan AI bisa membantu merangkum jadwal yang sudah ditemukan. Sisipkan foto rak server ketika pengguna menelusuri apa yang terjadi saat sebuah permintaan benar-benar dikirim ke layanan AI.
2. **Berapa jejaknya?** Buka dengan kasus Jakarta–Singapura. Tampilkan faktor jaringan di samping kontrol kWh, perbarui batang dan angka saat nilainya berubah, lalu minta prediksi apakah urutan hasil akan terbalik saat Jakarta memakai 0,5 kWh. Pada pelajaran selanjutnya gunakan foto menara pendingin dan dua jalur penggunaan air. Simpan grafik IEA untuk pelajaran skala sektor agar pengguna tidak mencampurnya dengan satu tugas.
3. **Bagaimana memakai AI dengan bijak?** Mulai dari tugas menyiapkan satu paragraf untuk poster kelas. Beri kartu sumber BPS dan potongan instruksi untuk mencantumkan wilayah, periode, dan rujukan. Tampilkan jawaban simulasi dengan periode yang hilang, lalu minta pengguna memilih revisi yang memulihkan periode data. Format kartu dapat diterjemahkan ke ID, EN, dan zh-CN dengan angka dan rujukan yang sama.

## Video YouTube

Prioritas kurasi awal adalah video berbahasa Inggris. Judul dan tautan ditemukan melalui penelusuran publik. Putar video dan periksa segmen, durasi, bahasa, subtitle, serta ketersediaan embed sebelum memasukkannya ke situs.

| Video | Gagasan yang bisa dipelajari | Batas pemakaian |
| --- | --- | --- |
| [Large Language Models explained briefly](https://www.youtube.com/watch?v=LPZh9BOjkQs) · 3Blue1Brown | Visualisasi model bahasa dan bagaimana respons dibangun bertahap. | Gunakan untuk konsep model bahasa. Tambahkan sumber terpisah untuk perjalanan permintaan di pusat data dan konsumsi energi. |
| [The Truth About How Data Centers Use Water And Power To Keep Cool](https://www.youtube.com/watch?v=qxB2eeHud6Q) · CNBC | Contoh sistem pendingin dan konteks dampaknya terhadap kebutuhan listrik dan air. | Periksa angka yang dipakai dan cakupan fasilitasnya terhadap laporan teknis. |
| [What Is the 5-Step Prompt Framework and How Does It Work?](https://www.youtube.com/watch?v=lp-Ft3Ex5_k) · Google Prompting Essentials | Contoh bagaimana tujuan, konteks dan revisi membantu menghasilkan jawaban yang lebih berguna. | Perlakukan kerangka sebagai panduan praktis dari penyedia produk. Syarat latihan ditentukan oleh kebutuhan kasus. |
| [Check Yourself with Lateral Reading](https://www.youtube.com/watch?v=GoQG6Tin-1E) · Crash Course | Contoh menilai kredibilitas dengan membuka sumber lain. | Adaptasikan cara verifikasinya untuk jawaban AI yang berisi klaim atau rujukan. |
| [The Real Cost of AI Will Shock You](https://www.youtube.com/watch?v=YgoiujmwLKI) · Be Smart | Kandidat pembanding untuk memeriksa cara menjelaskan skala dampak dan perbedaan jenis bukti. | Periksa segmen terhadap [versi PBS](https://www.pbs.org/video/why-everyone-is-wrong-about-ais-environmental-impact-ssbzrf/) dan cocokkan setiap angka yang dipakai dengan laporan aslinya. |

Rujukan waktu awal untuk video 3Blue1Brown adalah 0:41, awal penjelasan tentang LLM menurut [daftar waktu pada versi dwibahasa](https://www.bilibili.com/video/BV1xmA2eMEFF). Cocokkan kembali dengan video YouTube sebelum menautkan ke menit tersebut.

## Rujukan materi

### Kasus prototipe: Jakarta dan Singapura

[Dataset Google Cloud 2024](https://raw.githubusercontent.com/GoogleCloudPlatform/region-carbon-info/main/data/yearly/2024.csv) mencatat faktor intensitas karbon jaringan 560,55 g CO₂e/kWh untuk Jakarta (`asia-southeast2`) dan 366,85 g CO₂e/kWh untuk Singapura (`asia-southeast1`). [Definisi dataset](https://github.com/GoogleCloudPlatform/region-carbon-info#understanding-the-data) menjelaskan bahwa faktor ini adalah rata-rata emisi operasional jaringan per unit listrik. Pengumuman pembukaan region [Jakarta](https://cloud.google.com/blog/products/infrastructure/new-google-cloud-region-in-jakarta-now-open/) dan [Singapura](https://cloud.google.com/blog/products/gcp/google-cloud-platform-comes-to-singapore) memberi konteks lokasi. [IEA, Energy and AI](https://www.iea.org/reports/energy-and-ai) memberi konteks independen tentang kaitan pasokan listrik pusat data dengan emisi.

Pelajaran memakai 1 kWh dan 2 kWh sebagai skenario perbandingan terkendali. Pada tantangan lanjutan, 0,5 kWh untuk Jakarta menghasilkan estimasi sekitar 280,28 g CO₂e, dibanding 366,85 g CO₂e untuk 1 kWh di Singapura. Skenario ini menggunakan faktor tahunan. Konsumsi listrik per tugas, pilihan penyediaan energi Google, dan emisi sepanjang siklus hidup berada di luar perhitungan.

### Rujukan per topik

| Sumber | Bahan untuk TraCkO₂ | Batas bukti |
| --- | --- | --- |
| [IEA, Energy and AI](https://www.iea.org/reports/energy-and-ai) · bab 3, 4 dan 7 | Hubungkan komputasi di pusat data, pasokan listrik, dan emisi. | Data pusat data dan proyeksi regional berada pada skala berbeda dari energi satu permintaan. |
| [Luccioni dkk., Power Hungry Processing](https://facctconference.org/static/papers24/facct24-6.pdf) | Rancang eksperimen membandingkan energi inferensi dalam kondisi yang didefinisikan. | Perbandingan berlaku pada tugas, model, perangkat dan konfigurasi pengujian yang dilaporkan. |
| [Google, Measuring the environmental impact of delivering AI at Google Scale](https://arxiv.org/abs/2508.15734) | Bandingkan komponen apa saja yang dihitung saat mengukur energi, emisi, dan air inferensi. | Pengukuran berasal dari lingkungan produksi penyedia tertentu. Periksa batas langsung dan tidak langsung sebelum membandingkan air. |
| [DW Indonesia, Inilah Dampak Pusat Data Terhadap Planet Ini](https://amp.dw.com/id/inilah-dampak-pusat-data-terhadap-planet-ini/a-78893047) | Bacaan Bahasa Indonesia untuk membuka diskusi tentang listrik, pendinginan dan dampak setempat. | Gunakan angka dari laporan yang dirujuk setelah memeriksa lokasi, tahun, dan satuan. |
| [UNESCO, AI competency framework for students](https://www.unesco.org/en/articles/ai-competency-framework-students) | Rancang tugas yang menguji pertimbangan manusia, etika dan pemahaman AI. | Kerangka ditujukan untuk pelajar. Sesuaikan kasus dan bahasa untuk audiens TraCkO₂. |

Untuk setiap klaim kuantitatif yang dipilih, catat lokasi bukti, satuan, kondisi pengukuran, dan batas sistem. Angka yang dibuat untuk simulasi ditandai sebagai ilustrasi. Lihat juga [metodologi kalkulator](../../METHODOLOGY.md).
