# Perombakan materi course

Dasar: tinjauan pemilik 29 Desember 2026. Teori dan bahasan teknis kurang, video tidak ada, pilihan ganda tidak bermakna, urutan membingungkan, dan tampilan monoton. Dokumen ini menggantikan bagian yang bertentangan di [pedoman course](COURSE_MODELS.md).

Contoh acuan: `memahami-ai/prediksi`, formatnya disetujui pemilik pada 29 Desember 2026. Seluruh Course 01 sudah ditulis dan berstatus In Review.

## Standar pelajaran

1. **Jelaskan dahulu, latih kemudian.** Setiap istilah, rumus, dan angka yang diuji sudah diajarkan di pelajaran itu.
2. **Satu pertanyaan utama** per pelajaran, dipecah menjadi 3–6 bagian bernomor.
3. **Visual untuk setiap mekanisme.** Pelajar mengubah masukan dan melihat akibatnya. Bentuknya mengikuti konsep, bukan kartu yang sama berulang.
4. **Video yang diputar di halaman**, dengan arahan bagian yang perlu diperhatikan. Pelajaran tetap bisa selesai tanpa video.
5. **Data dari paper.** Pakai gambar asli hanya jika lisensinya mengizinkan. Tulis cara membacanya, batasnya, sumber, dan lisensi. Jika tidak berizin, gambar ulang datanya.
6. **Latihan akhir meminta hasil**: hitungan, rancangan, diagnosis, atau perbaikan. Kesalahan umum mendapat petunjuk sendiri. Pilihan ganda hanya untuk salah paham yang nyata.
7. **Bedakan** hasil ukur, perkiraan, dan ilustrasi.

## Urutan belajar

`/belajar` memakai satu jalur lima bagian dari `parts` di `apps/web/src/content/courses/index.ts`. "Pelajaran inti" yang terpisah dihapus dari katalog. Kelima pelajarannya tetap ada di Jejak Lingkungan AI.

## Rencana Course 01

Semua pelajaran di tabel ini sudah ditulis. ID tetap karena tersimpan di progres pelajar.

| ID | Pertanyaan utama | Teori | Visual | Latihan akhir |
| --- | --- | --- | --- | --- |
| `kenali` | Apa itu model AI? | Program biasa dan model, parameter, masukan dan keluaran | Setel bobot dan bias sampai delapan contoh terpisah | Hitung parameter jaringan kecil |
| `contoh` | Bagaimana model belajar? | Fungsi galat, gradient descent, generalisasi, bias data | Bola menuruni kurva galat, garis yang menyesuaikan titik | Hitung satu langkah gradient descent |
| `generatif` | Apa yang membuat model bisa mencipta? | Klasifikasi dan generasi, distribusi, difusi gambar | Model bigram dan perusakan gambar dengan derau | Hitung peluang kalimat baru |
| `token` | Mengapa jumlah token berbeda antarbahasa? | Byte pair encoding, kosakata, jendela konteks | Pasangan huruf yang digabung bertahap | Hitung halaman yang muat di jendela konteks |
| `prediksi` | Bagaimana AI menulis jawaban? | Embedding, attention, softmax, KV cache | Empat visual model bahasa | Hitung energi 20 jawaban |
| `inferensi` | Apa beda melatih dan memakai? | Forward dan backward pass, biaya sekali dan berulang | Alur maju dan mundur, titik impas BLOOMz-7B | Hitung hari sampai pemakaian menyamai pelatihan |
| `kesalahan` | Mengapa AI bisa yakin dan salah? | Halusinasi, kalibrasi, data usang | Nilai menebak dengan dan tanpa penalti | Hitung ambang keyakinan untuk menjawab |
| `tantangan` | Bisakah kamu menelusuri satu prompt? | Merangkai semua konsep | Pemulihan transkrip dan pelacakan inferensi | Perkirakan energi satu kelas |

Course lain mengikuti standar yang sama. Rincian setiap pelajaran ada di [rencana course](COURSE_PLAN.md), dan sumbernya di [SOURCES.md](SOURCES.md).

## Bahan yang sudah diperiksa

Semua video dapat disematkan (29 Desember 2026).

| Video | Takarir Indonesia | Untuk |
| --- | --- | --- |
| [LLM explained briefly](https://www.youtube.com/watch?v=LPZh9BOjkQs), 3Blue1Brown, 8 menit | Ya | `prediksi`, dipakai |
| [Attention in transformers](https://www.youtube.com/watch?v=eMlx5fFNoYc), 3Blue1Brown | Ya | `prediksi`, dipakai |
| [Transformers, the tech behind LLMs](https://www.youtube.com/watch?v=wjZofJX0v4M), 3Blue1Brown | Ya | `token`, embedding mulai 12.27 |
| [But what is a neural network?](https://www.youtube.com/watch?v=aircAruvnKk), 3Blue1Brown | Tidak, Inggris dan Mandarin | `kenali`, dipakai |
| [Gradient descent](https://www.youtube.com/watch?v=IHZwWFHWa-w), 3Blue1Brown | Ya | `contoh`, dipakai |
| [How do AI images and videos work?](https://www.youtube.com/watch?v=iv-5mZ_9CPY), Welch Labs | Ya | `generatif`, dipakai |
| [Let’s build the GPT Tokenizer](https://www.youtube.com/watch?v=zduSFxRajkE), Andrej Karpathy | Tidak, Inggris otomatis | `token`, dipakai mulai 23.50 |
| [Why LLMs Hallucinate](https://www.youtube.com/watch?v=cfqtFvWOfg0), IBM Technology | Tidak, hanya Inggris | `kesalahan`, dipakai |
| [How do Graphics Cards Work?](https://www.youtube.com/watch?v=h9Z4oGN89MU), Branch Education | Tidak, hanya Inggris | `prosesor`, mulai 02.15 |
| [How does Google design its data centers?](https://www.youtube.com/watch?v=9IZ4qPAL-vA), Google Cloud Tech, 3 menit | Tidak, hanya Inggris | `pusat-data`, `pendingin` |
| [AI Is Dangerous, but Not for the Reasons You Think](https://www.youtube.com/watch?v=eXdVDhOGqoE), Sasha Luccioni, TED | Ya | Pembuka Jejak Lingkungan AI |

| Paper | Lisensi di arXiv | Gambar boleh dipakai |
| --- | --- | --- |
| [Luccioni dkk. 2024](https://arxiv.org/abs/2311.16863) | CC BY-SA 4.0 | Ya |
| [Google 2025](https://arxiv.org/abs/2508.15734) | CC BY 4.0 | Ya |
| [Jegham dkk. 2025](https://arxiv.org/abs/2505.09598) | CC BY 4.0 | Ya |
| [From Words to Watts](https://arxiv.org/abs/2310.03003) | CC BY 4.0 | Ya |
| [Efisiensi inferensi LLM](https://arxiv.org/abs/2504.17674) | CC BY 4.0 | Ya |
| [Attention Is All You Need](https://arxiv.org/abs/1706.03762), [Li dkk.](https://arxiv.org/abs/2304.03271), [arXiv 2512.01644](https://arxiv.org/abs/2512.01644) | Lisensi arXiv | Tidak, gambar ulang datanya |
