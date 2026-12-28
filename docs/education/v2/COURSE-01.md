# 01 · The Invisible Machine

[Kurikulum](CURRICULUM.md) · Implementasi lokal dalam peninjauan

Versi aplikasi mempertahankan tujuh ID pelajaran dan satu tantangan. Penyuntingan judul menjadi latihan tersendiri pada generatif. Token tetap mendahului prediksi. Bab kesalahan membahas kesalahan membaca energi per tugas sebagai total. Simulasi klasifikasi membandingkan dua aturan yang sudah disiapkan. Tantangan menilai urutan pemulihan dan identifikasi inferensi. Penjelasan bebas tetap untuk uji bersama fasilitator.

**Mengapa tombol “Buat ulang” masih membutuhkan komputasi kalau model sudah selesai dilatih?**

Siswa menyelidiki satu permintaan dari redaksi sekolah. Semua keluaran disiapkan lokal. Model dalam cerita sudah dilatih, berjalan di server, tanpa cache atau pembelajaran saat digunakan. Nyatakan asumsi ini ketika membahas hasil. Angka pada layar menghitung kejadian simulasi.

## 1.1 · Dua jawaban untuk satu tugas

Revisi latihan memakai ikon Lucide sebagai ilustrasi ciri, tanpa pengenalan piksel. Saat skor latihan sama, simulasi memilih pohon. Label baru dapat mengubah aturan terpilih. Contoh uji dan latih sengaja memakai kombinasi ciri yang sama untuk demonstrasi, sehingga skor bukan validasi generalisasi. Segmentasi teks bebas memakai Intl.Segmenter secara lokal dan tidak masuk ke kalkulator. Latihan inferensi menambahkan pembaruan model untuk foto keempat. Pada tantangan, Urungkan memutar balik simulasi dan langkah yang ditolak tidak mengubah alur. Audit mencakup dua transkripsi serta satu unggahan gagal.

Tampilkan catatan “Kamera menandai 18 dari 60 foto. Jumlah burung belum diperiksa.” dan permintaan “Buat judul berita sekolah dari catatan ini.” Mulai dengan tombol **Kirim**.

1. Saat dikirim, sorot perangkat → jaringan → server → perangkat. Di server, tampilkan satu jejak inferensi. Jawaban pertama berbunyi “18 burung ditemukan di kebun sekolah”.
2. Beri tugas “Perbaiki judul agar sesuai catatan.” Sediakan **Edit sendiri** dan **Buat ulang**. Terima kedua jalur. Untuk suntingan lokal, siswa merakit judul dari potongan angka, satuan dan tindakan. Buat ulang menghasilkan “Kamera menandai 18 dari 60 foto kebun”.
3. Pertahankan hasil pertama. Minta siswa mencoba jalur satunya dari keadaan awal yang sama. Sejajarkan riwayat kedua cabang. Suntingan lokal tetap satu panggilan, pembuatan ulang menjadi dua. Tampilkan teks peristiwa bersama animasi.
4. Jika judul masih menghitung burung, sorot satu foto dan tanyakan “Bisakah burung yang sama muncul di foto berikutnya?” Jika siswa menyamakan jumlah panggilan dengan energi, tampilkan dua keluaran berbeda panjang dan tanyakan data apa yang belum tersedia.

**Bukti** — kedua judul akhir mempertahankan satuan foto, dan siswa menunjukkan peristiwa tambahan pada cabang yang memakai server lagi. Jumlah panggilan saja belum menentukan Wh.

## Urutan latihan

| Sesi | Tindakan dan visual | Ketika macet | Bukti penguasaan |
| --- | --- | --- | --- |
| 1.2 Bagaimana model belajar? | Labeli foto lalu uji dua aturan pada foto baru dari [kamera kebun](FIELD-TEST.md). Tampilkan prediksi berdampingan. | Jika aturan selalu sepakat, tawarkan foto dengan latar berbeda. | Pilih contoh yang memisahkan aturan dan jelaskan kegagalan pada data baru. Ini simulasi aturan sederhana. |
| 1.3 Bagaimana teks berlanjut? | Prediksi kata berikutnya, buka petunjuk suara dan bandingkan batang peluang sebelum dan sesudah. | Sorot kandidat yang berubah saat konteks bertambah. | Ubah konteks untuk menggeser kandidat teratas dan tunjukkan mengapa kandidat teratas belum membuktikan fakta. |
| 1.4 Apa yang dihitung sebagai token? | Susun batas potongan pada kalimat yang sama, lalu tukar kamus A dan B. | Sejajarkan kedua versi dan sorot potongan yang terbelah. | Rekonstruksi teks yang sama dengan dua jumlah token. Kamus ilustratif tidak mewakili tokenizer penyedia. |
| 1.5 Kapan model dilatih? | Jalankan tiga permintaan dengan satu model tersimpan. Pisahkan garis waktu pelatihan dari pemakaian. | Jika pelatihan diulang, perlihatkan bahwa versi model tetap tersedia. | Jalankan tiga inferensi tanpa melatih ulang dan tandai tahap yang menghasilkan jawaban. |
| 1.6 Permintaan mana yang lebih berat? | Bandingkan dua tugas pada jumlah inferensi yang sama. Gandakan frekuensi satu tugas dan amati total. | Jika kesimpulan terbalik, tampilkan penyebut tiap batang dan satuannya. | Bedakan rata-rata per tugas dari total dan sebutkan satu batas penerapan benchmark. |

## Tantangan akhir · Mengapa transkrip kedua tak muncul?

Ganti kasus dengan dua klip audio untuk majalah sekolah. Model transkripsi sudah tersedia di server. Klip pertama berhasil. Pada klip kedua jaringan terputus sebelum unggahan selesai.

Siswa menyusun komponen dengan pilih lalu pindahkan, menjalankan alur, mencari titik berhenti dan memperbaikinya. Sediakan kontrol keyboard yang setara. Uji ulang mempertahankan jejak pertama. Bila siswa memilih pelatihan ulang, tampilkan “Model masih tersedia. Sampai di mana klip kedua?” Jika siswa hanya memperbaiki jalur masuk, perlihatkan transkrip tertahan di server.

Nilai tiga hal secara terpisah. Kedua transkrip sampai ke perangkat. Siswa menandai dua inferensi yang berhasil tanpa menghitung unggahan gagal. Siswa menjelaskan mengapa model tetap memerlukan komputasi pada klip baru. Periksa penjelasan terbuka secara manual saat uji. Jangan memberi nilai dari jumlah klik. Bawa pertanyaan “Apa yang bekerja di dalam server?” ke course 02.

## Bahan dan batas implementasi

- Gunakan [naskah aktif](../../../src/content/lessons/memahami-ai.id.mdx) dan [pembaca MDX](../../../src/build/course-reader.js). Pertahankan akses langsung, bahasa ID/EN/zh-CN dan progres lama. Petakan ID lama sebelum mengubah urutan.
- Adaptasi [patterns, prediction dan tokens](../../../src/features/foundation-examples.js) untuk 1.2–1.4. Tambahkan langkah prediksi sebelum hasil dibuka. Gunakan kembali satu riwayat peristiwa untuk 1.1, 1.5 dan tantangan. Riwayat bercabang masih perlu dibuat.
- Untuk 1.5–1.6 gunakan [bacaan pelatihan dan inferensi](../../../src/build/lesson-reading.js), [peta sumber dan batas benchmark Luccioni](../REWORK_SOURCES.md) serta [eksperimen energi](../../../src/features/energy-experiment.js). Pertahankan satuan per 1.000 inferensi dari tabel sumber saat membandingkan tugas. Simpan pembahasan rumus dan CarbsCulator V2 untuk course 03.
- Sediakan daftar peristiwa yang dapat dibaca tanpa animasi. Pada ponsel tampilkan hasil kedua cabang berurutan dengan label yang sama. Tidak perlu akun, unggahan, API model atau dependensi baru untuk uji naskah.

## Uji pertama

Coba 1.1 dengan kartu catatan, dua judul dan dua jalur tindakan. Sebelum memberi petunjuk, catat alasan pilihan pertama. Setelah kedua jalur dicoba, berikan kasus baru “Kamu mengedit transkrip lokal lalu meminta server merangkum hasil edit. Kapan model dipakai lagi?” Amati apakah siswa dapat menandai panggilan baru dan menjelaskan alasannya. Catat kebutuhan bantuan terpisah dari ketertarikan melanjutkan. Belum ada hasil uji pelajar.
