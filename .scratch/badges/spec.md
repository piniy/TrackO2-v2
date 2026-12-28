# Badge di profil

Status: disetujui pemilik dan dipasang di `apps/web`, 28 Desember 2026. Menggantikan sertifikat.

Halaman: `/profil`. Kode: `src/content/badges.ts`, `src/features/badges/`, dan `tests/badges.test.ts` di `apps/web`.

[Prototipe awal](index.html). Ubah `template.html`, lalu jalankan `node .scratch/badges/build.mjs`.

## Keputusan pemilik

Badge di profil menggantikan sertifikat, dengan animasi saat badge didapat.

## 12 badge

| Kelompok | Badge | Syarat |
| --- | --- | --- |
| Course (7) | Pembaca Mesin, Teknisi Server, Pelacak Jejak, Penentu Arah, Perakit Prompt, Perawat Kebiasaan, Perancang Solusi | Semua pelajaran course selesai, termasuk tantangan akhir |
| Kemampuan (4) | Penjelajah Pusat Data (`dc-explorer`, sudah ada), Pemeriksa Klaim, Ahli Watt-jam, Perevisi Jitu | Lulus kasus baru di `pusat-data`, `klaim`, `daya`, `revisi` |
| Proyek akhir (1) | Auditor AI | 7 badge course dan Audit AI sekolah |

Rancangan v2 menyebut 60 badge, satu per pelajaran. Set ini 12 supaya setiap badge berarti. Progres per pelajaran cukup tampil sebagai "7 dari 8".

## Aturan

- Badge diberikan karena lulus latihan. Membuka halaman, menonton, login harian, dan jumlah prompt tidak dihitung.
- Tidak ada streak, liga, poin, atau badge yang hangus.
- Badge terkunci tetap terlihat dan menjelaskan cara mendapatkannya.
- Teks badge menyebut kemampuan yang dilatih, bukan klaim pengurangan emisi.

## Animasi

Badge abu-abu bergetar, berbalik menjadi berwarna, lalu muncul sinar dan daun. Tombol "Lihat di profil" menerbangkan badge ke tempatnya. Sekitar 2 detik, dapat dilewati dengan Esc atau tombol. Reduced motion hanya memakai pudar 250 ms.

## Data

- Badge dihitung dari `tracko2:<course>:v1`. Tanggal perolehan disimpan di `tracko2:badges:v1`. Badge yang sudah tercatat tidak hilang jika course bertambah pelajaran.
- Progres yang sudah ada sebelum halaman dibuka dicatat tanpa animasi dan tanpa tanggal.
- Perayaan hanya muncul di tab tempat pelajaran diselesaikan.

## Belum selesai

- Auditor AI belum bisa didapat. Proyek Audit AI sekolah perlu memanggil `completeLesson("proyek-akhir", "audit")`.
- Badge lain baru bisa didapat setelah course-nya dipindahkan (langkah 4). Lencana lama `dc-explorer` belum dibaca langsung dari penyimpanan situs lama.
- Sinkronisasi ke akun menyusul di langkah 5 dan 6.
