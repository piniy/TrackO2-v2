# Panduan kerja TraCkO₂

Berkas ini berlaku untuk setiap agen AI dan setiap sesi. TraCkO₂ adalah situs belajar tentang dampak lingkungan AI untuk pelajar, dengan 7 course, CarbsCulator, dan game.

## Mulai setiap sesi

1. Baca [PROGRESS.md](PROGRESS.md) untuk posisi kerja, keputusan, dan hal yang tidak boleh rusak.
2. Jalankan `git status`. Perubahan lokal yang bukan buatanmu adalah pekerjaan orang lain. Pertahankan.
3. Untuk pekerjaan course, buka [COURSE_PLAN.md](docs/education/COURSE_PLAN.md) dan ambil item pertama yang belum selesai.
4. Sebelum menulis kode Next.js, baca [apps/web/AGENTS.md](apps/web/AGENTS.md) dan panduan versi terpasang di `apps/web/node_modules/next/dist/docs/`.

Instruksi terbaru pengguna menentukan mandat. Rencana dan backlog bukan izin untuk mulai bekerja.

## Nama singkat skill

Jika pengguna menyebut nama berikut, baca SKILL.md yang sesuai. Gunakan hanya bagian yang relevan dengan tugas.

- `caveman` memakai `caveman` untuk jawaban ringkas di chat. Pertahankan kedalaman materi pelajaran.
- `bmad` memakai `bmad` untuk memilih alur kerja sesuai tugas.
- `leonxlnx` memakai `design-taste-frontend` untuk tampilan atau `taste-copywriting` untuk teks antarmuka.
- `askemil` memakai `ask-emil` untuk memilih panduan interaksi dan animasi.
- `askmat` atau `askmatt` memakai `ask-matt` dari instalasi global untuk memilih alur pengembangan.
- `vercel` memakai `vercel-composition-patterns` untuk struktur komponen atau `vercel-react-best-practices` untuk performa React dan Next.js.

Konfigurasi BMAD ada di [`_bmad/config.toml`](_bmad/config.toml). Untuk alur Ask Matt, ikuti [pelacak lokal](docs/agents/issue-tracker.md), [label triase](docs/agents/triage-labels.md), dan [dokumen domain](docs/agents/domain.md).

## Kode yang aktif

- Kerjakan situs baru di `apps/web` (Next.js App Router, React, TypeScript, MDX, next-intl).
- Situs Vite di root dibekukan sampai rilis. Jangan mengubah atau menghapusnya tanpa mandat.
- Abaikan `android-tracker/` selama pengembangan ini.

| Bagian | Lokasi di `apps/web` |
| --- | --- |
| Urutan course, judul, lima bagian jalur belajar | `src/content/courses/index.ts` |
| Isi pelajaran | `src/content/courses/<course>/{id,en,zh-CN}.mdx` |
| Visual dan latihan | `src/features/course/activities/` |
| Teks visual dan latihan | `src/features/course/activities/messages/{id,en,zh-CN}.json` |
| Lima pelajaran React Course 03 | `src/features/lesson/lessons/`, urutannya di `core-path.ts` |
| Data dan rumus ilmiah | `src/lib/science/` |
| Warna dan ukuran | `src/app/globals.css` |
| Teks halaman umum | `src/messages/` |
| Tes | `tests/` |

## Acuan menurut pekerjaan

| Saat kamu | Baca |
| --- | --- |
| Menulis atau mengubah pelajaran | [Standar pelajaran](docs/education/LESSON_REWORK.md) |
| Mengutip angka, video, atau gambar | [Sumber materi](docs/education/SOURCES.md) dan [asal aset](docs/asset-sources.md) |
| Mengubah hasil kalkulator | [Metodologi](METHODOLOGY.md) |
| Mengubah komponen atau tema | [Pengembangan UI](docs/UI-DEVELOPMENT.md) |
| Mengerjakan akun | [Akun](docs/education/ACCOUNT.md) |
| Mencari alasan migrasi | [Spec](.scratch/rapikan-web/spec.md) |
| Menentukan audiens dan tujuan | [Produk Edukasi](docs/education/PRODUCT.md) |
| Tidak yakin arti istilah | [Glosarium](GLOSSARY.md) |

Jika dokumen bertentangan, urutannya: instruksi pengguna, berkas ini, PROGRESS, standar pelajaran, dokumen lain. [ROADMAP](ROADMAP.md), `docs/WEB-SPEC.md`, dan `docs/superpowers` adalah riwayat.

## Prinsip materi

1. **Teori dahulu, latihan kemudian.** Jangan menguji hal yang belum diajarkan.
2. **Satu pertanyaan utama** per pelajaran, dipecah menjadi 3–6 bagian bernomor.
3. **Bahasan teknis dijelaskan sampai mudah.** Tampilkan mekanismenya lewat visual yang bisa diubah, bukan hanya definisi.
4. **Latihan akhir meminta hasil**: hitungan, rancangan, diagnosis, atau perbaikan. Pilihan ganda hanya untuk salah paham yang nyata.
5. **Kasus harus wajar** dan menyambung ke pelajaran sebelum dan sesudahnya.
6. **Bentuk mengikuti konsep.** Jangan mengulang satu templat kartu untuk semua pelajaran.
7. **Video diputar di halaman** dan bersifat tambahan.
8. **Setiap angka nyata punya sumber**, satuan, tahun, dan batas. Tandai angka ilustrasi. Jangan mengarang angka, kutipan, atau tautan.
9. **Jangan menyimpulkan berlebihan.** Bedakan hasil ukur, estimasi, dan simulasi.
10. **Tiga bahasa setara:** ID, EN, dan zh-CN.

## Aturan UI

**Langsung ke inti. Jangan menjelaskan antarmuka secara berlebihan.**

- Mulai bagian dengan judul yang menyebut isi atau tugas. Hindari eyebrow dekoratif, slogan, badge, dan subjudul yang mengulang judul.
- Setelah judul, langsung tampilkan materi, data, atau aktivitas. Satu kalimat di dekat kontrol lebih baik daripada kartu informasi.
- Gunakan kata kerja yang tepat pada tombol. Hapus paragraf yang menyuruh pengguna menekannya.
- Pertahankan label aksesibel, satuan, sumber, batas estimasi, privasi, kesalahan, dan cara pulih.
- Umpan balik menyebut kesalahan dan langkah perbaikannya. Contoh: “Jumlah poin belum ditentukan. Tambahkan batasnya.”
- Pakai token semantik untuk warna, tipografi, jarak, dan radius. Jangan menulis warna literal di komponen.
- Pakai ikon Lucide. Cari aset berizin sebelum membuat gambar, lalu catat asal dan lisensinya.
- Gerak menjelaskan sebab akibat dan menghormati pengaturan gerak dikurangi.
- Semua kontrol bisa dipakai dengan keyboard dan pada layar 320–390 px.

## Cara bekerja

1. Kerjakan satu pelajaran atau fitur sampai selesai sebelum membuka yang lain.
2. Cari komponen, paket, dan aset yang sudah ada sebelum membuat sendiri. Tanyakan dahulu jika pilihan berbayar atau memerlukan akun baru.
3. Mulai perubahan perilaku dengan tes yang gagal. Reproduksi bug sebelum memperbaikinya.
4. Pisahkan logika dari tampilan. Ikuti pola modul terdekat. Jangan merapikan kode di luar tugas.
5. Jalankan 1–3 pemeriksaan yang paling mungkin menemukan masalah. Jangan mengulang yang sudah lulus. Sebutkan yang belum diperiksa.
6. Perubahan pengalaman pengguna berstatus In Review sampai pemilik mencobanya.
7. Perbarui kotak status di COURSE_PLAN dan “Posisi sekarang” di PROGRESS. Ganti isi lama, jangan menumpuk catatan.

Laporkan hasil apa adanya: apa yang berubah, apa yang diuji, apa yang gagal, dan apa yang belum diperiksa.

## Perintah

Jalankan dari `apps/web` di PowerShell.

| Perintah | Kegunaan |
| --- | --- |
| `npm.cmd run dev` | Server lokal di port 3000. Pakai yang sudah berjalan |
| `node --test tests/course.test.ts` | Tes course |
| `npm.cmd test` | Semua tes |
| `npm.cmd run typecheck` | Tipe |
| `npm.cmd run lint` | Lint |
| `npm.cmd run build` | Build produksi, sebelum rilis |

## Jebakan yang pernah terjadi

- ID course, pelajaran, dan badge tersimpan di browser pelajar. Judul dan urutan boleh berubah, ID tidak.
- ID `<Chapter>` harus sama dan berurutan sama di tiga bahasa.
- Tabel Markdown tidak berfungsi di MDX karena tidak ada `remark-gfm`. Tautan di MDX selalu membuka tab baru.
- Teks tebal zh-CN rusak jika tanda kurung penutup berada tepat sebelum `**`. Letakkan kurung di luar.
- `Solve` hanya menerima jawaban positif, bertoleransi 3%, dan membaca `1.456` sebagai 1,456.
- Beri nama bagian pada `useMoves` jika pelajaran punya lebih dari satu aktivitas.
- Jangan memanggil `Math.random` saat render. Lint menolaknya dan hasil server berbeda dari browser.
- Berkas memakai campuran LF dan CRLF. Pertahankan akhir baris yang ada.
- Python tidak terpasang. Pakai Node untuk skrip.

## Batas izin

Minta izin pemilik sebelum commit, push, membuka PR, mengubah database hosted, mengatur Vercel, merilis, atau mengirim data ke layanan luar. Jangan menulis kredensial atau data pribadi ke repo.

Pertahankan penerusan `/v1/*`, tautan `/downloads/*`, URL `.html` lama, belajar tanpa login, progres `tracko2:<course>:v1`, dan hasil CarbsCulator V2.
