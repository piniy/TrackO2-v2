# Rancangan kurikulum dan halaman Belajar

Status: disetujui 28 Desember 2026. Belum diuji dengan pengguna. Melengkapi [spesifikasi refactor](../../.scratch/rapikan-web/spec.md) langkah 3–4. Tujuh course, ID bab, URL, dan progres lokal tidak berubah.

## Inti usulan

1. **Jalur Inti 12 pelajaran** diambil dari 52 pelajaran yang ada. Sisanya menjadi Pendalaman dan tetap bisa dibuka bebas.
2. **Satu lab utama, Lab Jejak**, dipakai ulang di beberapa pelajaran dengan kontrol yang dibuka bertahap.
3. **Setiap angka punya label bukti**: Diukur, Diperkirakan, Proyeksi, atau Simulasi.
4. **Dua pelajaran dibuat sampai matang dan diuji ke pelajar** sebelum pola yang sama dipakai di pelajaran lain.

Audiens: publik pengguna AI yang pernah memakai chatbot, tanpa perlu paham watt, token, atau CO₂e. Rumus bersifat opsional.

Kemampuan akhir: pelajar bisa memeriksa klaim tentang jejak AI, membandingkan dua skenario dengan satuan yang benar, lalu memilih cara kerja dan menyebutkan apa yang belum diketahui.

## Apa yang diambil dari setiap acuan

Setiap acuan mendapat satu peran supaya halaman tidak menjadi campuran enam gaya.

| Acuan | Yang diambil | Yang tidak diambil |
| --- | --- | --- |
| Brilliant | Satu layar satu langkah: tebak, coba, baru dijelaskan | Streak, liga, langganan |
| TensorFlow Playground | Lab Jejak: semua kontrol terlihat, hasil langsung berubah, keadaan tersimpan di URL | Kontrol teknis tanpa pengantar |
| Code.org | Tugas proyek dan bantuan yang berkurang bertahap | Editor blok |
| Khan Academy | Peta unit, latihan ulang, status per kemampuan | Poin energi, bank soal besar |
| Harvard CS50 | Satu tugas akhir per unit dan satu proyek akhir | Video kuliah panjang |
| Distill | Grafik di dalam paragraf, catatan sumber di samping | Artikel panjang sebagai bentuk utama |

## Jalur Inti

| # | Pertanyaan | Bab yang dipakai | Yang dilakukan pelajar | Dasar data |
| --- | --- | --- | --- | --- |
| **A** | **Apa yang bekerja saat kamu menekan Kirim?** | | | |
| 1 | Bagaimana teks menjadi token? | `memahami-ai/token` | Memotong kalimat dengan dua kamus | Simulasi |
| 2 | Mengapa "Buat ulang" bekerja lagi dari awal? | `memahami-ai/inferensi` | Menjalankan tiga permintaan pada satu model | Simulasi |
| 3 | Ke mana prompt pergi? | `infrastruktur-ai/perjalanan` | Menyusun alur, lalu mencari titik putus | Simulasi |
| **B** | **Berapa energinya?** | | | |
| 4 | Apa beda watt dan watt-jam? | `infrastruktur-ai/daya` | Mengatur daya dan durasi sampai mencapai target Wh | Simulasi |
| 5 | Teks atau gambar? | `jejak-lingkungan-ai/tugas` | Menebak urutan 10 jenis tugas, lalu membuka data | Luccioni, diukur |
| 6 | Apakah model mini selalu lebih hemat? | `jejak-lingkungan-ai/prompt` | Mengubah model dan panjang prompt di Lab Jejak | Jegham Tabel 4, diperkirakan |
| **C** | **Dari listrik ke emisi dan air** | | | |
| 7 | Listrik sama, emisi sama? | `jejak-lingkungan-ai/lokasi` | Membalik urutan Jakarta dan Singapura | Google Cloud 2024 |
| 8 | Air yang mana? | `jejak-lingkungan-ai/air` | Memisahkan air pendingin dan air pembangkit listrik | Li dkk., Indonesia berupa proyeksi |
| 9 | Mengapa angka untuk satu prompt berbeda-beda? | `jejak-lingkungan-ai/klaim` | Mengaudit tiga angka dan memperbaiki satu unggahan viral | Luccioni, Google, Jegham |
| **D** | **Apa keputusanmu?** | | | |
| 10 | Perlu AI atau tidak? | `memilih-alat/alat` | Memilih alat, lalu melihat akibatnya | Kasus tulis sendiri |
| 11 | Revisi atau buat ulang? | `ai-efisien/revisi` | Memperbaiki draf dengan jumlah permintaan terbatas | Simulasi |
| 12 | Mutu, waktu, atau energi? | `memilih-alat/prioritas` | Mempertahankan pilihan ketika syarat tugas berubah | Lab Jejak |

**Proyek akhir: Audit pemakaian AI.** Pelajar memilih log fiktif seorang pelajar, pekerja kantor, atau usaha kecil, membandingkan dua usulan perubahan di Lab Jejak, lalu menyusun rekomendasi satu halaman berisi pilihan, perbandingan, sumber, dan hal yang belum diketahui.

Target waktu 6–8 menit per pelajaran, sekitar 90 menit untuk Jalur Inti di luar proyek. Angka ini hipotesis sampai diukur dengan pelajar. Course 06 dan 07 seluruhnya menjadi Pendalaman.

## Bentuk satu pelajaran

Lima sampai tujuh langkah. Kuis pilihan ganda tidak boleh menjadi satu-satunya bukti belajar.

1. **Tebak.** Pelajar memilih dugaan sebelum melihat data. Dugaan disimpan dan tidak dinilai.
2. **Coba.** Satu visual, satu variabel.
3. **Bandingkan.** Dugaan awal tampil di samping hasil.
4. **Jelaskan.** Paling banyak tiga paragraf pendek, dengan sumber dan label bukti.
5. **Terapkan.** Kasus baru tanpa petunjuk. Hanya langkah ini yang menandai pelajaran selesai.

### Contoh: pelajaran 6

> GPT-4o mini lebih kecil dari GPT-4o. Untuk prompt pendek, mana yang diperkirakan memakai energi lebih banyak?

| Prompt (token masuk / keluar) | GPT-4o | GPT-4o mini |
| --- | ---: | ---: |
| Pendek (100 / 300) | 0,423 ± 0,085 Wh | 0,577 ± 0,139 Wh |
| Panjang (10.000 / 1.500) | 2,875 ± 0,421 Wh | 3,098 ± 0,639 Wh |

- **Temuan pertama.** Rata-rata estimasi mini lebih tinggi. Penulis memperkirakan mini berjalan di perangkat keras yang lebih lama (A100).
- **Temuan kedua.** Saat pelajar menyalakan rentang ketidakpastian, rentang keduanya bertumpuk. Kesimpulan "mini lebih boros" ikut melemah.
- **Kasus baru.** DeepSeek-R1 dengan prompt panjang diperkirakan 29,078 Wh di server DeepSeek dan 7,410 Wh di Azure. Pelajar memilih penjelasan yang didukung data: tempat model dijalankan ikut menentukan hasil.

Pelajaran ini layak menjadi andalan karena jawabannya berlawanan dengan dugaan umum dan tidak bisa dijawab hanya dengan menghafal.

### Contoh: pelajaran 9

| Angka per permintaan teks | Sumber | Cara memperoleh |
| ---: | --- | --- |
| 0,047 Wh | Luccioni dkk. | Rata-rata pengukuran model uji di laboratorium |
| 0,24 Wh | Google | Median layanan Gemini Apps, Mei 2025 |
| 0,423 Wh | Jegham dkk. | Estimasi GPT-4o dari kecepatan API |

Pelajar mencari alasan ketiganya berbeda: model, panjang jawaban, dan batas pengukuran. Ketiganya tidak boleh diurutkan sebagai "AI mana yang paling hemat".

## Lab Jejak

```text
┌ Skenario ──────────┐  ┌ Hasil ───────────────────────────┐
│ Model     [GPT-4o▾]│  │ Energi   ▇▇▇▇├──┤   42 Wh        │
│ Prompt    ○P ●S ○Pj│  │ Emisi    ▇▇▇▇▇├───┤ …            │
│ Jumlah    ──●── 100│  │ Air      belum diketahui         │
│ Listrik   [Jakarta]│  │                                  │
├────────────────────┤  │ [Diperkirakan] Jegham dkk. 2025  │
│ + Bandingkan (B)   │  │ Belum termasuk: pelatihan, …     │
└────────────────────┘  └──────────────────────────────────┘
```

- Memakai rumus dan data di `src/science/v2` yang sudah ada. Tidak ada mesin hitung baru.
- Panjang prompt hanya tiga pilihan sesuai Tabel 4. Jangan menginterpolasi nilai di antaranya.
- Angka Jegham sudah mencakup PUE. Jangan mengalikannya lagi.
- Mengganti lokasi listrik adalah skenario, bukan pernyataan bahwa model itu berjalan di Jakarta. Tulis di dekat kontrol.
- Faktor listrik bawaan Indonesia 705,3 g CO₂e/kWh (Ember 2025), sama dengan tampilan kalkulator. Faktor Jakarta 560,55 dari Google Cloud hanya dipakai di pelajaran 7, dengan nama sumbernya.
- Data yang kosong tampil sebagai "belum diketahui", bukan nol.
- Kontrol dibuka bertahap: pelajaran 6 (model, panjang), 7 (listrik), 12 dan proyek akhir (semua, dua skenario).
- Keadaan lab tersimpan di URL agar guru bisa membagikan satu skenario.

## Halaman

| URL | Isi, dari atas ke bawah |
| --- | --- |
| `/belajar` | Pengunjung baru: satu tebakan. Pengunjung lama: tombol Lanjutkan. Peta empat unit Jalur Inti. Lab Jejak. Tujuh course sebagai Pendalaman. |
| `/belajar/[course]` | Kemampuan yang dilatih dan daftar pelajaran, dengan tanda Inti pada pelajaran terkait. |
| `/belajar/[course]/[lesson]` | Desktop: teks di kiri, visual tetap terlihat di kanan. Ponsel: visual di atas, satu langkah per layar. Bar bawah: Kembali, Periksa atau Lanjut. |
| `/belajar/lab` | Lab Jejak penuh tanpa panduan. |

Pelajaran bertanda Inti tetap berada di URL course asalnya. Jalur Inti hanya daftar ID di manifest, jadi materi tidak digandakan.

## Aturan data

| Sumber | Boleh dipakai untuk | Batas |
| --- | --- | --- |
| [Jegham dkk., arXiv 2505.09598](https://arxiv.org/abs/2505.09598), CC BY 4.0 | Tabel 4 di Lab Jejak, dengan atribusi | Estimasi dari kecepatan API dan dugaan perangkat keras, bukan pengukuran |
| [Repo HowHungryisAI](https://github.com/Nidhal-Jegham/HowHungryisAIRepo) | Bacaan dan pemeriksaan metode | README mensyaratkan izin tertulis untuk redistribusi. Jangan salin CSV ke situs sebelum ada izin |
| Luccioni, Li, Google, IEA, Google Cloud | Seperti di [inventaris sumber](REWORK_SOURCES.md) | Jangan campur skala tugas dan skala sektor dalam satu sumbu |

Pemeriksaan repo pada snapshot 7 Juli 2026:

- Folder `data/` berisi harga, kecepatan, dan skor model dari Artificial Analysis. Tidak ada kolom energi, air, atau karbon. Hasil estimasi ada di `output/`.
- `cleanshort.csv` dan `cleanlong.csv` identik byte demi byte. Akibatnya selisih pendek dan panjang di `output/` hari itu hanya berasal dari asumsi jumlah token keluaran. Snapshot lain belum diperiksa.
- `output/` hari itu memuat 54 model, 153 baris. Semua energinya hasil simulasi.

Karena itu gunakan Tabel 4 paper sebagai data tetap yang bisa dikutip, bukan CSV harian.

## Cara membuktikan pelajaran berhasil

Uji pelajaran pertama dengan 5–8 orang yang beragam. Beri satu soal setara sebelum dan sesudah, lalu satu kasus baru tanpa bantuan. Amati tempat mereka berhenti. Lanjut ke pelajaran lain jika sebagian besar bisa menjelaskan kasus baru dengan kata sendiri. Setelah Jalur Inti lengkap, lakukan pre-test dan post-test di satu kelas, dengan izin sekolah dan tanpa nama siswa.

## Cakupan 24 jam

Tenggat: 29 Desember 2026, sekitar pukul 23.00.

1. Lab Jejak dan pelajaran 6 dalam bahasa Indonesia.
2. Pelajaran 5, 7, dan 9, lalu pintu masuk di `/belajar`.
3. Uji dengan 5 orang, perbaikan, lalu EN dan zh-CN.
4. Proyek akhir versi satu log pekerja kantor, hanya jika tiga langkah di atas selesai.

Status 28 Desember 2026: langkah 1 dan 2 selesai. EN dan zh-CN sudah ditulis, belum ditinjau penutur asli. Uji dengan 5 orang belum dilakukan.

Status 29 Desember 2026: pelajaran 8 selesai ditulis dalam tiga bahasa, belum diperiksa di browser.

Dibangun di `apps/web` dan didemokan lewat alamat pratinjau. Situs lama tetap berjalan. Ditunda: login, sinkronisasi, sertifikat, dan tujuh pelajaran inti lain. Pemindahan course lama semula ditunda, lalu dikerjakan lebih awal atas permintaan pemilik pada 29 Desember 2026.

Pelajaran selesai ketika kasus terakhir terjawab benar. Percobaan bebas dan tidak ada skor. Tampilan ponsel menjadi prioritas.
