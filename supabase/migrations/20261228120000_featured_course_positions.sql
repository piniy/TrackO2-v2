insert into public.education_positions (lesson_id, version, position) values
  ('kapan-perlu-ai/pilih-cara', 1, 'pilih-cara'),
  ('kapan-perlu-ai/setelah-kirim', 1, 'setelah-kirim'),
  ('kapan-perlu-ai/cek-hasil', 1, 'cek-hasil'),
  ('berapa-jejaknya/listrik-dan-emisi', 1, 'listrik-dan-emisi'),
  ('berapa-jejaknya/energi-per-tugas', 1, 'energi-per-tugas'),
  ('berapa-jejaknya/dua-jalur-air', 1, 'dua-jalur-air'),
  ('berapa-jejaknya/skala-estimasi', 1, 'skala-estimasi'),
  ('pakai-ai-bijak/beri-konteks', 1, 'beri-konteks'),
  ('pakai-ai-bijak/susun-instruksi', 1, 'susun-instruksi'),
  ('pakai-ai-bijak/periksa-klaim', 1, 'periksa-klaim'),
  ('pakai-ai-bijak/uji-kebiasaan', 1, 'uji-kebiasaan')
on conflict do nothing;
