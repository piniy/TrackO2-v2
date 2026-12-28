import { createControl } from '../lib/controls.js';
import { energy, imageEnergy, headline, crosses } from './inference-lab.js';
import { classify, forecast, timeline, recover } from './machine-activities.js';
const activities = { patterns: classify, pipeline: recover, prediction: forecast, training: timeline };
const examples = {
  tokens: [
    ['Kamus A', 'Kamus B', 'token', ['Burung', '␣terbang', '.'], ['Bu', 'rung', '␣ter', 'bang', '.']],
    ['Dictionary A', 'Dictionary B', 'tokens', ['Birds', '␣fly', '.'], ['Bird', 's', '␣f', 'ly', '.']],
    ['词典 A', '词典 B', '个词元', ['小鸟', '飞翔', '。'], ['小', '鸟', '飞', '翔', '。']],
  ],
  prediction: [
    ['Tanpa petunjuk', 'Terdengar kicau', 'Burung', 'Daun', 'Sarang'],
    ['No clue', 'Chirping nearby', 'Bird', 'Leaf', 'Nest'],
    ['没有提示', '听到鸟鸣', '鸟', '叶子', '鸟巢'],
  ],
};

export function setupExamples(root, award) {
  const groups = new Map();
  for (const box of root.querySelectorAll('[data-example]')) {
    const type = box.dataset.example;
    if (!groups.has(type)) groups.set(type, []);
    groups.get(type).push(box);
  }
  for (const [type, boxes] of groups) {
    let state = { moves: [] };
    const renderers = boxes.map((box) =>
      createLab(
        box,
        type,
        () => state,
        (action) => {
          const focus = document.activeElement?.dataset.action;
          if (action === 'reset') state = { moves: [] };
          else if (action === 'undo' && type !== 'pipeline') state.moves.pop();
          else state.moves.push(action);
          for (const render of renderers) render();
          if (state.solved) award(box);
          const buttons = [...box.querySelectorAll('button:not(:disabled)')];
          if (focus)
            (buttons.find((b) => b.dataset.action === focus) ?? buttons[0])?.focus({ preventScroll: true });
        },
      ),
    );
    for (const render of renderers) render();
  }
}

function createLab(box, type, read, move) {
  const lang = box.closest('[lang]').lang;
  const i = ['id', 'en', 'zh-CN'].indexOf(lang);
  const t = (...words) => words[i];
  const labels = examples[type]?.[i];
  const flow = box.querySelector('.machine-flow');
  function illuminate(active) {
    Array.from(flow.children).forEach((node, index) => node.classList.toggle('lit', active.includes(index)));
  }
  const make = (tag, text = '') => {
    const el = document.createElement(tag);
    el.textContent = text;
    return el;
  };
  const stage = make('div'),
    controls = make('div'),
    status = make('div');
  stage.className = 'machine-stage';
  controls.className = 'machine-controls';
  status.setAttribute('role', 'status');
  box.append(stage, controls, status);
  function button(key, text, disabled = false) {
    const b = createControl('button', 'choice');
    b.type = 'button';
    b.dataset.action = key;
    b.textContent = text;
    b.disabled = disabled;
    b.onclick = () => move(key);
    controls.append(b);
    return b;
  }
  function row(label, value) {
    const p = make('p');
    p.append(make('span', label), make('strong', value));
    stage.append(p);
  }
  function bars(names, values, unit) {
    const list = make('ol');
    list.className = 'lesson-chart-rows';
    const max = unit === '%' ? 100 : Math.max(...values);
    values.forEach((v, j) => {
      const line = make('li'),
        heading = make('div'),
        track = make('div'),
        fill = make('span');
      heading.append(
        make('span', names[j]),
        make('strong', v.toLocaleString(lang, { maximumFractionDigits: 3 }) + unit),
      );
      track.className = 'lesson-chart-track';
      fill.style.width = (v / max) * 100 + '%';
      track.append(fill);
      line.append(heading, track);
      list.append(line);
    });
    stage.append(list);
  }
  return () => {
    const s = read(),
      m = s.moves,
      last = m.at(-1),
      has = (k) => m.includes(k);
    stage.replaceChildren();
    controls.replaceChildren();
    let hint = '',
      done = false;
    const calls = t('Inferensi', 'Inferences', '推理次数');
    const train = t('Latih model', 'Train model', '训练模型');
    const photos = t('18 foto', '18 photos', '18 张照片');
    const birds = t('18 burung', '18 birds', '18 只鸟');
    if (activities[type]) {
      [done, hint] = activities[type]({
        m,
        stage,
        make,
        t,
        row,
        button,
        illuminate,
        calls,
        train,
        flow,
        bars,
        labels,
      });
    } else if (type === 'send') {
      illuminate(m.length ? [0, 1, 2, 3] : [0]);
      const edit = t('Edit sendiri', 'Edit locally', '本地编辑'),
        redo = t('Buat ulang', 'Regenerate', '重新生成');
      stage.append(
        make(
          'strong',
          t(
            'Perangkat → Jaringan → Server → Perangkat',
            'Device → Network → Server → Device',
            '设备 → 网络 → 服务器 → 设备',
          ),
        ),
      );
      stage.append(
        make(
          'span',
          t(
            'Redaksi · Buat judul dari 18 foto yang ditandai dari 60 foto.',
            'Editor · Write a headline about 18 flagged photos out of 60.',
            '编辑 · 为60张照片中被标记的18张写一个标题。',
          ),
        ),
      );
      if (!m.length) button('send', t('Kirim', 'Send', '发送'));
      else {
        const count = (n) => t(n + ' inferensi', n + ' inference' + (n === 1 ? '' : 's'), n + ' 次推理');
        row(
          t('Draf awal', 'First draft', '初稿'),
          t('18 burung ditemukan!', '18 birds spotted!', '发现18只鸟！') + ' · ' + count(1),
        );
        if (has('fix')) row(edit, photos + ' · ' + count(1));
        if (has('redo'))
          row(
            redo,
            t('Kamera menandai 18 dari 60 foto', 'Camera flags 18 of 60 photos', '相机标记了60张中的18张') +
              ' · ' +
              count(2),
          );
        if (last === 'edit' || last === 'wrong') {
          button('wrong', birds);
          button('fix', photos);
        } else {
          button('edit', edit, has('fix'));
          button('redo', redo, has('redo'));
        }
        hint =
          last === 'wrong'
            ? t(
                'Burung yang sama bisa difoto dua kali.',
                'One bird can appear twice.',
                '同一只鸟可能出现两次。',
              )
            : t(
                'Bandingkan jumlah inferensi dari draf yang sama.',
                'Compare inference counts from the same draft.',
                '比较从同一初稿出发的推理次数。',
              );
        done = has('fix') && has('redo');
        if (done)
          hint = t(
            'Hanya pembuatan ulang memanggil model lagi. Jumlah panggilan belum menentukan Wh.',
            'Only regeneration called the model again. Counts alone cannot tell us Wh.',
            '只有重新生成再次调用模型。次数不能确定耗电量。',
          );
      }
    } else if (type === 'editor' || type === 'tokens') {
      const tokens = type === 'tokens';
      const pieces = tokens
        ? labels[4]
        : t(
            ['3 Mei', '12', 'pengamatan', 'spesies'],
            ['May 3', '12', 'sightings', 'species'],
            ['5月3日', '12', '次观察', '个物种'],
          );
      const expected = tokens ? 5 : 3;
      const used = tokens ? [] : m.map(Number);
      if (tokens) for (const key of m) if (Number(key) === used.length) used.push(Number(key));
      if (tokens) row(labels[0], labels[3].join(' | '));
      const line = make('div');
      for (let j = 0; j < expected; j++) line.append(make('code', pieces[used[j]] ?? '…'));
      stage.append(line);
      (tokens ? [3, 1, 4, 0, 2] : [3, 1, 0, 2]).forEach((j) =>
        button(String(j), pieces[j], used.includes(j) || used.length === expected),
      );
      if (!tokens && used.length) button('undo', t('Urungkan', 'Undo', '撤销'));
      done = tokens ? used.length === expected : headline(m);
      if (tokens && typeof Intl.Segmenter === 'function') {
        const lab = make('details'),
          input = createControl('input'),
          output = make('div');
        const label = make('label', t('Teks percobaan', 'Sample text', '示例文本'));
        input.maxLength = 100;
        input.value = s.sample ?? labels[3].join('').replaceAll('␣', ' ');
        label.append(input);
        output.setAttribute('role', 'status');
        function split() {
          output.replaceChildren();
          for (const granularity of ['word', 'grapheme']) {
            const parts = Array.from(
              new Intl.Segmenter(lang, { granularity }).segment(input.value),
              (part) => part.segment,
            );
            output.append(
              make(
                'strong',
                (granularity === 'word'
                  ? t('Segmen kata', 'Word segments', '词段')
                  : t('Karakter', 'Characters', '字符')) +
                  ' · ' +
                  parts.length,
              ),
            );
            const line = make('div');
            for (const part of parts) line.append(make('code', part.replaceAll(' ', '␣')));
            output.append(line);
          }
        }
        input.oninput = () => {
          s.sample = input.value;
          split();
        };
        split();
        lab.append(
          make('summary', t('Coba teks sendiri', 'Try your own text', '尝试自己的文本')),
          label,
          output,
          make(
            'small',
            t(
              'Termasuk spasi dan tanda baca. Ini segmentasi peramban, bukan jumlah token model.',
              'Includes spaces and punctuation. Browser segmentation does not measure model tokens.',
              '含空格和标点。浏览器分段不代表模型词元数。',
            ),
          ),
        );
        controls.append(lab);
      }
      if (done)
        hint = tokens
          ? t('3 → 5 token. Teks tetap sama.', '3 → 5 tokens. Same text.', '3 → 5 个词元，文本没变。')
          : t('Jumlah spesies belum diketahui.', 'The species count remains unknown.', '物种数仍未知。');
      else if (!tokens && used.length === 3)
        hint = used.includes(3)
          ? t(
              'Spesies belum dihitung. Urungkan hingga satuannya bisa diganti.',
              'Species were never counted. Undo to replace that unit.',
              '没有统计物种，请撤销并替换单位。',
            )
          : t(
              'Letakkan tanggal di awal atau akhir, lalu pastikan jumlah mendahului satuan.',
              'Place the date first or last and keep the number before the unit.',
              '日期放在开头或末尾，数字在单位前。',
            );
      else if (tokens && m.length && Number(last) !== used.at(-1))
        hint = t(
          'Cocokkan potongan berikutnya dengan teks A.',
          'Match the next piece to A.',
          '对照 A 找下一段。',
        );
    } else if (type === 'energy') {
      const name = t('Teks', 'Text', '文本'),
        images = t('Gambar', 'Images', '图片');
      const range = createControl('input', 'range');
      range.type = 'range';
      range.min = 1;
      range.dataset.volume = 'text';
      range.max = 200;
      range.step = 1;
      range.value = s.volume ?? 1;
      const label = make('label', name + ' · ' + calls);
      label.append(range);
      controls.append(label);
      const imageRange = createControl('input', 'range');
      imageRange.dataset.volume = 'image';
      imageRange.type = 'range';
      imageRange.min = 1;
      imageRange.max = 3;
      imageRange.step = 1;
      imageRange.value = s.images ?? 1;
      const imageLabel = make('label', images + ' · ' + calls);
      imageLabel.append(imageRange);
      controls.append(imageLabel);
      function update() {
        s.volume = Number(range.value);
        s.images = Number(imageRange.value);
        imageRange.setAttribute('aria-valuetext', (s.images * 1000).toLocaleString(lang));
        const n = s.volume * 1000;
        stage.replaceChildren();
        bars(
          [name + ' × ' + n.toLocaleString(lang), images + ' × ' + (s.images * 1000).toLocaleString(lang)],
          [energy(n), imageEnergy * s.images],
          ' kWh',
        );
        range.setAttribute('aria-valuetext', n.toLocaleString(lang));
        return n;
      }
      imageRange.oninput = range.oninput = () => {
        update();
        status.textContent = '';

        for (const peer of box
          .closest('[data-course-id]')
          .querySelectorAll('[data-example="energy"] [data-volume="text"]')) {
          if (peer !== range) {
            peer.value = range.value;
            peer.closest('[data-example]').querySelector('[data-volume="image"]').value = imageRange.value;
            peer.dispatchEvent(new Event('sync-volume'));
          }
        }
      };
      range.addEventListener('sync-volume', () => {
        update();
        status.textContent = '';
      });
      const n = update();
      button('compare', t('Uji batas', 'Test threshold', '验证临界点'));
      if (last === 'compare') {
        done = crosses(n, s.images);
        hint = done
          ? t(
              'Batas pertama tercapai. Ubah jumlah gambar dan bandingkan lagi.',
              'First crossing found. Change the image count and compare again.',
              '已找到首次超过的临界点。可改变图片数量再次比较。',
            )
          : energy(n) <= imageEnergy * s.images
            ? t('Energi teks masih lebih rendah.', 'Text still uses less energy.', '文本耗电仍较少。')
            : t('Coba kurangi jumlah teks.', 'Try fewer text requests.', '试着减少文本请求。');
      }
    }
    s.solved = done;
    button('reset', t('Ulangi', 'Reset', '重置'));
    status.textContent = (done ? t('Berhasil! ', 'Solved! ', '成功！ ') : '') + hint;
  };
}
