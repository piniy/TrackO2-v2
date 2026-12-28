# 2.2 · Inside a Data Center

## Uji prototipe

Revisi Beban dan Misi. Perubahan kW dibandingkan dengan beban 25%. Rumus dan latihan pendinginan dapat dibuka terpisah. Pencocokan fungsi dan diagnosis memakai dua layar dalam satu tab. Chrome otomatis pada 320, 390, 768 dan 1440 px menguji jawaban kosong, pemulihan tahap diagnosis setelah muat ulang, jawaban benar lewat Enter dan lencana lokal. npm test 121 lulus dan build berhasil.

Revisi fokus visual. Amati menampilkan pemutar 16:9 di atas penjelasan. Pada lebar 885 px, iframe berukuran 814 × 458 px. Uji otomatis juga mencakup 320, 390, 768 dan 1440 px. Diagram hanya muncul saat Jelajahi dan Aliran. Pemutar dilepas ketika pindah bagian. Urutan enam bagian tetap.

[Naskah MDX](../../../src/content/education/inside-data-center) dan [halaman](../../../inside-data-center.html) tersedia lokal. npm test 119 lulus, npm run build lulus. Chrome otomatis di preview 1440, 768, 390 dan 320 px, klik, Enter, tap emulasi 390 dan reduced motion 320. Dari katalog EN, uji hotspot, pergantian zh-CN dan ID, 75% menghasilkan 104 kW ilustratif, jawaban kosong, misi benar dan profil setelah muat ulang. Permintaan iframe diblokir saat uji agar alur alternatif teruji. Pemutaran, takarir, perangkat fisik dan penerimaan pelajar belum diuji. Profil berupa dialog lokal di pelajaran. Belum ada sinkronisasi badge, Three.js, Sprout atau peta. Spesifikasi berikut mencakup target lanjutan.

[Kontrak penulisan](CURRICULUM.md) · [Progres](PROGRESS.md) · [Arsitektur](README.md)

Tujuan tunggal berupa kemampuan menjelaskan hubungan komputasi, listrik, jaringan dan pendinginan saat mendiagnosis gangguan baru. Sprout memandu bila diminta. Satu adegan dipakai bersama 2.1–2.6 dan eksperimen 3.1, 3.3, 3.6.

| Bagian | Pengalaman inti | Sasaran waktu |
| --- | --- | --- |
| predict | “Jawaban AI muncul di ponselmu. Peralatan apa yang bekerja di tempat lain?” Pilih dugaan atau belum tahu. | 30 dtk |
| observe | Amati fasilitas asli melalui video pilihan atau ilustrasi berteks. | 60 dtk |
| explore | Buka potongan bangunan. Telusuri distribusi listrik, rak, akselerator, jaringan dan pendingin lewat hotspot atau daftar. | 90 dtk |
| trace | Ikuti satu jalur dengan tombol langkah, jeda dan ulang. Empat lapisan tersedia untuk eksplorasi. | 60 dtk |
| operate | Ubah beban dan amati sistem pendukung. Coba gangguan pendingin dengan petunjuk. | 90 dtk |
| mission | Lengkapi fasilitas sekolah dan diagnosis gangguan baru. | 90 dtk |
| selesai | Ringkas hubungan sistem, beri Data Center Explorer, nyalakan gedung Compute City dan tawarkan lanjut. | 15 dtk |

Total target 7 menit 15 detik. Bila uji pengguna melewati target, pindahkan simulator rinci ke lab opsional. Pertahankan eksplorasi, diagnosis dan alternatif video.

## Sumber video

Kandidat google-dc-design adalah [Google Cloud Tech](https://www.youtube.com/watch?v=9IZ4qPAL-vA), bahasa Inggris, segmen awal 111–146 detik berdasarkan [transkrip resmi](https://datacenters.google/discovering-data-centers/how-does-google-design-its-data-centers/). Tinjau batas klip, takarir dan izin semat sebelum aktivasi. Gunakan [parameter pemutar YouTube](https://developers.google.com/youtube/player_parameters) setelah pengguna memilih memuat video. Tanpa autoplay atau permintaan thumbnail eksternal sebelum pilihan. Sediakan tautan asli dan teks lokal bila pemutar gagal.

Contoh padanan lokal untuk desain ini. “Udara melewati rak dan membawa panas dari perangkat. Peralatan pendingin memindahkan panas dari udara ke air dalam pipa. Panas akhirnya dilepaskan ke lingkungan. Fasilitas lain dapat menggunakan sistem berbeda.”

## ADR 07 · SVG sebagai dasar dan Three.js untuk eksplorasi ruang

Gunakan SVG berlapis dengan kontrol HTML untuk tampilan isometrik, peta dan profil. CSS dan Web Animations API menangani sorotan, aliran, transisi dan perayaan yang bisa dilewati. Hindari animasi terus-menerus saat tab atau bagian tidak terlihat. Saat reduced motion aktif tampilkan diagram langkah statis, panah, label, pola dan nilai setara.

Eksperimen Three.js hanya untuk membongkar rak, memutar model atau melihat hubungan spasial yang sulit dibaca di SVG. Buat model Blender dengan node bernama sesuai ID hotspot, ekspor GLB dan muat secara dinamis setelah pilihan 3D. Gunakan kamera ortografis, sudut awal sama dengan SVG, batas zoom dan tombol reset. Raycasting dan tombol HTML mengirim aksi selectComponent yang sama. Tidak perlu React Three Fiber atau runtime React tambahan.

Renderer membaca selectedComponent, layer, workload, fault dan step dari mesin aktivitas. Jaga state saat berganti renderer. Render saat ada perubahan, batasi resolusi di ponsel, hentikan loop, lepas listener serta dispose geometri, material, tekstur dan renderer saat keluar. Bila konteks hilang atau aset gagal, kembali ke SVG tanpa kehilangan jawaban. Ukur waktu interaktif, ukuran unduhan, memori dan keberhasilan diagnosis di perangkat sasaran. Pertahankan SVG saja bila 3D tidak membantu. Belum ada paket atau aset 3D terpasang oleh rancangan ini.

## Model ilustratif

Untuk beban u dalam 0–100 persen, daya komputasi = 20 + 0,8 × u kW, daya pendingin = 0,2 × daya komputasi dan daya lain = 8 kW. Jumlahkan ketiganya. Energi kWh memerlukan durasi dalam jam. Tolak nilai tidak valid. Ini angka fiktif untuk pembelajaran, tidak boleh menjadi faktor CarbsCulator atau estimasi satu prompt.

| Beban | Komputasi | Pendingin | Lain | Total |
| --- | --- | --- | --- | --- |
| 25% | 40 | 8 | 8 | 56 kW |
| 50% | 60 | 12 | 8 | 80 kW |
| 75% | 80 | 16 | 8 | 104 kW |

Lapisan data mengikuti permintaan dan respons. Listrik bercabang ke peralatan. Panas bergerak dari perangkat ke lingkungan. Air menunjukkan contoh sirkulasi, evaporasi dan pembuangan. Gangguan memakai keadaan kualitatif terpisah. Sembunyikan hasil daya normal saat gangguan aktif. Jangan mengarang suhu, waktu kegagalan atau volume air.

## Rubrik dc-diagnose

Fasilitas memiliki server dan harus melayani pengguna jarak jauh secara berkelanjutan. Minta pengguna memilih sistem yang diperlukan, memasangkan fungsi lalu mendiagnosis satu kasus. Sediakan alternatif tombol untuk semua aksi seret.

- Wajib memasangkan server dengan pemrosesan, listrik dengan pasokan daya, jaringan dengan akses jarak jauh dan pendinginan dengan pembuangan panas. Printer, lampu dekoratif dan layar tambahan tidak wajib.
- Latihan terbimbing memakai suhu naik saat layanan masih terhubung. Bila memilih jaringan, tunjukkan bukti koneksi dan tanyakan ke mana panas berpindah.
- Kasus mandiri A memperlihatkan komputasi lokal normal, suhu stabil dan sambungan luar terputus. Terima jaringan dengan bukti putusnya akses luar.
- Kasus mandiri B memperlihatkan koneksi normal dan sebagian server tidak tersedia. Terima penurunan kapasitas komputasi dengan bukti server tidak tersedia.
- Lulus bila pasangan, diagnosis dan bukti benar dalam satu kasus mandiri. Bila solusi dibuka, pindah varian. Jangan ulang varian yang solusinya telah terlihat sebagai bukti mandiri. Jika semua habis, sediakan kasus tambahan sebelum menilai kembali.

Uji setara untuk SVG, daftar HTML dan 3D. Ganti bahasa di tengah misi, putuskan jaringan saat video dimuat, ulang kasus benar dan pastikan hanya satu badge tersimpan.
