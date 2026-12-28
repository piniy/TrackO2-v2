# Stack dan alat pelaksanaan

Rencana [pilot](WEB-SPEC.md). Vite tetap melayani situs utama. Node 24.13.0 dan npm 11.6.2 terdeteksi lokal. Gunakan npm dan lockfile terpisah di apps/web-pilot selama evaluasi. Pilih versi stabil yang kompatibel saat tiket 20, catat versi dan biaya transfer di tiket. Jangan ubah build Android.

| Kebutuhan | Pilihan | Batas |
| --- | --- | --- |
| Desain 18 | Prototipe HTML lokal, DevTools, tangkapan Playwright | Gunakan Inter, Lucide, token dan aset berizin. Figma opsional |
| Routing 20 | Next.js App Router, React, React DOM, TypeScript strict | basePath /pilot, app/[locale], halaman publik prerender, tanpa Alpine di pohon React |
| Tampilan 21–22 | CSS Modules, SVG, input native, Intl | CSS untuk transisi. Evaluasi Radix, Motion atau D3 hanya bila ada celah terdokumentasi |
| Materi 21–25 | Registry JS saat ini, MDX lokal tepercaya, KaTeX | Jangan ubah semua materi menjadi MDX untuk pilot |
| Data 23 | Supabase JS, PostgreSQL, penyimpanan browser | Pertahankan skema, revisi dan pemisahan identitas |
| QA 20–24 | node:test, tsc, ESLint, Playwright, axe, Lighthouse | Tambah alat baru di pilot saja. Uji pembaca layar manual |
| Integrasi | GitHub Actions, Vercel | CI terpisah setelah skrip lokal lulus. Preview dan rilis memerlukan izin |

## Batas kode

app menyusun halaman dan metadata. components memuat header dan tata letak. features memegang interaksi katalog, tahap latihan dan grafik. services membungkus sumber data dan progres. Gunakan impor bersama yang bebas DOM untuk [domain](../src/content/grid-case.js). Isolasi akses window dan konfigurasi Vite di adaptor klien. Jangan gandakan faktor, ID atau aturan penilaian. Render bacaan dan sumber di server. Aktifkan JavaScript hanya untuk bagian interaktif.

## Kontrak layanan

- Katalog dan kasus memakai data build lokal. Tidak perlu API baru, kunci AI, websocket, CMS atau biaya data langsung.
- Tamu menggunakan [learning-progress](../src/features/learning-progress.js). Port berbeda berarti storage berbeda. Uji kontinuitas dengan origin sama dan prefix terpisah sebelum cutover.
- Akun Edukasi memakai [adaptor Supabase](../src/services/education-progress.js). Baca baris education_progress pengguna terbaru. Kirim expected_user, lesson, material_version, checkpoint dan expected_revision ke save_education_progress. Tangani konflik melalui [antrean lama](../src/features/education-sync.js). Gunakan fixture untuk CI. Jangan menaruh kredensial server dalam bundle.
- Tracker tetap melalui [rewrite Vercel](../vercel.json). Pertahankan [metode dan endpoint](WEB-REDESIGN.md#data-contracts), cookie, private no-store dan polling saat terlihat. Bedakan gagal jaringan dari sesi berakhir. Jangan memakai sesi Tracker untuk memuat progres Edukasi.
- Data jaringan terkini di luar pilot. Sebelum integrasi, periksa izin distribusi, cakupan kedua region, unit, periode, tarif, kuota dan penanganan data kedaluwarsa. Jangan timpa dataset 2024.

## Urutan eksekusi

Dari root jalankan npm test, npm run build lalu npm run preview untuk baseline Vite. Simpan log, commit, diff lokal dan versi runtime. Gunakan npm ci hanya pada checkout bersih dengan lockfile sesuai.

Tiket 20 harus menyediakan kontrak skrip berikut. Perintah pilot belum tersedia. Setelah bootstrap dan lockfile, jalankan dari root.

```sh
npm --prefix apps/web-pilot ci
npm --prefix apps/web-pilot run lint
npm --prefix apps/web-pilot run typecheck
npm --prefix apps/web-pilot test
npm --prefix apps/web-pilot run build
npm --prefix apps/web-pilot run test:e2e
```

test:e2e menyalakan build produksi lokal dengan Playwright webServer, menjalankan axe dan menyimpan trace saat gagal. Blokir panggilan hosted dalam uji fixture. Rekam median tiga pemuatan cache dingin per rute pada profil Chrome identik untuk JS tertransfer, FCP dan LCP. Rekam waktu dari konfirmasi ke angka tampil dengan Performance panel. Bandingkan dengan Vite dan jelaskan selisih sebelum keputusan tiket 24.

Saat rollback hentikan routing prefix dan kembalikan konfigurasi Vite sebelumnya. Periksa URL lama, aset, sesi dan API. Jangan menghapus data pengguna.
