# Roadmap Edukasi TraCkO₂

> **Riwayat.** Roadmap ini tidak lagi menentukan pekerjaan. Pakai [PROGRESS](PROGRESS.md) dan [rencana course](docs/education/COURSE_PLAN.md).

[Rancangan Education v2](docs/education/v2/README.md) memetakan tujuh course. Prototipe 2.2 tersedia untuk ditinjau dari katalog.

Urutan usulan pengembangan. Status operasional ada di [memo](PROGRESS.md). Urutan membangun fitur boleh berbeda dari [urutan belajar](docs/education/CURRICULUM.md).

| Urutan | Hasil bagi pengguna | Syarat untuk menutup tahap |
| --- | --- | --- |
| F01 · Pelajaran pertama | Membaca satu pelajaran dan memperbaiki prompt tanpa login | [S01](docs/education/F01-S01.md) lolos, alur ID/EN diuji di desktop dan ponsel, pengguna menerima hasil |
| F02 · Jalur belajar | Masuk lewat [hero dan navigasi Edukasi](docs/education/NAVIGATION.md), memilih course dan kembali ke bacaan terakhir | Tautan lama dan baru, navigasi kembali, pencarian dan progres lokal berjalan termasuk saat penyimpanan ditolak |
| F03 · Eksperimen lingkungan | Memprediksi hasil, mengubah satu variabel dan menjelaskan selisih | Hasil cocok dengan acuan untuk input sama, asumsi terlihat, data kosong tidak dianggap nol |
| F04 · Perluasan materi | Menyelesaikan rangkaian course dengan praktik dan video terkurasi | Setiap tujuan punya latihan, sumber dan padanan bahasa, materi tetap utuh tanpa video |
| F05 · Akun | Masuk, mendaftar, atau batal dari akun Edukasi baru dan kembali ke pelajaran | Uji [Supabase Auth paket Free](docs/education/ACCOUNT.md) dengan dua akun fiktif. Verifikasi kode email, sesi, keluar, dan akses tamu. |
| F06 · Progres akun | Melanjutkan belajar lintas perangkat jika memilih masuk | Pemisahan akun, penggabungan progres tamu, konflik dan gagal sinkron diuji |

Untuk F01, batasi perubahan fondasi UI pada kebutuhan pelajaran pertama. Tinjau shadcn/ui di [rancangan integrasi](docs/education/ARCHITECTURE.md). Tunda penilaian otomatis dengan model, personalisasi dari Tracker, sertifikat dan laboratorium terpisah sampai ada kebutuhan yang jelas.

Gunakan [audit dan panduan pengembangan UI](docs/UI-DEVELOPMENT.md) saat memilih pola komponen, menyederhanakan konten, atau mengubah styling global untuk story yang sedang dikerjakan.

## F07 · Redesign dan pilot Next.js

[Spesifikasi](docs/WEB-SPEC.md) · [Stack, kontrak API dan alat](docs/WEB-STACK.md). Revisi [18](.scratch/edukasi/issues/18-konsistensi-ui-web.md) dahulu. Semua tiket berikut berstatus Backlog. Kerjakan satu per satu sesuai mandat. Tiket 25–29 hanya berlaku bila keputusan 24 mendukung migrasi.

| Tiket | Hasil | Dependensi |
| --- | --- | --- |
| [20](.scratch/edukasi/issues/20-fondasi-next.md) | Fondasi Next.js terisolasi | 18 |
| [21](.scratch/edukasi/issues/21-katalog.md) | Katalog dan prediksi | 20 |
| [22](.scratch/edukasi/issues/22-eksperimen.md) | Eksperimen emisi listrik | 21 |
| [23](.scratch/edukasi/issues/23-lanjut.md) | Lanjut belajar dan pemulihan | 22 |
| [24](.scratch/edukasi/issues/24-evaluasi.md) | Keputusan migrasi | 23 |
| [25](.scratch/edukasi/issues/25-reader.md) | Migrasi pembaca course | 24 jika Next diterima, 19 untuk progres hosted |
| [26](.scratch/edukasi/issues/26-kalkulator.md) | Kalkulator dan perpindahan dari pelajaran | 25 |
| [27](.scratch/edukasi/issues/27-publik.md) | Beranda dan halaman publik | 26 |
| [28](.scratch/edukasi/issues/28-tracker.md) | Dashboard dan kompatibilitas Tracker | 27 |
| [29](.scratch/edukasi/issues/29-rilis.md) | Cutover dan pemulihan | 28 |
