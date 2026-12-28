# 19 — Tiga course utama TraCkO₂

**Hasil** — Pengguna memilih satu dari tiga course di Education, membaca dan mencoba aktivitas tanpa pindah halaman, melihat sumber dan batas data, lalu dapat melanjutkan ke pelajaran berikutnya.

**Status** — Ditunda selama revisi 18.

- [x] Tiga course menampilkan 11 pelajaran dalam ID, EN, dan zh-CN. Enam course lama masih dapat dicari dan dibuka dari arsip.
- [x] Foto berizin berasal dari aset repo. Grafik memakai benchmark Luccioni, faktor jaringan Google Cloud, data Berkeley Lab, dan proyeksi IEA. Latihan klaim memakai kasus Sensus Penduduk BPS.
- [x] Uji Chrome lokal pada 1440 × 900 untuk ID dan EN serta emulasi sentuhan 390 × 844 untuk zh-CN. Pencarian katalog, pindah pelajaran, perubahan grafik, koreksi jawaban, pratinjau instruksi, dan posisi baca perangkat diuji. Pergantian bahasa mempertahankan jawaban dan skenario.
- [x] Build dan 113 tes lulus. Migrasi 11 titik baca diperiksa dalam transaksi PostgreSQL lokal yang di-rollback.
- [ ] Migrasi hosted dan sinkronisasi posisi baca akun untuk course baru. Uji penerimaan manusia dan perangkat fisik.

Lihat [kurikulum](../../../docs/education/CURRICULUM.md) dan [peta aset serta data](../../../docs/education/REWORK_SOURCES.md).
