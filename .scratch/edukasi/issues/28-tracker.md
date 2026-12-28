# 28 — Dashboard dan kompatibilitas Tracker

**Status** — Backlog. Bersyarat pada keputusan lanjut Next.js di tiket 24.
**Dependensi** — 27.
**Hasil** — Memeriksa aktivitas dan waktu sinkronisasi perangkat.

## Kriteria dan bukti

- [ ] Uji kontrak API lama, sesi kedaluwarsa, cache privat, pemuatan ulang dan jaringan putus dengan fixture.
- [ ] Dashboard menampilkan data terakhir dan waktu sinkron yang benar. Pairing, riwayat, ekspor dan pemutusan bekerja pada perangkat uji khusus.
- [ ] Pisahkan simulasi dari Android fisik. Jangan putuskan perangkat pengguna. Blokir cutover sampai bukti perangkat tersedia.
- [ ] Tinjau diff dan bukti sesuai [spesifikasi S5](../../../docs/WEB-SPEC.md#s5-verifikasi). Catat batas pengujian dan keputusan pengguna untuk perubahan UX.

[Urutan kerja](../../../ROADMAP.md) · [Stack dan alat](../../../docs/WEB-STACK.md)
