# 18 — Konsistensi UI TraCkO₂

**Hasil** — Gunakan satu palet, ukuran kontrol, dan pola bahasa dari situs utama sampai pembaca course, latihan serta akun belajar. Rapikan katalog dan navigasi untuk layar sempit.

**Status** — In Review. Arah desain dan pemakaian token ada di [Pengembangan UI](../../../docs/UI-DEVELOPMENT.md#sistem-visual-yang-dipakai).

- [x] Palet dan kontrol bersama dipakai oleh entry situs utama dan halaman belajar mandiri.
- [x] Menu ponsel menampung navigasi, bahasa, dan akun. Escape mengembalikan fokus ke tombol Menu.
- [x] Katalog tetap membuka bab yang dipilih. Daftar bab ringkas di ponsel dan pergantian bahasa mempertahankan bab yang dituju.
- [x] Uji lokal Chrome pada 18 rute di 1440 px (ID), 390 px (EN), dan 320 px (zh-CN) tidak menemukan overflow horizontal atau galat JavaScript. Alur keyboard mencakup menu, katalog, bab kedua, bahasa dan akses tautan akun. Build dan 112 tes lulus.
- [ ] Review visual pengguna dan uji pada perangkat fisik.

Galeri tim di Home · In Review. Chrome lokal pada lebar 1222 dan 940 px (ID), 390 px (EN), 320 px (zh-CN). Klik, panah kanan, Escape dan fokus kembali diuji. Gerak gulir dua arah dan tampilan statis diuji di 940 px. Build Home lulus terpisah. Build lengkap dan satu tes course terhambat berkas kursus yang belum tersedia.

Revisi layar penuh #tentang · In Review. Chrome lokal 1200×740, 940×1047, 390×844 dan 320×1047. Gulir maju/mundur, tampilan statis reduced motion, klik galeri, panah kanan dan Escape diperiksa. Build lengkap dan 113 tes lulus setelah berkas course tersedia. Penerimaan pengguna dan perangkat fisik belum diuji.

Pengguna belum menerima konsistensi dan interaktivitas UI. Tinjau alur katalog, prediksi, hasil dan lanjut belajar dalam [usulan desain](../../../docs/WEB-REDESIGN.md) sebelum migrasi.

## Revisi desain

- [x] Buat lima keadaan [S1](../../../docs/WEB-SPEC.md) di desktop dan ponsel, termasuk tampilan 320 px.
- [ ] Tinjau keterbacaan, navigasi, fokus, respons perubahan nilai dan tiga bahasa. Simpan bukti tampilan dan keputusan pengguna sebelum tiket 20.

## Bukti revisi Vite

[Sepuluh tangkapan Chrome](../review-18/) mencakup katalog, prediksi, hasil, soal lanjutan dan lanjut belajar pada 390 dan 1440 px. Chrome lokal ID, EN, zh-CN di 320/390/1440 × 900 dengan reduced motion, keyboard dan emulasi sentuh. Pilihan terbawa, pengubahan energi, perubahan bahasa, reset, pencarian dan tautan lanjut diuji. Posisi tamu memakai fixture localStorage. Uji tambahan di 390 dan 1440 memeriksa fokus kembali ke pilihan asal, nilai tidak valid, koreksi soal kedua dan pembukaan URL bab. Build dan 116 tes lulus.

Menunggu penilaian pengguna. Belum diuji dengan pembaca layar, perangkat fisik atau sinkronisasi akun hosted. Pilot Next.js tetap backlog.
