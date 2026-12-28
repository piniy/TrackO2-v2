import test from 'node:test';
import assert from 'node:assert/strict';
import { footprint, learningPath } from '../src/content/courses.js';
import { renderCourse } from '../src/build/course-reader.js';
import { references } from '../src/content/references.js';
import { translate } from '../src/i18n/index.js';
import { imageScenario } from '../src/features/image-trial.js';
import { parseCalculatorHandoff } from '../src/features/calculator-handoff.js';
import { articles } from '../src/content/articles.js';

test('footprint lessons include contextual readings, source limits and an inline trial in each language', () => {
  const html = renderCourse(footprint);
  for (const lang of ['id','en','zh-CN']) {
    const chapter = id => html.split('id="'+id+(lang==='id'?'':'-'+lang)+'" tabindex="-1" data-chapter="'+id+'"')[1]?.split('</section>')[0] ?? '';
    assert.ok(chapter('karbon').includes('data-reading="jejak-karbon"'),lang);
    for (const [id, ref] of [['air','water'],['tugas','luccioni'],['kalkulator','proposal']]) {
      const source = references.find(item => item.id === ref);
      assert.ok(chapter(id).includes(source.url),ref);
      assert.ok(chapter(id).includes(translate(source.limitation,lang).replaceAll('&','&amp;')),lang);
    }
    assert.match(chapter('kalkulator'), /data-image-trial/);
    assert.match(chapter('kalkulator'), /image=5/);
    assert.match(chapter('kalkulator'), /image=1&amp;/);
  }
});

test('trial count, localised estimate and full calculator agree', () => {
  for (const [locale, result] of [['id','18,00'],['en','18.00'],['zh-CN','18.00']]) {
    const scenario = imageScenario(4, locale);
    const url = new URL(scenario.href, 'https://example.org');
    assert.equal(url.searchParams.get('lang'), locale);
    assert.equal(parseCalculatorHandoff(url.search).image, 4);
    assert.equal(scenario.result, result+' g CO₂e');
  }
});

test('each remaining course offers relevant optional reading in the intended chapter', () => {
  const cases = [
    [1,'inferensi','pelatihan-inferensi','luccioni'],
    [2,'perjalanan','energi-pusat-data','iea'],
    [2,'pendingin','jejak-air','shumba'],
    [4,'model',null,'luccioni'],
    [5,'konteks','prompt-bijak'],
    [6,'pengulangan','prompt-bijak'],
    [7,'tantangan','air-dan-lokasi','aqueduct'],
  ];
  for (const [number, chapter, articleId, sourceId] of cases) {
    const html = renderCourse(learningPath[number-1]);
    for (const locale of ['id','en','zh-CN']) {
      const slug = chapter + (locale === 'id' ? '' : '-'+locale);
      const section = html.split('<section id="'+slug+'"')[1].split('</section>')[0];
      assert.ok(section.includes('class="lesson-reading"'),slug);
      if (articleId) {
        const article = articles.find(item => item.id === articleId);
        assert.ok(section.includes('data-reading="'+articleId+'"'),slug);
        assert.ok(section.includes(translate(article.takeaway,locale)),slug);
      }
      if (sourceId) {
        const source = references.find(item => item.id === sourceId);
        assert.ok(section.includes('data-source="'+sourceId+'"'),slug);
        assert.ok(section.includes(source.url),slug);
      }
    }
  }
});
