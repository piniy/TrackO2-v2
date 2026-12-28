# Rapikan web TraCkO₂

Status: langkah 1 dan 2 selesai (cabang `rapikan-web`, aplikasi di `apps/web`). Keputusan pemilik proyek, 28 Desember 2026.

## Keputusan

| Area | Keputusan |
| --- | --- |
| Akun | Satu akun email + kata sandi di proyek Supabase Tracker. Akun Edukasi (kode email) dihentikan, penggunanya daftar ulang. |
| Kurikulum | Hanya 7 course utama. Materi unik dari 9 course lama digabung, URL lama dialihkan. |
| Fondasi | Pindah ke Next.js App Router. |
| Desain | Gaya pembaca course: Inter, latar krem, kartu putih, tombol hijau tua. |

Spesifikasi ini menggantikan tiket 18–29 di `.scratch/edukasi`, `docs/WEB-SPEC.md`, dan bagian "tetap Vite" serta "akun terpisah" di docs Edukasi.

Pilah konten lama: [konten-lama.md](konten-lama.md).

## Masalah yang ditemukan

**Akun**
- Dua klien Supabase, dua halaman login, dua sesi. Header menampilkan "Akun belajar" di Edukasi dan "Masuk/Daftar" di halaman lain.
- 7 course utama memakai `src/pages/foundations.js`, yang hanya menulis ke localStorage. Sinkronisasi akun hanya terpasang di `course-reader.js` dan `susun-prompt.js`, yaitu untuk course lama. Tabel posisi di database juga hanya berisi course lama.
- Yang disinkronkan hanya posisi baca, bukan pelajaran selesai. Sertifikat bergantung pada data satu browser.
- Sumber Edge Function `tracko2` tidak ada di repo ini (foldernya kosong). Salinannya ada di folder proyek Android di luar repo.

**Arsitektur**
- 30 HTML di root, dirakit dengan penggantian teks di `vite.config.js`. React hanya dipakai saat build untuk menyuntikkan kelas shadcn, interaksinya ditulis dengan Alpine dan DOM manual.
- Tiga pembaca course terpisah: `foundations.js`, `course-reader.js`, `susun-prompt.js`.
- Terjemahan dicari berdasarkan kalimat Indonesia di beberapa kamus berlapis. Bundel i18n 344 kB dimuat untuk semua bahasa sekaligus.
- `main.js` mendaftarkan semua fitur di hampir semua halaman.

**Kurikulum**
- 16 course dengan topik berulang. Prompt, jejak karbon, dan pemilihan alat masing-masing muncul di tiga course.

**UI/UX**
- 659 nilai warna literal, 175 ukuran font, 72 radius, dan lebih dari 20 breakpoint.
- Judul Georgia di CarbsCulator dan Games, Inter di halaman lain. Ukuran judul halaman berkisar 16–96 px.
- Tiga pola header dan tiga pola pemilih bahasa. Beranda sepanjang sekitar 12.600 px di desktop.
- Judul Inggris ("Essentials Learning Path", "Final Challenge") di antarmuka Indonesia.

## Arsitektur tujuan

```text
apps/web/src/
  app/[locale]/        beranda, belajar, belajar/[course]/[lesson], kalkulator,
                       game, referensi, masuk, akun
  features/            course, progress, account, calculator, games, tracker
  components/ui/       shadcn
  content/courses/     manifest + MDX per bahasa
  lib/science/         rumus dan data yang sudah ada, dipindah tanpa mengubah angka
  lib/supabase/        klien browser dan server
  messages/            id.json, en.json, zh-CN.json
```

- TypeScript strict, Tailwind dengan token yang sudah ada, shadcn sebagai komponen React asli.
- MDX lokal lewat `@next/mdx`, sesi cookie lewat `@supabase/ssr`, terjemahan lewat `next-intl`.
- Satu pembaca untuk semua course. Halaman publik dan materi dirender statis, JavaScript hanya untuk aktivitas.
- Warna hanya dari token. Skala font 6 langkah, radius 3 nilai, breakpoint bawaan Tailwind.
- Situs Vite tetap jalan sampai perpindahan akhir, lalu dihapus.

## Yang tidak boleh rusak

- Penerusan `/v1/*` ke Edge Function dipertahankan apa adanya. Dashboard web memakainya.
- Tautan `/downloads/*` tetap berlaku.
- Semua URL `*.html` lama dialihkan permanen.
- Tamu tetap bisa belajar tanpa login. Progres lokal (`tracko2:<course>:v1`) terbaca di situs baru dan bisa dibawa ke akun.
- Hasil hitung sama dengan sekarang. Tes sains yang ada dipindahkan sebagai pembanding.

## Pengalihan course lama

| Course lama | Tujuan |
| --- | --- |
| perjalanan-ai | infrastruktur-ai / perjalanan |
| energi-ai | jejak-lingkungan-ai / tugas |
| jejak-karbon-air | jejak-lingkungan-ai / karbon |
| berapa-jejaknya | jejak-lingkungan-ai / energi |
| pilih-ai, kapan-perlu-ai | memilih-alat / alat |
| susun-prompt, pakai-ai-bijak | ai-efisien / rakit |
| kebiasaan-ai | kebiasaan-berkelanjutan / target |

Sebelum dihapus, tiap course dibandingkan dengan tujuannya. Latihan atau sumber yang belum ada dipindahkan.

## Urutan kerja

| # | Hasil | Menunggu | Perlu izin |
| --- | --- | --- | --- |
| 1 | Pekerjaan lokal saat ini di-commit di cabang baru | - | commit |
| 2 | Kerangka Next.js: token, header, footer, tiga bahasa, pengalihan URL | 1 | - |
| 3 | Pembaca course dengan Course 01 lengkap dan progres tamu | 2 | tinjau tampilan |
| 4 | Course 02–07 dan penggabungan 9 course lama | 3 | - |
| 5 | Satu akun: masuk, daftar, lupa kata sandi, dashboard | 2 | - |
| 6 | Progres belajar tersimpan ke akun, diuji di Supabase lokal | 3, 5 | - |
| 7 | CarbsCulator dan Games | 2 | - |
| 8 | Beranda ringkas, Referensi, Tim | 2 | tinjau tampilan |
| 9 | Rilis: migrasi database hosted, pengaturan Vercel, hapus kode Vite dan docs usang | 4, 6, 7, 8 | rilis |

## Docs

Dipertahankan: `README`, `METHODOLOGY`, `GLOSSARY`, `docs/asset-sources.md`, `docs/BRAND.md`, dan aturan UI di `AGENTS.md`.

Dihapus di langkah 9: `docs/superpowers`, `docs/verification-*`, `docs/WEB-*`, `docs/education/v2/PROGRESS.md`, dan catatan akun Edukasi. `PROGRESS.md` diringkas menjadi status saja. Riwayatnya tetap ada di Git.

Aturan yang tidak dipakai lagi: satu story aktif dalam satu waktu, larangan pindah framework, dan status "In Review" bertumpuk.

## Di luar cakupan

Android diabaikan selama pengembangan ini: aplikasi, APK, halaman Aplikasi, dan alur hubungkan ponsel tidak dikerjakan. File yang ada tidak dihapus. Juga di luar cakupan: aplikasi Windows, tutor AI, CMS, dan penulisan ulang total kurikulum.
