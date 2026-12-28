# TraCkO₂ Education v2 · Rancangan teknis

Prototipe 2.2 sedang ditinjau. Lihat [hasil uji](DATA-CENTER.md#uji-prototipe). Skema database, sistem progres lintas course dan tahapan lanjutan masih berupa usulan.

| Pekerjaan | Sumber keputusan |
| --- | --- |
| Menyusun tujuh course dan 52 pelajaran | [Silabus dan kontrak penulisan](CURRICULUM.md) |
| Membuat pelajaran pertama, visual dan animasi | [Inside a Data Center](DATA-CENTER.md) |
| Menghitung progres, memberi badge dan menyimpan data | [Aturan dan database](PROGRESS.md) |

## ADR 01 · Pertahankan Vite dan HTML statis

[Stack saat ini](../../../package.json) sudah mendukung MDX. [Pembaca](../../../src/build/course-reader.js) mengevaluasi MDX dengan React dan menghasilkan HTML statis saat build. [Katalog](../../../src/content/courses.js) memetakan bab unggulan menjadi pelajaran. [Sinkronisasi](../../../src/services/education-progress.js) sudah memakai Supabase untuk posisi baca. [Rancangan lama](../ARCHITECTURE.md) merekam tahap sebelum sebagian integrasi ini tersedia.

Gunakan Node.js sesuai engines repo, Vite, JavaScript ESM, React saat build, Alpine untuk kontrol sederhana dan KaTeX untuk rumus. Pertahankan halaman lama dan URL langsung. Next.js atau SPA penuh menambah pekerjaan migrasi routing, autentikasi dan build Android tanpa kebutuhan render server per pengguna yang terbukti. Tinjau ulang bila waktu build konten atau kebutuhan personalisasi server terukur menghambat rilis.

```mermaid
flowchart TD
  A[Manifest + MDX + sumber] --> B[Validasi dan build Vite]
  B --> C[HTML per bahasa + indeks]
  B --> D[Aturan penilaian berversi]
  C --> E[Reader dan kontrol DOM]
  E --> F[Mesin aktivitas murni]
  F --> G[SVG atau Three.js opsional]
  F --> H[Progres lokal]
  H --> I[Adapter akun Edukasi]
  I --> J[RPC Postgres]
  D --> J
  J --> K[Bukti, kelulusan dan badge]
  K --> L[Profil dan peta]
  H --> L
```

## ADR 02 · Batas modul

| Pemilik | Kontrak yang diusulkan |
| --- | --- |
| src/content dan src/build | Manifest → indeks, HTML, daftar checkpoint dan aturan rilis dengan versi sama. Hentikan build bila referensi putus. |
| src/pages/course-reader.js | Buka bagian, kelola fokus, URL, bahasa, simpan posisi. Hindari satu listener baru setiap perpindahan. |
| src/features/education/activities | reduce(state, action, caseData) → state baru. evaluate(caseData, answers) → kriteria terpenuhi dan kode umpan balik. Tanpa DOM, jaringan atau teks terjemahan. |
| src/features/education/labs | mount(root, state, dispatch) → update dan destroy. Renderer hanya menampilkan keadaan. Setiap kontrol punya padanan HTML. |
| src/features/education/rewards | derive(catalog, evidence) → progres, pencapaian lokal, elemen dunia. Gunakan vektor uji yang sama dengan SQL. |
| src/services | Teruskan sesi akun Edukasi, antrean dan RPC. Pertahankan /auth, /v1, akun Tracker dan pairing. Integrasi Tracker awal memakai data contoh atau pilihan eksplisit pengguna. |

Direktori baru di tabel adalah target. Pertahankan modul energi, lingkungan, latihan prompt dan handoff kalkulator yang sesuai. Tidak perlu mikroservis, CMS, tutor LLM atau koneksi AI berbayar untuk alur inti. Anggaran operasional bergantung ukuran aset, trafik hosting dan kuota Supabase. Ukur sebelum memperluas lab.

## ADR 03 · Antarmuka dan alat

- Figma untuk alur dan komponen, SVG untuk peta, ikon Lucide untuk kontrol, Blender untuk aset GLB bila eksperimen 3D disetujui. Gunakan [panduan aset](../../asset-sources.md) dan [token](../../../src/styles/tokens.css). Pertahankan hijau tua, krem, Inter dan ilustrasi 2.5D.
- Beranda memberi akses Essentials atau lanjut belajar. Peta dan daftar memakai indeks sama. Semua materi terbuka. Navigasi usulan Home, Learn, Labs, Library, Profile memakai sidebar desktop dan bar bawah ponsel. Pembaca memakai daftar bagian yang bisa dilipat, tombol kembali dan lanjut, serta penanda posisi tunggal.
- Profil privat menampilkan lanskap, avatar pilihan, empat badge unggulan, lanjut belajar, koleksi dan bukti kemampuan. Sprout hadir dalam ilustrasi dan bantuan sesuai konteks. Sediakan pilihan avatar bawaan sebelum editor bebas.
- Pisahkan penyelesaian modul dari bukti perubahan kebiasaan. Laporan riset memerlukan rancangan, izin dan pengamatan tersendiri. Jangan aktifkan analitik personal secara default.

## Urutan setelah persetujuan

1. Setelah pekerjaan aktif selesai atau ditunda, pilih satu story untuk 2.2. Mulai dari tes gagal manifest dan tujuan belajar. Tambahkan satu pelajaran tiga bahasa, SVG, misi dan badge lokal. Gunakan data contoh.
2. Tinjau dengan pelajar. Catat apakah mereka dapat menjelaskan gangguan baru tanpa bantuan, durasi dan titik bingung. Target 5–8 menit masih hipotesis.
3. Uji sinkronisasi dan profil dengan Supabase lokal sebelum rilis akun. Terapkan aturan dan checkpoint dahulu, baru publikasikan halaman. Saat rollback, pertahankan versi lama dan bukti yang sudah diperoleh.
4. Susun Essentials, lalu perluas satu course per siklus. Evaluasi Three.js memakai perangkat sasaran sebelum memperbanyak aset.

Untuk setiap perubahan kode jalankan npm test dan npm run build. Uji preview lokal 320, 390, 768, 1440 px, sentuh dan keyboard, tiga bahasa, pembesaran teks, reduced motion, video gagal, tanpa WebGL, offline sesudah halaman terbuka, login dan keluar. Uji regresi katalog lama, CarbsCulator, Tracker dan build Android bila bundling berubah. Pisahkan bukti otomatis, simulasi dan penerimaan manusia.
