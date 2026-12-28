# Progres, penghargaan dan akun

[Arsitektur](README.md) · [Silabus](CURRICULUM.md) · [Kasus uji](DATA-CENTER.md)

## ADR 05 · Simpan bukti dan turunkan status dunia

Pertahankan [posisi baca](../../../src/features/learning-progress.js) dan [sinkronisasi](../../../src/features/education-sync.js). Posisi terakhir bisa mundur saat mengulang. Penyelesaian bersifat kumulatif. Badge mengakui pencapaian saat diperoleh. Tidak ada pengurangan poin, hukuman absen atau batas percobaan.

| Peristiwa | Efek |
| --- | --- |
| Buka bagian, prediksi atau tonton | Simpan posisi. Tidak memengaruhi kelulusan. |
| Salah | Tampilkan kode alasan dan petunjuk yang relevan. Izinkan revisi. |
| Lihat solusi lengkap | Beri kasus lain untuk bukti mandiri. |
| Semua kriteria wajib pada kasus baru terpenuhi | Catat kelulusan aktivitas. Satu tujuan boleh memiliki beberapa kombinasi jawaban sah. |
| Semua aktivitas wajib pelajaran lulus | Satu badge pelajaran dan satu detail aktif di peta. |
| Semua pelajaran wajib dan tantangan course lulus | Satu badge course dan satu landmark di profil. |
| Tujuh course dan tantangan akhir lulus | Satu medali jalur penuh. |

```text
passed(unit) = required(unit) is nonempty AND every required ID has compatible evidence
progress(course) = count(distinct passed required lessons) / count(required lessons)
courseAward = progress == 1 AND passed(courseChallenge)
pathAward = all seven courseAwards AND passed(finalChallenge)
world = catalog.landmarks filtered by owned badge IDs
```

Gunakan perbandingan jumlah bulat sebelum pembulatan tampilan. Course kosong belum tersedia. Tampilkan “7/7 pelajaran · tantangan tersisa” bila sesuai. Evaluasi ulang semua induk terdampak saat bukti tiba, termasuk tantangan yang selesai lebih awal. Rilis penuh menyediakan 52 + 7 + 1 = 60 badge inti. Badge khusus dan penguasaan di luar hitungan itu.

Kemampuan Understand, Evaluate, Decide, Optimize, Reflect dicatat terpisah. Usulan awal penguasaan memerlukan dua kasus mandiri berbeda dan satu aplikasi tertunda pada kasus baru setelah minimal tujuh hari. Tampilkan cakupan bukti, hindari persentase kemampuan tanpa validasi. Diagnostik opsional hanya merekomendasikan topik. Urutan saran berupa lanjutkan pekerjaan, ulasan yang jatuh tempo, lalu tujuan yang belum terbukti. Ulasan opsional hari 1, 7 dan 30. Ambang ini hipotesis desain.

## ADR 06 · Supabase Postgres dan transaksi server

Pertahankan education_positions, education_progress dan save_education_progress dari [migrasi](../../../supabase/migrations). Saat ini pembaca mengambil posisi terbaru. Profil perlu kueri kelulusan tersendiri. Berikut rancangan relasional, belum berupa migrasi.

| Tabel usulan | Kunci dan data |
| --- | --- |
| private.education_rules | PK (release_id, activity_id, variant_id), versi tujuan, pilihan dan kombinasi alasan sah, kriteria, skill, dependensi badge dari manifest tepercaya |
| education_attempts | PK (user_id, event_id UUID), release_id, activity_id, variant_id, mode bantuan, ID pilihan terbatas, hasil server, received_at |
| education_completions | PK (user_id, unit_id, objective_version), FK (user_id, event_id) ke bukti pemicu, completed_at |
| education_awards | PK (user_id, badge_id), release_id, awarded_at, event_id pemicu |
| education_profiles | PK user_id, avatar_id dari katalog, display_name opsional, revision |
| education_featured | PK (user_id, slot), slot 1–4, unik (user_id, badge_id), FK komposit ke award milik pengguna |

Semua user_id merujuk auth.users dengan kebijakan penghapusan berantai yang diuji. Indeks tambahan untuk riwayat per pengguna dan waktu, serta pencarian bukti per aktivitas dan versi. Hindari teks prompt, isi percakapan, riwayat tontonan dan data mentah Tracker. Tetapkan masa simpan bersama pemilik produk sebelum pengumpulan riwayat.

### Alur satu transaksi submit_education_attempt

1. Ambil identitas dari auth.uid(), tolak sesi kosong, validasi ukuran, versi, varian dan pilihan. Kunci pemrosesan per pengguna dalam transaksi agar dua kelulusan terakhir bersamaan tetap memicu badge.
2. Bila event_id sudah ada, kembalikan hasil lama tanpa perayaan baru. Tolak penggunaan ulang ID untuk payload berbeda.
3. Hitung ulang kriteria dari aturan rilis privat. Abaikan nilai lulus, jam, badge dan user_id kiriman klien. Simpan percobaan. Bila gagal, kembalikan kode umpan balik.
4. Tambahkan kelulusan yang memenuhi syarat dan penghargaan berurutan dari pelajaran ke jalur. Gunakan ON CONFLICT DO NOTHING RETURNING untuk penghargaan baru. Commit atomik. Animasi hanya untuk ID baru yang belum dirayakan lokal.
5. Aktifkan [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security) untuk semua tabel terekspos. Pengguna hanya membaca baris sendiri. Cabut tulis langsung untuk bukti, kelulusan dan award. Bila perlu fungsi SECURITY DEFINER, tetapkan search_path kosong, nama tabel lengkap, hak minimal, cabut EXECUTE publik dan batasi ke authenticated. Kunci layanan tidak pernah masuk browser.

Validasi jawaban memastikan konsistensi aturan. Status bantuan dan kemandirian saat offline tetap berasal dari klien. Badge pembelajaran tidak menjamin identitas atau kemampuan untuk sertifikasi formal.

### Tamu, kegagalan dan versi

- Gunakan localStorage lama untuk posisi. Usulkan IndexedDB untuk antrean bukti terstruktur dengan namespace tamu atau akun. Bila gagal menyimpan, pertahankan sesi dalam memori dan tampilkan peringatan. Jangan menjanjikan akses offline pada kunjungan pertama.
- Saat masuk, tawarkan impor tamu dengan persetujuan. Kirim ulang pilihan tiap kasus dengan event_id stabil, validasi ulang, gabungkan hasil lulus unik. Jangan impor klaim badge tanpa bukti. Tandai data perangkat yang belum tersinkron.
- Saat timeout, coba lagi dengan jeda meningkat. Saat sesi kedaluwarsa hentikan kirim. Jangan mengirim antrean akun A dalam sesi B. Perubahan posisi tetap mengikuti revision lama.
- Rilis konten dan aturan memakai release_id sama. Revisi terjemahan mempertahankan objective_version. Perubahan tujuan memerlukan pemetaan kompatibilitas eksplisit atau latihan baru. Badge historis tetap ada. Versi tidak dikenal meminta pembaruan dan menyimpan antrean.

### Uji penerimaan

Uji tamu → masuk → impor dua kali, replay setelah timeout, dua tab meluluskan bagian terakhir, tantangan sebelum pelajaran, bantuan lengkap, akun berganti, pengguna lain mencoba membaca profil, revisi materi, empat slot dan penolakan badge asing. Verifikasi satu award per ID serta rollback tanpa bukti parsial di Supabase lokal. Uji aturan murni terpisah dari integrasi akun.
