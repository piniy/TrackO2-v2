# Rencana pengembangan seluruh course

Rencana kerja untuk 7 course dan 59 pelajaran. Aturan kerja ada di [AGENTS.md](../../AGENTS.md), standar pelajaran di [LESSON_REWORK.md](LESSON_REWORK.md), video, paper, dan angka di [SOURCES.md](SOURCES.md).

Isi teori, visual, dan latihan di bawah adalah usulan yang siap dikerjakan. Pemilik sudah menyetujui standar dan contoh `prediksi`, belum menyetujui rincian Course 02–07 satu per satu. ID pelajaran tidak boleh berubah.

## Status

| Urutan | Course | Pelajaran | Status |
| --- | --- | --- | --- |
| 1 | `memahami-ai` | 8 | In Review. Delapan pelajaran sudah diuji di browser |
| 2 | `infrastruktur-ai` | 8 | In Review. Delapan pelajaran sudah diuji di browser |
| 3 | `jejak-lingkungan-ai` | 12 | 12/12 In Review. `energi` dan `tugas` diuji di tiga bahasa, `karbon`, `lokasi`, `waktu`, `air`, `produksi`, `siklus`, `prompt`, `klaim`, `kalkulator` dan `tantangan` di ID 375 px. |
| 4 | `memilih-alat` | 7 | 6/7 In Review. `tujuan`, `alat`, `model`, `akurasi`, `privasi` dan `prioritas` di ID 375 px. |
| 5 | `ai-efisien` | 9 | Format lama |
| 6 | `kebiasaan-berkelanjutan` | 7 | Format lama |
| 7 | `ai-untuk-keberlanjutan` | 8 | Format lama |

Kerjakan satu course sampai selesai, minta tinjauan pemilik, lalu lanjut. Setelah satu pelajaran selesai, tandai kotaknya di bagian course dan perbarui [PROGRESS.md](../../PROGRESS.md) jika posisi kerja berubah.

## Pekerjaan pertama

1. Course 03 selesai ditulis, menunggu tinjauan pemilik. Lanjutkan Course 04 dari `tantangan`.
2. Course 01 dan Course 02 masih menunggu tinjauan pemilik.

## Cara membuat satu pelajaran

1. Baca baris pelajaran di rencana ini, isi lama di `apps/web/src/content/courses/<course>/id.mdx`, dan `prediksi` di `memahami-ai/id.mdx` sebagai contoh bentuk.
2. Buka setiap sumber yang akan dikutip. Cocokkan angka, satuan, tahun, kondisi ukur, dan lisensi. Angka bertanda **periksa** belum boleh tayang.
3. Tulis tes yang gagal untuk logika visual dan jawaban latihan di `apps/web/tests/course.test.ts`.
4. Tulis logika murni di `activities/<nama>.ts`, lalu tampilannya di dalam `Scene`. Cari komponen yang sudah ada sebelum membuat yang baru.
5. Tambahkan teks di `activities/messages/{id,en,zh-CN}.json` dengan kunci yang sama. Ekspor komponen dari `activities/index.tsx` dengan pembungkus `<Texts of="kunci">`.
6. Tulis `<Chapter id="…">` dalam ID, EN, dan zh-CN. Pakai urutan bagian yang sama.
7. Di `src/content/courses/index.ts`, ubah judul menjadi pertanyaan dan pasang `article: true`.
8. Jika memakai gambar dari paper, simpan `.webp` di `public/images/papers/` dan catat di [asset-sources.md](../asset-sources.md).
9. Hapus kode aktivitas lama hanya jika tidak ada lagi MDX yang memakainya.
10. Periksa sesuai anggaran di AGENTS.md, lalu perbarui status.

### Kerangka MDX

```mdx
<Chapter id="daya">

Satu paragraf pembuka yang mengajukan pertanyaan utama.

## 1. Daya dan energi

Teori singkat dengan satu contoh angka.

<Formula label="Energi sama dengan daya kali waktu">
  <mi>E</mi><mo>=</mo><mi>P</mi><mo>×</mo><mi>t</mi>
</Formula>

<PowerDay />

## 2. Data dari penelitian

<Figure src="/images/papers/contoh.webp" width={1200} height={700} alt="Isi grafik" />

Cara membaca, batas, sumber, dan lisensi.

<Video id="SMPhh8gT_1E" title="Judul asli" start={0} />

## 3. Hitung sendiri

<Solve prompt="…" unit="kWh" answer={32} traps={[{ value: 10, hint: "Server juga memakai listrik saat menganggur." }]} success="…" retry="…" />

</Chapter>
```

### Selesai berarti

- Teori menjawab pertanyaan utama. Semua istilah dan rumus di latihan sudah diajarkan.
- Ada visual yang inputnya bisa diubah, dan perubahan itu memperlihatkan sebab akibat.
- Angka nyata punya sumber di dekatnya. Angka buatan ditulis sebagai ilustrasi.
- Latihan akhir meminta hasil. Setiap jebakan di tabel punya petunjuk sendiri.
- Pelajaran selesai tanpa memutar video.
- ID, EN, dan zh-CN setara. Visual bisa dipakai dengan keyboard dan pada lebar 390 px.
- Status tetap In Review sampai pemilik mencoba.

### Batas komponen `Solve`

- Jawaban positif saja, toleransi bawaan 3%. Gunakan `relativeTolerance={0}` untuk jawaban yang harus tepat seperti jumlah halaman utuh. Jangan membuat jebakan yang selisihnya di bawah 3% dari jawaban.
- `1.456` dibaca sebagai 1,456. Pilih satuan yang membuat jawaban di bawah 1.000.
- Pelajaran dengan lebih dari satu aktivitas memerlukan nama bagian di `useMoves`. Aktivitas tengah memakai mode `practice` agar tidak menandai pelajaran selesai.

---

## Course 01 · Mesin di balik AI (`memahami-ai`)

Bagian 1 jalur belajar. Rincian materi yang sudah ditulis ada di [LESSON_REWORK.md](LESSON_REWORK.md#rencana-course-01).

- [x] `kenali` · Uji browser lulus. Menunggu tinjauan pemilik.
- [x] `contoh` · Uji browser lulus. Menunggu tinjauan pemilik.
- [x] `generatif` · Uji browser dan lint lulus. Menunggu tinjauan pemilik.
- [x] `token` · Uji browser lulus. Menunggu tinjauan pemilik.
- [x] `inferensi` · Uji browser ID 390 px lulus. Menunggu tinjauan pemilik.
- [x] `kesalahan` · Uji browser ID 390 px lulus. Menunggu tinjauan pemilik.
- [x] `tantangan` · Uji browser ID 390 px lulus. Menunggu tinjauan pemilik.
- [x] `prediksi`: format disetujui pemilik

---

## Course 02 · Infrastruktur AI (`infrastruktur-ai`)

**Benang merah:** ikuti satu prompt dari ponsel ke cip, lalu ikuti listriknya menjadi panas dan air. Setiap pelajaran menambah satu lapisan ke sistem yang sama.

### [x] `perjalanan` · Ke mana prompt pergi setelah dikirim?

- **Teori:** perangkat, jaringan, pembagi beban, antrean dan batching, pemrosesan prompt (*prefill*), penulisan token (*decode*), pengiriman bertahap. Bedakan waktu tunggu token pertama dan kecepatan menulis.
- **Visual:** satu prompt bergerak melewati enam stasiun dengan garis waktu. Pelajar mengubah jumlah pengguna dan ukuran batch, lalu melihat antrean dan pemakaian cip.
- **Bahan:** gambar pembagian energi Google 2025. Bacaan IEA lama sudah dipindahkan ke `pusat-data`.
- **Latihan:** jaringan 40 ms, antrean 100 ms, token pertama 300 ms, lalu 200 token pada 50 token/detik. Berapa detik sampai selesai? **4,44 detik.** Jebakan: 0,44 (lupa waktu menulis), 4 (hanya waktu menulis). Angka ilustrasi.
- **Kode lama:** `Check` dihapus. `pipeline.tsx` dipakai Course 01, jangan diubah untuk pelajaran ini.

### [x] `pusat-data` · Apa saja yang memakai listrik di pusat data?

- **Teori:** server, penyimpanan, jaringan, catu daya, pendingin. PUE = listrik fasilitas ÷ listrik peralatan TI. Data pusat data mencakup semua layanan digital, bukan AI saja.
- **Visual:** aliran listrik yang melebar atau menyempit saat PUE diubah dari 1,0 ke 2,0. Pertahankan `Example name="dataCenter"` dan `incident` sebagai latihan tengah.
- **Bahan:** video Google Cloud Tech `9IZ4qPAL-vA`, PUE armada Google 1,09 (2025), data IEA untuk skala global.
- **Latihan:** peralatan TI memakai 600 kWh. Berapa kWh lebih banyak pada PUE 1,5 dibanding 1,09? **246 kWh.** Jebakan: 900, 654, 0,41.
- **Kode lama:** `Experiment name="load"` diganti visual PUE.

### [x] `prosesor` · Mengapa AI memakai GPU?

- **Teori:** perkalian matriks terdiri dari banyak operasi yang bisa dikerjakan bersamaan. Inti CPU, inti GPU, bandwidth memori, dan hukum Amdahl.
- **Visual:** kisi matriks 8 × 8 yang dihitung satu per satu atau bersamaan, dengan penggeser jumlah unit. Kurva percepatan berhenti naik saat bagian berurutan mendominasi.
- **Bahan:** video Branch Education `h9Z4oGN89MU` mulai 2.15. Cadangan IBM `LfdK-v0SbGI`.
- **Latihan:** 90% pekerjaan bisa diparalelkan ke 8 unit. Berapa kali lebih cepat? 1 ÷ (0,1 + 0,9 ÷ 8) = **4,71 kali.** Jebakan: 8, 7,2, 10 (batas saat unit tak terhingga).
- **Kode lama:** `Experiment name="parallel"` diganti kisi matriks.

### [x] `daya` · Berapa listrik yang dipakai server dalam sehari?

- **Teori:** watt adalah laju, watt-jam adalah jumlah. Beban, daya saat menganggur, faktor utilisasi, 1 kWh = 3,6 MJ.
- **Visual:** kurva daya 24 jam yang bisa ditarik. Luas di bawah kurva berubah menjadi kWh.
- **Bahan:** video The Engineering Mindset `SMPhh8gT_1E`. Tabel 2 BLOOM: menganggur 32%, dinamis 54,5%, infrastruktur 13,5% dari 200 kWh. Gambar ulang karena lisensi NC-SA.
- **Latihan:** server memakai 5 kW selama 2 jam dan 1 kW selama 22 jam sisanya. Berapa kWh? **32 kWh.** Jebakan: 10 (lupa daya menganggur), 120 (dianggap penuh seharian).
- **Kode lama:** `Experiment name="energy"` masih dipakai `jejak-lingkungan-ai/energi` sampai pelajaran itu ditulis ulang.

### [x] `panas` · Ke mana listrik pergi setelah dipakai menghitung?

- **Teori:** hampir semua listrik cip menjadi panas. Kekekalan energi, Q = m × c × ΔT, laju alir air dan udara, mengapa air membawa panas lebih banyak daripada udara.
- **Visual:** rak server dengan aliran air. Ubah daya dan laju alir, lihat suhu keluar. Tampilkan batas aman sebagai ilustrasi.
- **Bahan:** video The Engineering Mindset `vZkA0z9JRgw`. Nilai c air 4,2 kJ/kg·K.
- **Latihan:** berapa liter air per menit untuk membawa panas 42 kW jika suhu air naik 10 °C? 42 ÷ (4,2 × 10) = 1 kg/detik = **60 L/menit.** Jebakan: 1 (masih per detik), 600 (lupa membagi ΔT).
- **Kode lama:** `Experiment name="heat"` diganti visual rak.

### [x] `pendingin` · Mengapa pendinginan bisa menghabiskan air?

- **Teori:** pendingin udara, air tertutup, dan penguapan. Pengambilan air berbeda dari konsumsi air. WUE = liter dikonsumsi ÷ kWh server. Pertukaran antara hemat air dan hemat listrik.
- **Visual:** menara pendingin dengan tiga aliran: masuk, menguap, kembali. Pelajar mengubah cuaca dan jenis pendingin.
- **Bahan:** video Google Cloud Tech `9IZ4qPAL-vA` mulai 1.56. Tabel 1 Li dkk. digambar ulang.
- **Latihan:** menara mengambil 5.000 L dan mengembalikan 1.200 L untuk 2.000 kWh server. Berapa WUE? **1,9 L/kWh.** Jebakan: 2,5 (memakai pengambilan), 0,6 (memakai air yang kembali).
- **Kode lama:** gabungkan dua `Reading` ke teori. Dataset pusat data Afrika menjadi bacaan lanjutan.

### [x] `perangkat` · Kapan server lama sebaiknya diganti?

- **Teori:** emisi produksi dan emisi pemakaian, titik impas, pengaruh intensitas listrik, perbaikan dan limbah elektronik.
- **Visual:** dua garis emisi kumulatif. Ubah negara, penghematan listrik, dan emisi produksi untuk menggeser titik impas. Pakai ulang gagasan `Breakeven`.
- **Bahan:** studi daur hidup TPU 2502.01671 (CC BY 4.0). Video opsional tidak dipasang.
- **Latihan:** server baru menambah 1.500 kg CO₂e dan menghemat 3.000 kWh per tahun. Contoh terpandu: Indonesia 705,3 g/kWh, impas 0,71 tahun. Pelajar menghitung Swedia 35,6 g/kWh: 1.500 ÷ 106,8 = **14 tahun.** Jebakan: 0,5 (kg dibagi kWh), 0,71 (memakai Indonesia).
- **Kode lama:** `Experiment name="lifetime"` juga dipakai `jejak-lingkungan-ai/produksi`.

### [x] `tantangan` · Rancang lab suara sekolah

- **Tugas:** diagnosis gangguan jaringan, pilih jalur paralel untuk 24 klip, lalu hitung listrik dan air satu sesi. Aktivitas tengah memakai `incident` dengan bukti baru.
- **Latihan akhir:** tiga server, masing-masing rata-rata 600 W selama 20 menit, PUE 1,4. Berapa Wh listrik fasilitas? **840 Wh.** Jebakan: 200 (satu server), 280 (satu server dengan PUE), 600 (lupa PUE).

---

## Course 03 · Jejak Lingkungan AI (`jejak-lingkungan-ai`)

**Benang merah:** dari listrik ke emisi, air, dan perangkat, lalu menilai klaim orang lain. Buka course dengan video Sasha Luccioni `eXdVDhOGqoE` yang bertakarir Indonesia.

**Lima pelajaran bertanda React** ada di `src/features/lesson/lessons/`, bukan MDX. Pertahankan pertanyaan prediksi dan grafiknya, lalu tambahkan bagian teori dan latihan hitung di halaman yang sama. Urutan dan `afterCore` di `core-path.ts` tetap.

### [x] `energi` · Sampai mana listrik satu prompt dihitung?

- **Teori:** batas ukur cip, server, dan fasilitas. Energi per prompt, per token, dan per 1.000 inferensi. Median berbeda dari rata-rata.
- **Visual:** tombol batas ukur yang menambah lapisan ke satu batang energi memakai nilai Wh dalam teks Google (hlm. 7): cip AI 58%, CPU dan memori 25% (24% di Gambar 3), cadangan menganggur 10%, overhead 8%. Totalnya 101% karena pembulatan, tulis di dekat grafik.
- **Bahan:** `google-2025-fig3`. Median prompt teks Gemini 0,24 Wh.
- **Latihan:** alat ukur pada cip menunjukkan 0,29 Wh. Jika cip mencakup 58%, berapa energi seluruhnya? **0,5 Wh.** Jebakan: 0,168 (dikali 58%), 0,41.
- **Kode lama:** setelah ini `Experiment name="energy"` boleh dihapus jika tidak dipakai.

### [x] `tugas` · Teks atau gambar? (React)

- **Teori tambahan:** mengapa difusi menjalankan model berulang kali, arti simpangan baku yang lebih besar dari rata-rata, dan skala logaritmik.
- **Visual:** grafik energi dan simpangan baku dari Tabel 2, lalu sebaran emisi antarmodel dari Gambar 2 Luccioni dkk. (2024).
- **Latihan:** 40 gambar dan 500 teks menurut Tabel 2. 40 × 2,907 + 500 × 0,047 = **139,8 Wh.** Jebakan: 23,5 (hanya teks), 116,3 (hanya gambar).

### [x] `karbon` · Mengapa 1 kWh tidak selalu menghasilkan emisi yang sama?

- **Teori:** CO₂e, intensitas karbon, bauran pembangkit, rata-rata tertimbang, emisi langsung dan daur hidup.
- **Visual:** susun bauran listrik dengan empat penggeser yang selalu berjumlah 100%. Intensitas dan emisi satu tugas berubah bersama.
- **Bahan:** faktor median IPCC 2014 Annex III: batu bara 820, gas 490, air 24, surya skala besar 48 g CO₂e/kWh (cocok dengan kutipan Tabel A.III.2 di Wikipedia, PDF asli belum dibuka). Intensitas negara dari Ember sudah ada di `country-cif.json`.
- **Latihan:** 60% batu bara, 25% gas, 15% air. Berapa intensitasnya? **618 g/kWh.** Jebakan: 445 (rata-rata biasa), 820 (hanya batu bara).
- **Kode lama:** `Experiment name="intensity"` diganti bauran listrik.

### [x] `lokasi` · Listrik sama, emisi sama? (React)

- **Teori tambahan:** faktor lokasi dan faktor pasar, sertifikat energi, mengapa dua dataset memberi angka berbeda. Google Cloud 2024: Jakarta 560,55, Singapura 366,85. Ember 2025: Indonesia 705,3, Singapura 497.
- **Latihan:** berapa kWh di Singapura yang emisinya sama dengan 1 kWh di Jakarta? Pakai data Google. **1,53 kWh.** Jebakan: 0,65 (terbalik), 194 (selisih intensitas).

### [x] `waktu` · Bisakah AI bekerja saat listrik lebih bersih?

- **Teori:** kurva harian, kurva bebek, tugas yang bisa ditunda, emisi rata-rata dan marginal, keterbatasan sistem listrik yang didominasi batu bara.
- **Visual:** kurva intensitas 24 jam. Seret blok kerja berdurasi 1–4 jam dengan tenggat, lihat emisinya.
- **Bahan:** video Vox `YYLzss58CLs`. *Let's Wait Awhile* 2110.13234: penghematan sekitar 5% dengan batas longgar, 3,0% di Prancis dan 4,3% di Britania Raya untuk jendela ±2 jam. *Carbon-Aware Computing* 2106.11750 (CC BY 4.0).
- **Latihan:** pekerjaan 2 kWh dipindah dari jam berintensitas 550 ke 200 g/kWh. Turun berapa persen? **63,6%.** Jebakan: 36,4 (sisa emisi), 700 (gram). Jelaskan bahwa angka ilustrasi ini jauh lebih besar dari temuan paper.
- **Kode lama:** `Experiment name="schedule"` diganti kurva dengan tenggat.

### [x] `air` · Air yang mana? (React)

- **Teori tambahan:** air langsung di fasilitas, air tidak langsung di pembangkit, kelangkaan air setempat, dan mengapa angka populer berbeda.
- **Bahan:** Tabel 1 Li dkk. sudah ada di `cases.ts`. Video BBC `b0C56yqIkbk` atau Hank Green `H_c6MWk7PQc`, pilih satu setelah ditonton. WRI Aqueduct 4.0 dipindahkan dari Course 07.
- **Latihan:** permintaan di Swedia memakai 0,36 mL di fasilitas dan 27,93 mL di pembangkit. Berapa permintaan untuk 500 mL? **17,7.** Jebakan: 1.389 (hanya air fasilitas). Tulis bahwa modelnya GPT-3.

### [x] `produksi` · Berapa emisi sebelum server menyala?

- **Teori:** bahan, pabrik cip, transportasi, bangunan. Membagi emisi produksi menurut umur dan porsi pemakaian.
- **Visual:** satu server dibuka menjadi komponennya, lalu emisinya dibagi ke tahun dan pengguna.
- **Bahan:** 2502.01671: sekitar 10% emisi umur pakai berasal dari produksi jika pembelian listrik bebas karbon tidak dihitung. *Chasing Carbon* 2011.02839 menyimpulkan porsi produksi dominan. Bahas perbedaan batas perhitungannya.
- **Latihan:** produksi 1.200 kg CO₂e, umur 4 tahun, proyekmu memakai 2% selama setahun. Berapa bagianmu? **6 kg.** Jebakan: 24 (lupa umur), 300 (lupa porsi).

### [x] `siklus` · Apa yang hilang jika hanya menghitung listrik?

- **Teori:** empat tahap analisis daur hidup, batas sistem, unit fungsional, alokasi.
- **Visual:** tahap daur hidup BLOOM yang bisa dinyalakan dan dimatikan. Total berubah sesuai batas.
- **Bahan:** Tabel 3 BLOOM: produksi 11,2 t (22,2%), dinamis 24,69 t (48,9%), menganggur 14,6 t (28,9%), total 50,5 t. Gambar ulang, lisensi NC-SA. Video Indonesia `2mSsyfeEDRU` atau `2s8wqa_lvoQ`.
- **Latihan:** laporan hanya mencatat listrik dinamis BLOOM. Berapa persen emisi yang hilang? **51,1%.** Jebakan: 48,9 (yang tercatat), 28,9 (hanya menganggur), 22,2 (hanya produksi).

### [x] `prompt` · Model kecil, energi kecil? (React)

- **Teori tambahan:** parameter, jumlah token keluaran, perangkat keras, dan ukuran batch. Panjang jawaban lebih berpengaruh daripada panjang prompt pada pengujian yang dikutip.
- **Bahan:** *From Words to Watts* 2310.03003 dan ML.ENERGY 2505.06371.
- **Latihan:** model memakai 3,5 J per token dan menulis 400 token. Berapa Wh? **0,389 Wh.** Jebakan: 1,4 (kilojoule), 1.400 (joule).

### [x] `klaim` · Satu prompt, tiga angka (React)

- **Teori tambahan:** lima pertanyaan untuk klaim angka: apa yang diukur, batasnya, kapan, model apa, dan median atau rata-rata.
- **Latihan:** poster menulis “satu prompt setara mengisi penuh ponsel”. Pengisian ponsel 19 Wh (EPA), median Gemini 0,24 Wh. Berapa kali klaimnya terlalu besar? **79 kali.** Jebakan: 4,56 (dikali), 18,8 (selisih). Tulis bahwa kesimpulan ini hanya berlaku untuk prompt median Gemini.

### [x] `kalkulator` · Pilihan mana yang paling mengubah hasil?

- **Teori:** analisis sensitivitas, ketidakpastian, faktor yang dikalikan, dan batas CarbsCulator.
- **Visual:** ubah satu input pada satu waktu dan urutkan pengaruhnya. Pakai fungsi `alternatives` di `src/lib/science/compare.ts`.
- **Latihan:** bandingkan dua skenario CarbsCulator dan hitung rasio emisinya. Ambil jawaban dari `calculate()` di kode agar tetap sama dengan halaman kalkulator. Jangan mengetik angka hasil.
- **Kode lama:** tautan `/id/kalkulator?…` di MDX selalu membuka tab baru. Sesuaikan bahasanya di tiap berkas.

### [x] `tantangan` · Audit dua laporan

- **Tugas:** Lab A melaporkan listrik server 2 kWh dengan PUE 1,5 pada 400 g/kWh. Lab B melaporkan listrik fasilitas 3 kWh pada 200 g/kWh. Samakan batasnya sebelum membandingkan.
- **Latihan akhir:** berapa gram emisi A lebih tinggi dari B? 1.200 − 600 = **600 g.** Jebakan: 200 (lupa PUE), 1.200 (hanya A).
- **Lanjutan:** daftar data yang masih kurang, yaitu air pembangkit dan produksi perangkat.

---

## Course 04 · Memilih alat (`memilih-alat`)

**Benang merah:** satu pameran sekolah. Tentukan tujuan, pilih alat, pilih model, lalu periksa hasil. Kuis `Decision` berurutan diganti kecuali disebut tetap dipakai.

### [x] `tujuan` · Masalah apa yang sebenarnya ingin diselesaikan?

- **Teori:** dari permintaan kabur ke keputusan, metrik, data, dan syarat berhasil.
- **Visual:** diagram batang volume sampah lima hari dengan garis kapasitas yang bisa digeser. Jumlah hari meluap ikut berubah.
- **Latihan:** volume 14, 22, 19, 27, dan 24 kg. Berapa kapasitas terkecil agar paling banyak satu hari meluap? **24 kg.** Jebakan: 27 (tidak pernah meluap), 21,2 (rata-rata).

### [x] `alat` · Kapan kalkulator lebih tepat daripada AI?

- **Teori:** alat deterministik dan probabilistik, pencarian, basis data, model yang memanggil alat, serta galat yang menumpuk.
- **Visual:** rantai langkah dengan penggeser ketepatan per langkah dan jumlah langkah.
- **Latihan:** setiap langkah benar 98% dan 30 langkah saling bebas. Berapa peluang semuanya benar? **54,5%.** Jebakan: 98, 40 (100 dikurangi 30 × 2).

### [x] `model` · Haruskah selalu memakai model terbesar?

- **Teori:** ukuran model, kuantisasi, distilasi, *mixture of experts*, dan kaskade dari model kecil ke besar.
- **Visual:** kaskade dengan penggeser porsi tugas yang diteruskan ke model besar. Tampilkan mutu dan energi bersamaan.
- **Bahan:** video IBM `sYDlVVyJYn4` atau distilasi `jrJKRYAdh7I` (takarir Indonesia otomatis). FrugalGPT 2305.05176: biaya turun sampai 98% pada pengujiannya. Itu biaya API, bukan energi.
- **Latihan:** model kecil memakai 2 Wh untuk setiap tugas, dan 20% tugas diteruskan ke model besar seharga 10 Wh. Berapa persen hemat dibanding semua memakai model besar? **60%.** Jebakan: 80 (lupa model kecil tetap jalan), 40 (sisa energi).

### [x] `akurasi` · Bagaimana AI menjawab tentang kejadian terbaru?

- **Teori:** batas waktu data latih, *retrieval-augmented generation*, pecahan dokumen, kutipan, dan kegagalan saat sumber lama ikut terambil.
- **Visual:** mesin pengambil dokumen. Pelajar mengubah pertanyaan dan jumlah dokumen, lalu melihat pengumuman Senin dan Rabu masuk ke konteks.
- **Bahan:** video IBM `T-D1OfcDW1M`. RAG 2005.11401 dan FreshLLMs 2310.03214.
- **Latihan:** perbaiki draf jadwal yang mencampur dua revisi, lalu pasangkan setiap fakta dengan sumbernya. Jawaban: Sabtu pukul 09.00, pengumuman Rabu. Buat komponen `Repair` yang bisa dipakai ulang.

### [x] `privasi` · Data apa yang aman dikirim ke AI?

- **Teori:** jalur data ke penyedia, penyimpanan dan pelatihan, minimisasi data, penyamaran, identifikasi ulang. UU 27/2022 tentang Pelindungan Data Pribadi (**periksa** pasal yang dikutip).
- **Visual:** berkas panitia yang bisa disamarkan per kata. Tampilkan apa yang masih bisa ditebak dari gabungan data.
- **Bahan:** 2012.07805 mengekstrak ratusan potongan data latih dari GPT-2, termasuk nama, telepon, dan email.
- **Latihan:** samarkan berkas sampai poster tetap bisa dibuat dan tidak ada data pribadi atau kode akses yang tersisa. Berikan petunjuk berbeda untuk data yang berlebih dan data yang masih diperlukan.

### [x] `prioritas` · Bagaimana memilih antara mutu, waktu, dan energi?

- **Teori:** syarat wajib dahulu, lalu optimasi. Garis Pareto. Energi per hasil yang diterima = energi per percobaan ÷ peluang diterima.
- **Visual:** diagram sebar pilihan. Geser tenggat dan mutu minimum untuk menyisakan pilihan yang lolos.
- **Latihan:** A memakai 2 Wh dan diterima 40%. B memakai 4 Wh dan diterima 90%. Berapa Wh per hasil yang diterima untuk pilihan yang lebih hemat? **4,44 Wh** (B, sedangkan A 5 Wh). Jebakan: 5 (memilih A), 2 (energi per percobaan), 3,6 (dikali peluang).

### [ ] `tantangan` · Siapkan pameran sekolah

- **Tugas:** 60 karya perlu label. Pilih alat untuk menghitung, mencari lokasi terbaru, dan menulis label tanpa data pribadi.
- **Latihan akhir:** model kecil memakai 0,05 Wh per label. Sebanyak 15% diulang dengan model besar 0,5 Wh. Berapa Wh seluruhnya? **7,5 Wh.** Jebakan: 3 (hanya model kecil), 30 (semua model besar), 4,5 (hanya pengulangan).

---

## Course 05 · AI efisien (`ai-efisien`)

**Benang merah:** prompt adalah rancangan yang bisa diuji. Hubungkan setiap teknik dengan mekanisme token dari Course 01.

### [ ] `hasil` · Seperti apa jawaban yang disebut selesai?

- **Teori:** penerima, tindakan, dan syarat selesai. Panjang jawaban memengaruhi energi karena token ditulis satu per satu.
- **Visual:** ubah batas panjang dan syarat, lihat token, energi, dan syarat yang terpenuhi.
- **Bahan:** 1,72 J per token keluaran pada satu GPU A100 (2512.01644, bagian 4.3.1). Angka ini hanya energi GPU. Nilai di latihan mengabaikan potongan tetap 6,48 J dari rumus Course 01.
- **Latihan:** 30 siswa memotong jawaban dari 600 ke 200 token pada 1,72 J per token. Berapa Wh hematnya? **5,73 Wh.** Jebakan: 0,19 (satu siswa), 8,6 (memakai 600 token).

### [ ] `konteks` · Apakah konteks yang lebih banyak selalu membantu?

- **Teori:** jendela konteks, relevansi, posisi informasi, dan data sensitif.
- **Visual:** pindahkan dokumen penting ke awal, tengah, atau akhir. Kurva ketepatan digambar ulang dari paper.
- **Bahan:** *Lost in the Middle* 2307.03172: kinerja GPT-3.5-Turbo dapat turun lebih dari 20% saat informasi berada di tengah. Tulis bahwa modelnya lama.
- **Latihan:** jendela 8.000 token, instruksi 500, cadangan jawaban 1.500, tiap dokumen 750. Berapa dokumen yang muat? **8.** Jebakan: 10 (lupa cadangan jawaban), 10,7 (lupa keduanya).

### [ ] `format` · Mengapa format jawaban perlu ditentukan?

- **Teori:** format yang bisa diperiksa, contoh keluaran, skema, serta kepekaan model terhadap bentuk prompt.
- **Visual:** satu isi dalam paragraf, butir, dan tabel data. Pemeriksa otomatis menandai syarat yang gagal.
- **Bahan:** 2310.11324 (CC BY 4.0): perbedaan sampai 76 poin akurasi pada LLaMA-2-13B akibat format prompt.
- **Latihan:** format lama lolos 41 dari 50, format baru 47 dari 50. Berapa persen kegagalan berkurang? **66,7%.** Jebakan: 12 (poin persen), 94 (tingkat lolos).

### [ ] `rakit` · Bagaimana menyusun prompt yang bisa diuji?

- **Teori:** tujuan, bahan, batas, format, contoh, lalu uji. Satu perubahan per percobaan.
- **Bahan:** video Anthropic `ysPbXH0LpIE`, panduan Google Workspace yang sudah ditautkan.
- **Latihan:** pertahankan `Playground scenario="cleanup"` sebagai latihan akhir. Tambahkan bagian teori dan tampilan alasan setiap syarat.

### [ ] `riwayat` · Mengapa percakapan panjang makin berat?

- **Teori:** riwayat ikut diproses pada setiap giliran, penyimpanan awalan (*prompt caching*), ringkasan, dan kapan membuka percakapan baru.
- **Visual:** tumpukan token per giliran. Bandingkan satu percakapan panjang dan dua percakapan pendek.
- **Latihan:** setiap pertanyaan 100 token dan jawaban 200 token. Tanpa penyimpanan awalan, berapa ribu token masukan yang diproses selama 10 giliran? 300 × 45 + 100 × 10 = **14,5 ribu.** Jebakan: 1 (hanya pertanyaan), 3 (tanpa pengulangan riwayat).

### [ ] `revisi` · Sunting sendiri atau buat ulang?

- **Teori:** biaya menghasilkan ulang, risiko bagian benar ikut berubah, dan revisi terarah.
- **Visual:** perbandingan dua versi. Suntingan kecil mengubah satu kata, pembuatan ulang mengubah banyak kata.
- **Latihan:** membuat ulang 900 token sebanyak tiga kali diganti dengan satu revisi 120 token. Pada 1,72 J per token, berapa Wh hematnya? **1,23 Wh.** Jebakan: 0,37 (hanya satu kali buat ulang), 4,4 (kilojoule).

### [ ] `verifikasi` · Bagaimana memeriksa jawaban AI?

- **Teori:** pecah jawaban menjadi klaim, baca menyamping, cari sumber primer, cocokkan periode dan satuan.
- **Visual:** tandai klaim dalam draf, lalu hubungkan ke sumber atau status belum didukung. Pertahankan `practice="bps"`.
- **Bahan:** Crash Course `GoQG6Tin-1E` atau `SHNprb2hgzU`. BPS 270,20 juta, September 2020.
- **Latihan:** setiap klaim punya peluang salah 5% dan saling bebas. Berapa peluang ada minimal satu kesalahan dalam 20 klaim? **64,2%.** Jebakan: 5, 100 (dijumlahkan), 35,8 (semua benar).

### [ ] `alur` · Alur kerja mana yang benar-benar hemat?

- **Teori:** hitung seluruh proses, termasuk percobaan gagal, pemeriksaan, dan waktu orang. Titik impas.
- **Visual:** pakai ulang `Experiment name="retries"` dengan tingkat pengulangan yang bisa diubah untuk kedua alur.
- **Latihan:** 40 dokumen. A memakai 5 Wh dan 30% diulang sekali. B memakai 6 Wh dan 5% diulang sekali. Berapa Wh hematnya alur yang lebih hemat? 260 − 252 = **8 Wh.** Jebakan: 40 (lupa pengulangan), 252 (total B).

### [ ] `tantangan` · Siapkan pengumuman perpustakaan

- **Latihan akhir:** pertahankan `Playground scenario="library"`. Tambahkan pemeriksaan klaim dan satu putaran revisi terarah sebelum selesai.

---

## Course 06 · Kebiasaan berkelanjutan (`kebiasaan-berkelanjutan`)

**Benang merah:** pelajar menjadi peneliti kebiasaannya sendiri. Ukur, cari sebab, ubah satu hal, lalu nilai buktinya. Jurnal pribadi opsional dan tetap di perangkat.

### [ ] `inventaris` · Kebiasaan mana yang paling berpengaruh?

- **Teori:** garis dasar, percobaan per hasil, jumlah berbeda dari dampak, rata-rata dan median.
- **Visual:** ubah jumlah teks dan gambar. Bandingkan porsi jumlah percobaan dengan porsi energi.
- **Latihan:** 8 percobaan gambar × 2,907 Wh dan 12 ringkasan × 0,049 Wh. Berapa persen energi berasal dari gambar? **97,5%.** Jebakan: 40 (porsi percobaan), 2,5 (porsi ringkasan).

### [ ] `tracker` · Apakah catatan yang turun berarti pemakaian turun?

- **Teori:** data hilang, cakupan pencatatan, pengukuran dan estimasi, bias.
- **Visual:** aktivitas sebenarnya dan aktivitas tercatat. Geser cakupan untuk melihat kesimpulan berubah.
- **Latihan:** Selasa tercatat 8 aktivitas dengan cakupan 60%. Berapa perkiraan jumlah sebenarnya? **13,3.** Jebakan: 8, 4,8 (dikali cakupan). Tulis asumsi bahwa data hilang secara acak.

### [ ] `pengulangan` · Mengapa kita mengulang permintaan?

- **Teori:** eksplorasi yang direncanakan, informasi yang terlupa, kesalahan model. Diagram Pareto dan pencarian sebab.
- **Visual:** kelompokkan kartu percobaan menurut sebab, diagram Pareto terbentuk dari kelompok itu.
- **Latihan:** dari 40 pengulangan, 18 terjadi karena kriteria tidak ditulis. Jika separuhnya bisa dicegah, berapa persen seluruh pengulangan yang hilang? **22,5%.** Jebakan: 45 (seluruh kelompok), 50 (separuh dari total), 9 (jumlah, belum persen).

### [ ] `target` · Target seperti apa yang bisa bertahan?

- **Teori:** target terukur, batas mutu, rencana “jika–maka”, dan pembentukan kebiasaan.
- **Visual:** susun rencana jika–maka, lalu lihat kurva otomatisasi dengan rentang hari yang berbeda.
- **Bahan:** Lally dkk. 2009: 18 sampai 254 hari, 96 peserta, model cocok pada 62 orang. Jangan menulis “21 hari”. Gollwitzer dan Sheeran 2006 (**periksa** ukuran efek).
- **Latihan:** 14 tugas per minggu turun dari 3 ke 2 percobaan. Berapa percobaan yang dihindari dalam 4 minggu? **56.** Jebakan: 14 (satu minggu), 112 (jumlah yang tersisa).

### [ ] `jurnal` · Bagaimana mencatat percobaan tujuh hari?

- **Teori:** garis dasar, satu perubahan, definisi yang tetap, hari kosong bukan nol.
- **Visual:** pertahankan `Example name="journal"`, tambahkan grafik hari demi hari dan garis perubahan.
- **Latihan:** rata-rata percobaan hari 4–7 pada data contoh. **1,5.** Jebakan: 6 (jumlah), 3 (periode awal). Ambil angka dari `journal-data.ts`.

### [ ] `evaluasi` · Apakah kebiasaan baru yang membuat hasil membaik?

- **Teori:** variabel pengganggu, paradoks Simpson, sampel kecil, regresi ke rata-rata.
- **Visual:** titik data yang bisa dikelompokkan menurut panjang bacaan. Selisih rata-rata berubah setelah dikelompokkan.
- **Bahan:** TED-Ed `sxYrzzy3cq8` dengan takarir Indonesia dan Mandarin.
- **Latihan:** sebelum: dua bacaan panjang masing-masing 4 percobaan dan satu pendek 1 percobaan. Sesudah: satu panjang 3 percobaan dan tiga pendek masing-masing 1. Untuk bacaan panjang saja, berapa persen penurunannya? **25%.** Jebakan: 50 (semua digabung), 75 (sisa percobaan). Data ini dibuat untuk pelajaran, bedakan dari data jurnal.

### [ ] `tantangan` · Rancang percobaanmu sendiri

- **Latihan akhir:** pertahankan `Decision plan`. Tambahkan pertanyaan tentang variabel pengganggu, aturan berhenti, dan cara menilai mutu. Rencana hanya disimpan di perangkat.

---

## Course 07 · AI untuk keberlanjutan (`ai-untuk-keberlanjutan`)

**Benang merah:** prediksi bagus belum tentu menghasilkan manfaat. Setiap kasus melewati rantai data, model, keputusan, hasil, dan biaya sistem.

### [ ] `manfaat` · Kapan prediksi AI benar-benar bermanfaat?

- **Teori:** rantai prediksi, keputusan, hasil. Pembanding dan keadaan tanpa AI. Ukuran pengaman.
- **Visual:** kantin dengan penggeser akurasi prediksi dan kemampuan dapur menyesuaikan porsi. Manfaat berhenti jika keputusan tidak berubah.
- **Bahan:** video Winnow `XvLsoix8Cxw` sebagai contoh produk, sebut bahwa sumbernya perusahaan. Data global UNEP Food Waste Index 2024 (**periksa**, halaman menolak akses otomatis).
- **Latihan:** cara lama membuang 12 kg dari 200 porsi, AI 9 kg dari 180 porsi. Turun berapa persen per porsi? **16,7%.** Jebakan: 25 (total kg), 10 (penurunan porsi).

### [ ] `surya` · Bagaimana AI membantu memakai listrik surya?

- **Teori:** prakiraan, galat prakiraan, kurva bebek, penggeseran beban, baterai.
- **Visual:** kurva produksi dan kebutuhan. Pindahkan sesi lab dan ubah awan. Kembangkan `Experiment name="solar"`.
- **Bahan:** Vox `YYLzss58CLs` jika belum dipakai di `waktu`, atau versi Departemen Energi AS `KwA44fr7apw` (**periksa** embed dan takarir).
- **Latihan:** lab membutuhkan 12 kWh. Jadwal pagi mendapat 5 kWh surya, jadwal siang 10 kWh. Dengan 705,3 g/kWh, berapa kg CO₂e lebih rendah? **3,53 kg.** Jebakan: 5 (masih kWh), 1,41 (emisi jadwal siang), 7,05 (memakai 10 kWh).

### [ ] `satwa` · Bagaimana memilih ambang untuk kamera satwa?

- **Teori:** presisi, recall, ambang, biaya dua jenis kesalahan, pergeseran lokasi kamera.
- **Visual:** pertahankan `Experiment name="birds"`, tambahkan foto yang berpindah kotak saat ambang berubah dan kurva presisi–recall.
- **Bahan:** video PBS `Ae8XzJpjujQ`, StatQuest `Kdsp6soqA7o`. Beery 1807.04975: galat 19,06% di lokasi dikenal dan 41,04% di lokasi baru. Norouzzadeh 1703.05830.
- **Latihan:** pada ambang 40, berapa presisi model? Empat burung dan dua foto kosong ditandai: **66,7%.** Jebakan: 80 (recall), 60 (foto yang ditandai).

### [ ] `sampah` · Apa arti “akurasi 80%”?

- **Teori:** matriks kebingungan, penyebut, pengambilan sampel, kelas yang tidak seimbang.
- **Visual:** isi empat kotak dari benda yang dipilah. Ubah proporsi benda daur ulang dan lihat akurasi menipu.
- **Bahan:** TACO 2003.06975: 1.500 gambar dan 4.784 anotasi. Periksa lisensi tiap gambar sebelum dipakai.
- **Latihan:** 32 dari 40 benda yang ditandai benar. Pemeriksaan wadah lain menemukan 18 benda daur ulang terlewat. Berapa recall? **64%.** Jebakan: 80 (presisi), 56,3 (18 ÷ 32).

### [ ] `iklim` · Kapan kenaikan suhu disebut tren iklim?

- **Teori:** cuaca dan iklim, normal 30 tahun, derau, tren, homogenisasi data, model cuaca AI.
- **Visual:** deret suhu dengan penggeser panjang pengamatan dan pemindahan sensor. Garis tren berubah tajam pada data pendek.
- **Bahan:** video Google DeepMind `_6jZlnRsXXQ`. GraphCast 2212.12794 (CC BY 4.0): lebih baik pada 90% dari 1.380 target verifikasi. Definisi normal iklim WMO (**periksa** halaman WMO).
- **Latihan:** rata-rata di tempat teduh 29,0 °C, setelah sensor dipindah 31,4 °C. Pengukuran berdampingan menunjukkan tempat terbuka 1,8 °C lebih panas. Berapa kenaikan setelah koreksi? **0,6 °C.** Jebakan: 2,4 (tanpa koreksi), 4,2 (koreksi ditambahkan).

### [ ] `dampak` · Mengapa penghematan bisa hilang?

- **Teori:** dampak bersih, energi sistem, efek pantulan, paradoks Jevons, manfaat tidak langsung.
- **Visual:** kembangkan `Experiment name="netEnergy"` dengan penggeser kenaikan pemakaian.
- **Bahan:** video `MTfwhbfMnNc`. 2501.16548 (NC-SA, gambar ulang).
- **Latihan:** lampu turun dari 100 ke 88 kWh, sistem AI memakai 4 kWh, lalu waktu menyala naik 10%. Berapa kWh total sekarang? 88 × 1,1 + 4 = **100,8 kWh.** Jebakan: 92 (lupa efek pantulan), 88 (hanya lampu).

### [ ] `rancangan` · Bagaimana membuktikan AI membantu?

- **Teori:** kelompok pembanding, pengacakan hari, ukuran utama, ukuran pengaman, aturan keputusan sebelum data dilihat.
- **Visual:** kalender uji kantin. Pelajar menempatkan hari AI dan hari pembanding, sistem menunjukkan bias seperti menu atau hari libur.
- **Latihan:** pertahankan `Decision plan` sebagai latihan akhir, tambah pertanyaan tentang urutan hari dan energi sistem.

### [ ] `tantangan` · Taman sekolah: timer atau AI?

- **Tugas:** timer memakai 100 L dan 1 kWh. AI memakai 80 L dan 3 kWh. Hitung dua dampak, lalu tulis keputusan beserta data yang masih kurang.
- **Latihan akhir:** jika pembangkit mengonsumsi 2,271 L per kWh (faktor Indonesia di Li dkk.), berapa liter air bersih yang masih dihemat AI? 20 − 2 × 2,271 = **15,5 L.** Jebakan: 20 (lupa air listrik), 24,5 (ditambahkan), 13,2 (memakai 3 kWh penuh).
- **Lanjutan:** tambahan listriknya setara sekitar 1,41 kg CO₂e pada 705,3 g/kWh. Tidak ada satu jawaban yang selalu benar.

---

## Komponen baru yang diusulkan

Buat saat pelajaran pertama membutuhkannya, lalu pakai ulang. Nama boleh disesuaikan dengan pola yang ada.

| Kebutuhan | Dipakai di |
| --- | --- |
| Garis waktu proses dengan beberapa tahap | `perjalanan`, `riwayat` |
| Aliran dengan lebar sebanding jumlah | `pusat-data`, `pendingin`, `siklus` |
| Kurva 24 jam yang bisa digeser | `daya`, `waktu`, `surya` |
| Titik impas, perluas `Breakeven` | `perangkat`, `alur`, `model` |
| `Repair`: perbaiki bagian draf dan pasangkan bukti | `akurasi`, `verifikasi`, `privasi` |
| Matriks kebingungan dengan ambang | `satwa`, `sampah` |
| Diagram sebar yang bisa dikelompokkan | `prioritas`, `evaluasi` |

Jangan memakai satu bentuk untuk semua pelajaran. Pemilik menolak tampilan yang seragam dan monoton.

## Setelah semua course

1. **Uji pelajar.** Minta beberapa pelajar mencoba satu course. Catat bagian yang membingungkan sebelum rilis.
2. **Tinjau zh-CN** bersama penutur asli.
3. **Akun tunggal** di Supabase Tracker (langkah 5). Baca [ACCOUNT.md](ACCOUNT.md) dan keputusan di PROGRESS.
4. **Sinkronisasi progres** (langkah 6), termasuk penggabungan progres tamu dan konflik.
5. **Rilis dan penghapusan Vite** (langkah 9). Perlu izin pemilik.

## Prompt untuk memulai sesi

```text
Baca AGENTS.md, PROGRESS.md, dan docs/education/COURSE_PLAN.md.
Kerjakan item pertama yang belum ditandai selesai. Kerjakan satu pelajaran saja,
ikuti "Cara membuat satu pelajaran", lalu laporkan apa yang berubah,
apa yang sudah diperiksa, dan apa yang belum. Jangan commit atau push tanpa diminta.
```
