# Kurikulum dan cara menulis

[Arsitektur](README.md) · [Contoh pelajaran](DATA-CENTER.md) · [Aturan kelulusan](PROGRESS.md)

## Arah tujuh course yang disepakati

Tujuan untuk pelajar sekolah menengah mengikuti naskah TraCkO₂ halaman 1–3, terutama bagian II.D. Pelajar menjelaskan dampak penggunaan AI, membaca estimasi secara kritis dan memilih cara kerja yang tetap memenuhi kebutuhan belajar. Urutan ini menjadi acuan desain. Tabel silabus di bawah masih mendokumentasikan versi aplikasi saat ini.

| Course | Bukti penerapan yang dituju |
| --- | --- |
| 01 [The Invisible Machine](COURSE-01.md) | Jalankan alur inferensi dan perbaiki alur yang gagal. |
| 02 Inside a Data Center | Bedakan beban perangkat dan fasilitas saat mengatur pendinginan. |
| 03 The Energy Behind AI | Bandingkan estimasi Wh per permintaan dan total untuk dua beban kerja. |
| 04 From Electricity to Carbon | Ubah satu faktor hingga urutan emisi berbalik dan jelaskan batas skenario jaringan. |
| 05 AI’s Hidden Water Footprint | Telusuri air pendinginan dan air terkait listrik secara terpisah. |
| 06 Green Prompting | Perbaiki alur tugas sekolah dengan mempertahankan mutu dan verifikasi. |
| 07 Responsible AI Decisions | Pilih alat dan pertahankan keputusan berdasarkan manfaat, keterbatasan dan dampak. |

Proyek akhir **The Sustainable School AI Challenge** memakai log sekolah fiktif. Pelajar mengusulkan perubahan, membandingkan hasil dengan kondisi awal dan menjelaskan hal yang belum bisa diukur. Tracker pribadi opsional.

Ikuti struktur unit dan proyek CS50, latihan bertahap Brilliant, siklus uji dan perbaikan Code.org, eksperimen TensorFlow Playground serta penjelasan visual Distill. Utamakan modul yang sudah ada. Pisahkan latihan dengan petunjuk dari pre-test dan post-test yang setara cakupan dan aturan skornya. Persetujuan arah belum mencakup migrasi progres, bobot nilai atau penerimaan tiap pelajaran.

## ADR 04 · Markdown untuk rencana, MDX untuk pelajaran

Dokumen ini menyimpan urutan editorial. Saat implementasi, manifest menjadi sumber ID, urutan, versi dan prasyarat rekomendasi untuk aplikasi. Naskah MDX menyimpan penjelasan dan referensi aktivitas. JSON menyimpan data terstruktur yang dapat diperiksa tanpa menjalankan naskah. Hindari duplikasi naskah di database. Penulis tepercaya meninjau perubahan melalui Git. Jangan evaluasi MDX dari pengguna.

### Silabus

Urutan berikut juga menentukan nomor tampilan. Nomor bisa berubah, ID stabil. Setiap course berakhir dengan satu tantangan terpisah.

| Tahap dan course | Pelajaran berurutan | Tantangan |
| --- | --- | --- |
| Discover · 01 Understanding AI (7) | Apa itu AI → Belajar dari contoh → AI generatif → Token → Prediksi token berikutnya → Pelatihan dan inferensi → Kesalahan AI | Jelaskan proses dan batas jawaban |
| Discover · 02 AI Infrastructure (7) | Perjalanan prompt → Isi pusat data → CPU dan GPU → Listrik → Panas → Pendinginan → Produksi dan penggantian perangkat | Rancang fasilitas sederhana |
| Investigate · 03 Environmental Footprint (11) | Daya dan energi → Faktor konsumsi AI → Energi dan karbon → Lokasi → Waktu → Air langsung dan tidak langsung → Emisi produksi → Daur hidup → Ketidakpastian per prompt → Klaim viral → CarbsCulator | Audit dua skenario beserta batasnya |
| Apply · 04 Making Better Decisions (6) | Tujuan tugas → Pilih alat → Pilih model → Akurasi → Privasi → Mutu, waktu dan dampak | Rancang alur tugas sekolah |
| Apply · 05 Using AI Efficiently (8) | Hasil yang dituju → Konteks → Format keluaran → Revisi prompt → Riwayat → Regenerasi → Verifikasi → Alur kerja | Perbaiki hasil sambil menjaga mutu |
| Apply · 06 Building Sustainable Habits (6) | Inventaris kebiasaan → Membaca Tracker → Menilai pengulangan → Tujuan → Percobaan tujuh hari → Evaluasi | Buat rencana dengan data contoh atau pribadi |
| Apply · 07 AI for Sustainability (7) | Manfaat dan biaya → Energi terbarukan → Biodiversitas → Sampah → Iklim → Kegagalan solusi → Desain solusi | Bandingkan solusi dengan alternatif lebih sederhana |

Proyek akhir wajib untuk badge jalur penuh berupa simulasi kampanye sekolah. Nilai pilihan alat, mutu, verifikasi, estimasi dan alasan. Proyek mandiri serta misi nyata opsional. Essentials 20–30 menit memakai bagian terpilih dari 2.1, 2.4, 3.3, 3.6, 4.2, 5.4 dan 6.4. Selesaikan Essentials tanpa otomatis meluluskan pelajaran lengkap. Semua topik dapat langsung dibuka.

### Struktur target di src/content/education

```text
paths.json
courses/infrastructure.json
lessons/inside-data-center/
  lesson.json
  id.mdx
  en.mdx
  zh-CN.mdx
activities/dc-diagnose.v1.json
resources/google-dc-design.json
badges.json
```

Pertahankan [naskah lama](../../../src/content/lessons) melalui adapter katalog. Jangan mengganti ID atau progres 11 pelajaran tanpa pemetaan tujuan dan checkpoint yang ditinjau. Migrasikan per pelajaran. Bentuk contoh berikut merupakan kontrak usulan dan belum dikenali pembaca lama.

```json
{
  "id": "inside-data-center",
  "course": "infrastructure",
  "version": 1,
  "model": "explore",
  "skills": ["understand"],
  "sections": ["predict", "observe", "explore", "trace", "operate", "mission"],
  "required": ["dc-diagnose"],
  "badge": "dc-explorer",
  "minutes": 7
}
```

Contoh potongan id.mdx untuk dua bagian. Komponen mereferensikan ID yang sama dalam ketiga bahasa.

```mdx
<Section id="observe">
Perhatikan ke mana panas berpindah setelah meninggalkan rak server.

<Video resource="google-dc-design" />
</Section>

<Section id="mission">
Lengkapi fasilitas sekolah agar dapat melayani pengguna jarak jauh.
Periksa gangguan yang muncul dan pilih bukti yang mendukung diagnosis kamu.

<Activity id="dc-diagnose" />
</Section>
```

### Alur editorial

1. Tulis kemampuan dan kasus akhir baru dahulu. Pilih Discover untuk konsep, Explore untuk sistem, Experiment untuk hubungan variabel, Investigate untuk bukti atau Practice untuk keterampilan.
2. Susun masalah, prediksi tanpa nilai, interaksi utama, penjelasan, penerapan mandiri dan satu simpulan. Target fleksibel 250–500 kata dan 2–4 interaksi. Untuk rumus mulai dari intuisi, kontrol, angka dan satuan, lalu KaTeX dan kasus baru.
3. Sediakan glosarium, petunjuk bertahap, contoh sejenis dan pendalaman opsional. Sertakan few-shot, keluaran terstruktur dan rantai prompt sebagai perluasan 05. Nilai tugas terbuka melalui pilihan alasan yang dapat diperiksa. Refleksi bebas tetap privat tanpa skor otomatis.
4. Catat sumber asli, tahun, wilayah, satuan, batas sistem, asumsi, tanggal tinjau dan klasifikasi terukur, terbitan, estimasi, simulasi atau ilustrasi. Pisahkan versi data dari revisi bahasa. Tinjau ulang bila sumber berubah.
5. Untuk video simpan ID YouTube, kanal, URL, segmen detik, tujuan, bahasa, status takarir, izin sematan, tinjauan dan padanan lokal. Video belum lolos tinjauan tetap tersembunyi. Jangan menyalin transkrip.
6. Validasi saat build dengan daftar komponen tepercaya, ID unik, referensi utuh, urutan bagian dan pilihan setara di tiga bahasa, sumber dan alternatif aksesibel, unit konsisten, aturan dapat diluluskan serta badge tidak siklik. Tolak versi baru yang memakai ulang ID dengan makna berbeda. Tinjau ilmiah dan bahasa sebelum rilis.
