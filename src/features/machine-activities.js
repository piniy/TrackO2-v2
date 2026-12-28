import { fitBirds, scenes, runPipeline, predicted, trained } from './inference-lab.js';

export function recover({ m, stage, make, t, row, button, illuminate, calls, train }) {
  const r = runPipeline(m);
  const names = {
    upload: t('Kirim ulang', 'Retry upload', '重新上传'),
    model: t('Transkripsi', 'Transcribe', '转录'),
    return: t('Kirim hasil', 'Deliver transcript', '发送转录'),
    train,
  };
  const clip = t('Klip', 'Clip', '音频');
  const failed = t('Unggahan gagal', 'Upload failed', '上传失败');
  illuminate([0, 1, 2, 3].slice(0, r.steps.length + 1));
  row(clip + ' 1', t('Audio → Transkrip ✓', 'Audio → Transcript ✓', '音频 → 转录 ✓'));
  row(clip + ' 2', failed);
  if (r.steps.length) row(clip + ' 2 ↻', r.steps.map((k) => names[k]).join(' → '));
  row(calls, r.calls);
  if (r.done) {
    const events = {
      first: clip + ' 1 · ' + names.model,
      failed: clip + ' 2 · ' + failed,
      second: clip + ' 2 · ' + names.model,
    };
    stage.append(
      make(
        'strong',
        t(
          'Tandai semua peristiwa inferensi.',
          'Mark every event that used the model.',
          '标记所有用到模型的事件。',
        ),
      ),
    );
    for (const [key, title] of Object.entries(events))
      button(key, title).setAttribute('aria-pressed', String(r.marks.has(key)));
    button('audit', t('Periksa log', 'Audit log', '检查日志'));
    if (r.passed)
      return [
        true,
        t(
          'Setiap klip baru perlu diproses. Unggahan gagal tidak mencapai model.',
          'Each new clip needed processing. The failed upload never reached the model.',
          '每段新音频都需要处理。上传失败时模型未运行。',
        ),
      ];
    if (m.at(-1) === 'audit')
      return [
        false,
        r.marks.has('failed')
          ? t(
              'Apakah data sudah tiba saat unggahan gagal?',
              'Did the failed upload reach the model?',
              '上传失败时模型收到数据了吗？',
            )
          : t(
              'Telusuri kedua transkrip sampai ke audionya.',
              'Trace both transcripts back to their audio.',
              '从两份转录追溯到各自的音频。',
            ),
      ];
    return [false, ''];
  }
  for (const key of ['return', 'train', 'model', 'upload']) button(key, names[key], r.steps.includes(key));
  if (r.steps.length) button('undo', t('Urungkan', 'Undo', '撤销'));
  const tips = {
    upload: t(
      'Klip masih di perangkat. Kirim ulang audionya.',
      'The clip is still on the device. Retry the upload.',
      '音频还在设备上，请重新上传。',
    ),
    model: t(
      'Audio sudah tiba. Buat transkripnya.',
      'Audio arrived. Create the transcript.',
      '音频已到达，请转录。',
    ),
    return: t(
      'Transkrip tertahan di server. Kirim hasilnya.',
      'The transcript is on the server. Deliver it.',
      '转录还在服务器上，请发送结果。',
    ),
  };
  return [
    false,
    (m.at(-1) === 'train'
      ? t('Model sudah tersedia. ', 'The model is already trained. ', '已有模型。')
      : '') + (m.length ? tips[r.missing] : ''),
  ];
}

export function classify({ m, stage, make, t, row, button, flow, train }) {
  const bird = t('Burung', 'Bird', '鸟'),
    empty = t('Tanpa burung', 'No bird', '无鸟');
  const names = {
    perched: t('Burung di pohon', 'Bird in tree', '树上的鸟'),
    sky: t('Langit kosong', 'Empty sky', '天空'),
    skyBird: t('Burung terbang', 'Flying bird', '飞鸟'),
    bareTree: t('Pohon kosong', 'Empty tree', '空树'),
  };
  function scene(key, caption) {
    const tile = make('div');
    tile.className = 'bird-scene';
    const picture = make('div');
    picture.setAttribute('aria-hidden', 'true');
    const { tree, beak } = scenes[key];
    for (const j of [tree ? 0 : 2, ...(beak ? [1] : [])])
      picture.append(flow.children[j].firstElementChild.cloneNode(true));
    tile.append(picture, make('strong', names[key]), make('span', caption));
    return tile;
  }
  const gallery = make('div');
  gallery.className = 'bird-gallery';
  const tested = m.includes('test');
  const extra = [];
  let current = null;
  for (const action of m) {
    if (action in scenes) current = action;
    if (current && ['yes', 'no'].includes(action)) {
      const prev = extra.findIndex(([key]) => key === current);
      if (prev >= 0) extra.splice(prev, 1);
      extra.push([current, action === 'yes']);
      current = null;
    }
  }
  const model = fitBirds(extra);
  const feature = model.feature === 'tree' ? t('Pohon', 'Tree', '树') : t('Paruh', 'Beak', '鸟喙');
  flow.hidden = true;
  const score = t('Contoh cocok', 'Training matches', '训练匹配');
  const pair = ['skyBird', 'bareTree'];
  if (!tested) {
    gallery.append(scene('perched', bird), scene('sky', empty));
    stage.append(gallery);
    row(score, t('Pohon 2/2 · Paruh 2/2', 'Tree 2/2 · Beak 2/2', '树 2/2 · 鸟喙 2/2'));
    button('test', t('Uji dua gambar baru', 'Test two new scenes', '测试两个新场景'));
    return [
      false,
      t(
        'Aturan pohon dan paruh sama akurat. Jika seri, simulasi memilih pohon.',
        'Tree and beak both fit. This simulation breaks ties in favour of trees.',
        '树和鸟喙都符合。平局时模拟会选树。',
      ),
    ];
  }
  if (current) {
    stage.append(scene(current, t('Contoh latihan baru', 'New training example', '新训练样本')));
    button('yes', bird);
    button('no', empty);
    return [false, t('Beri label sesuai isi gambar.', 'Label what you see.', '给场景标注。')];
  }
  const fitted = m.at(-1) === 'fit';
  const active = fitted ? model.feature : 'tree';
  for (const key of pair) {
    const guess = scenes[key][active];
    gallery.append(
      scene(
        key,
        t('Prediksi', 'Prediction', '预测') +
          ' · ' +
          (guess ? bird : empty) +
          (guess === scenes[key].beak ? ' ✓' : ' ×'),
      ),
    );
  }
  stage.append(gallery);
  if (fitted || !extra.length) {
    if (fitted) {
      row(
        score,
        t('Pohon', 'Tree', '树') +
          ' ' +
          model.tree +
          '/' +
          model.total +
          ' · ' +
          t('Paruh', 'Beak', '鸟喙') +
          ' ' +
          model.beak +
          '/' +
          model.total,
      );
    }
    row(t('Aturan', 'Rule', '规则'), feature);
    row(t('Benar pada uji', 'Test matches', '测试匹配'), active === 'tree' ? '0 / 2' : '0 / 2 → 2 / 2');
  }
  if (extra.length && !fitted) {
    const [key, label] = extra.at(-1);
    row(names[key], label ? bird : empty);
    button('fit', train);
    return [
      false,
      t(
        'Prediksi di atas masih memakai model lama.',
        'Predictions above still use the old model.',
        '上方仍是旧模型的预测。',
      ),
    ];
  }
  if (active === 'beak')
    return [
      true,
      t(
        'Paruh memisahkan dua kasus ini. Dua gambar belum membuktikan akurasi di alam.',
        'The beak separates these cases. Two scenes cannot establish accuracy in the wild.',
        '鸟喙能区分这两个场景，但不足以证明实际准确率。',
      ),
    ];
  for (const key of pair) button(key, names[key]);
  return [
    false,
    fitted
      ? t(
          'Periksa label. Pilih contoh lain atau ubah label.',
          'Check the label and try again.',
          '检查标注再试一次。',
        )
      : t(
          'Pilih contoh latihan lain dengan latar serupa.',
          'Choose a new training example with a similar background.',
          '选择背景相似的新训练样本。',
        ),
  ];
}

export function forecast({ m, t, button, bars, row, labels }) {
  const last = m.at(-1);
  const pick = (key) => labels.slice(2).forEach((word, j) => button(key + j, word));
  if (!m.length) {
    pick('');
    return [false, labels[0]];
  }
  const wind = m.includes('wind'),
    clue = m.includes('clue');
  row(t('Tebakan awal', 'First guess', '初次预测'), labels[Number(m[0]) + 2]);
  if (wind) {
    row(
      t('Konteks baru', 'New context', '新情境'),
      t('Hijau, tertiup angin', 'Green, rustling in the wind', '绿油油，随风沙沙响'),
    );
    pick('pick');
    if (predicted(m)) {
      bars(labels.slice(2), [10, 75, 15], '%');
      return [
        true,
        t(
          'Petunjuk mengubah peluang. Prediksi tetap perlu bukti.',
          'Context shifts the odds. Predictions still need evidence.',
          '上下文改变概率，预测仍需证据。',
        ),
      ];
    }
    return [
      false,
      last === 'wind'
        ? t('Prediksi kandidat teratas.', 'Predict the new leader.', '预测最可能的词。')
        : t(
            'Apa yang berdesir saat angin bertiup?',
            'What rustles when the wind blows?',
            '什么会在风里沙沙作响？',
          ),
    ];
  }
  row(t('Konteks', 'Context', '情境'), labels[clue ? 1 : 0]);
  bars(labels.slice(2), clue ? [80, 5, 15] : [35, 40, 25], '%');
  button(
    clue ? 'wind' : 'clue',
    clue ? t('Coba konteks baru', 'Try a new context', '尝试新情境') : labels[1],
  );
  return [
    false,
    clue
      ? t(
          'Kicau menaikkan peluang burung dari 35% ke 80%.',
          'Chirping raised bird from 35% to 80%.',
          '鸟鸣使鸟的概率从 35% 提高到 80%。',
        )
      : t('Daun tertinggi, 40%.', 'Leaf leads at 40%.', '叶子最高，40%。'),
  ];
}

export function timeline({ m, t, row, button, illuminate, train, calls }) {
  const saved = m.includes('train'),
    v2 = m.includes('update');
  const count = m.filter((k) => k === 'run').length;
  const done = trained(m);
  illuminate(saved ? [0, 1, 2, 3].slice(0, count + 1) : []);
  row(t('Model tersimpan', 'Saved model', '已存模型'), v2 ? 'v2' : saved ? 'v1' : '—');
  row(calls, count);
  if (count)
    row(
      'v1',
      t('Foto', 'Photos', '照片') +
        ' · ' +
        Array.from({ length: Math.min(3, count) }, (_, j) => j + 1).join(', '),
    );
  if (done) {
    row('v2', t('Foto 4', 'Photo 4', '照片 4'));
    return [
      true,
      t(
        'Label baru memperbarui model. Foto keempat memakai versi baru.',
        'New labels updated the model. Photo four used the new version.',
        '新标注更新了模型，第四张照片使用了新版本。',
      ),
    ];
  }
  const update = count === 3 && !v2;
  button(
    !saved ? 'train' : update ? 'update' : 'unneeded',
    saved ? t('Latih ulang', 'Retrain', '重新训练') : train,
  );
  button(
    !saved || update ? 'blocked' : 'run',
    t('Proses foto', 'Process photo', '处理照片') + ' ' + (count + 1),
  );
  if (update)
    return [
      false,
      t(
        'Ada contoh berlabel baru. Masukkan pelajaran baru ini ke model sebelum foto keempat.',
        'New labelled examples arrived. Incorporate them into the model before photo four.',
        '有新的标注样本。请先更新模型，再处理第四张照片。',
      ),
    ];
  if (m.at(-1) === 'unneeded')
    return [
      false,
      t(
        'Tidak ada label baru. Gunakan model tersimpan.',
        'No new labels. Use the saved model.',
        '没有新标注，请使用已存模型。',
      ),
    ];
  return [
    false,
    saved
      ? t(
          'Foto baru dapat diproses dengan model ini.',
          'This model can process a new photo.',
          '此模型可处理新照片。',
        )
      : t('Belum ada model tersimpan.', 'No model saved yet.', '还没有模型。'),
  ];
}
