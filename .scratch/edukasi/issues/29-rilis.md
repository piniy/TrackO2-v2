# 29 — Cutover dan pemulihan

**Status** — Backlog. Bersyarat pada keputusan lanjut Next.js di tiket 24.
**Dependensi** — 28.
**Hasil** — Menggunakan alamat lama dan baru tanpa kehilangan progres atau sesi.

## Kriteria dan bukti

- [ ] Siapkan peta redirect, smoke test, cadangan konfigurasi routing dan prosedur kembali ke Vite.
- [ ] Latihan rollback memulihkan URL, aset, callback akun, unduhan dan API. Tidak ada migrasi data implisit.
- [ ] Catat persetujuan rilis terpisah, hasil smoke test dan versi rollback. Jangan terbitkan selama perencanaan.
- [ ] Tinjau diff dan bukti sesuai [spesifikasi S5](../../../docs/WEB-SPEC.md#s5-verifikasi). Catat batas pengujian dan keputusan pengguna untuk perubahan UX.

[Urutan kerja](../../../ROADMAP.md) · [Stack dan alat](../../../docs/WEB-STACK.md)
