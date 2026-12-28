import { jsx, jsxs } from 'react/jsx-runtime';
import { articles } from '../content/articles.js';
import { references } from '../content/references.js';
import { translate } from '../i18n/index.js';

const readings = {
  'memahami-ai': {
    inferensi: { article: 'pelatihan-inferensi', source: 'luccioni' },
  },
  'infrastruktur-ai': {
    perjalanan: { article: 'energi-pusat-data', source: 'iea' },
    pendingin: { article: 'jejak-air', source: 'shumba' },
  },
  'jejak-lingkungan-ai': {
    energi: { article: 'energi-pusat-data' },
    tugas: { source: 'luccioni' },
    karbon: { article: 'jejak-karbon' },
    air: { article: 'jejak-air', source: 'water' },
    siklus: { article: 'pelatihan-inferensi' },
    prompt: { source: 'gemini' },
    klaim: { source: 'iea' },
    kalkulator: { source: 'proposal' },
  },
  'memilih-alat': {
    model: { source: 'luccioni' },
  },
  'ai-efisien': {
    konteks: { article: 'prompt-bijak' },
  },
  'kebiasaan-berkelanjutan': {
    pengulangan: { article: 'prompt-bijak' },
  },
  'ai-untuk-keberlanjutan': {
    tantangan: { article: 'air-dan-lokasi', source: 'aqueduct' },
  },
};

export function lessonReading(course, chapter, locale) {
  const entry = readings[course]?.[chapter];
  if (!entry) return null;
  const t = text => translate(text, locale);
  const [read, open] = {
    id: ['Baca artikel', 'Buka sumber asli'],
    en: ['Read article', 'Open original source'],
    'zh-CN': ['阅读文章', '查看原文'],
  }[locale];
  const article = articles.find(item => item.id === entry.article);
  const ref = references.find(item => item.id === entry.source);
  if ((entry.article && !article) || (entry.source && !ref)) throw Error('Missing reading for '+chapter);
  return jsxs('div', { className: 'lesson-reading', children: [
    article && jsxs('details', { 'data-reading': article.id, children: [
      jsx('summary', { children: read+' · '+t(article.title) }),
      ...article.paragraphs.map((text,i) => jsx('p', { children: t(text) }, i)),
      jsx('strong', { children: t(article.takeaway) }),
    ] }),
    ref && jsxs('details', { 'data-source': ref.id, children: [
      jsx('summary', { children: t(ref.kind)+' · '+t(ref.title) }),
      jsx('small', { children: ref.author+' · '+ref.year }),
      jsx('p', { children: t(ref.summary) }),
      jsx('p', { children: t(ref.limitation) }),
      jsx('a', { href: ref.url, target: '_blank', rel: 'noopener noreferrer', children: open }),
    ] }),
  ] });
}
