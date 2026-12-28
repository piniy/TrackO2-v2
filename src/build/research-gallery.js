import references from '../science/scientific-references.json' with { type: 'json' };

import { topicFor } from '../content/publication-topic.js';

const escape = value => String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

export function researchGallery() {
  const cards = references.map((reference, index) => {
    const topic = topicFor(reference);
    const [venue, kind] = reference.type.split(' · ');
    const type = kind ? `${escape(venue)} · <span>${escape(kind)}</span>` : `<span>${escape(venue)}</span>`;
    return `<article class="research-card" x-show="matches('paper-${index}')" data-topic="${topic}">
      <div class="research-card-top"><span class="research-number">${String(index + 1).padStart(2, '0')}</span><span class="research-topic">${{ energi: 'Energi', karbon: 'Karbon', air: 'Air', metode: 'Metode' }[topic]}</span></div>
      <div class="research-card-meta">${escape(reference.author)} · ${escape(reference.year ?? '—')} · ${type}</div>
      <h3>${escape(reference.title)}</h3><p>${escape(reference.relevance)}</p>
      <a href="${escape(reference.url)}" target="_blank" rel="noopener noreferrer">Baca publikasi <span aria-hidden="true">↗</span><span class="sr-only"> (tab baru)</span></a>
    </article>`;
  }).join('');
  return `<section id="sumber-penelitian" x-show="count('research')" aria-labelledby="research-title">
    <h2 id="research-title" data-i18n-ignore x-text="label('research')">Riset</h2>
    <div class="research-grid">${cards}</div>
    <p class="research-footnote">Judul publikasi ditampilkan sesuai judul aslinya. Tautan membuka sumber penerbit atau repositori penelitian.</p>
  </section>`;
}
