# Pilah konten web lama

Tinjauan 28 Desember 2026. Acuan langkah 4, 7, dan 8 di [spec](spec.md).

**Diputuskan pemilik:** CarbsCulator di web baru hanya memakai V2. Daftar lain di bawah adalah usulan yang sudah disampaikan ke pemilik.

## Kalkulator

- `/kalkulator` memakai V2, digabung dengan Lab Jejak karena rumus dan data Jegham sama. V2 juga memuat data Stanford (12) dan Google (1).
- Kalkulator per aktivitas (faktor proposal 0,1 / 0,4 / 2 / 4,5 g) tidak dipindahkan. Faktornya belum divalidasi.
- Pelajaran `jejak-lingkungan-ai/kalkulator` ditulis ulang dengan V2. ID pelajaran tetap. Aktivitas `habit-a` dan `habit-b` tidak dibawa.
- Hasil web akan berbeda dari proposal. Siapkan penjelasan untuk juri.
- Belum diputuskan: dashboard dan Android masih memakai faktor proposal.

## Pindah

| Konten | Tujuan | Catatan |
| --- | --- | --- |
| Animasi perjalanan prompt | Beranda | Versi pendek |
| Game Tebak Energinya dan Isi Botolnya | `/game` | Tandai angka air Indonesia sebagai proyeksi |
| Lab pusat data | `infrastruktur-ai/pusat-data` | |
| Enam anggota tim dan peran | Halaman Tim, tautan di footer | Tambah alasan proyek dibuat. Tanpa kutipan "hmm" dan kartu kode |
| `tracko2-education.mp4` (104 MB) | Halaman Tim | Usul: YouTube. Unggah perlu izin |
| Proposal PDF | Halaman Tim | |

## Gabung ke pelajaran

| Materi lama | Tujuan |
| --- | --- |
| Bacaan NIST dan video 3Blue1Brown (`kapan-perlu-ai`) | `memahami-ai` |
| Kasus BPS 270,20 juta (`pakai-ai-bijak`) | `ai-efisien/verifikasi` |
| Membaca skala logaritmik (`energi-ai`) | `jejak-lingkungan-ai/tugas` |
| Pengambilan dan konsumsi air (artikel `jejak-air`), "belum diketahui" dan nol (`jejak-karbon-air`) | `jejak-lingkungan-ai/air` |

## Referensi

Pindah: Jegham, Stanford AI Index, Luccioni 2024, Li, Elsworth, IEA, Aqueduct. Tambah: Ember dan Google Cloud (faktor listrik yang dipakai).

## Tinggal

- Beranda: hero cerobong, mockup HP, kartu layanan, tiga kartu edukasi, cuplikan kalkulator dan game.
- `efek-rumah-kaca.mp4`: asal dan izin tidak tercatat.
- Game Pilih Cara yang Tepat: tumpang tindih dengan `memilih-alat/alat`.
- Simulasi Greenly, kalkulator air, dan kampanye: tidak tampil di halaman mana pun.
- Referensi lain, termasuk Shumba dan Bank Indonesia (0,79, berbeda dari 0,7053 di V2).
- Android dan Windows tetap ditunda. Tautan `/downloads/*` dipertahankan.
