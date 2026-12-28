import assert from 'node:assert/strict';
import test from 'node:test';
import { courses, featuredCourses } from '../src/content/courses.js';
import { renderCourse } from '../src/build/course-reader.js';
import { renderContent } from '../src/build/content.js';

test('the published course has static bilingual chapters and an activity link', () => {
  const course = courses.find(item => item.id === 'perjalanan-ai');
  const html = renderCourse(course);
  assert.match(html, /course-infrastruktur-ai\.html\?lang=id#perjalanan/);
  assert.match(html, /course-infrastruktur-ai\.html\?lang=en#perjalanan/);
  assert.match(html, /course-infrastruktur-ai\.html\?lang=zh-CN#perjalanan/);
  assert.match(renderContent('courses'), /href="\.\/course-perjalanan-ai\.html\?from=catalog#perjalanan"/);
});

test('all six courses render every chapter in three languages and link to the planned activities', () => {
  const targets = [
    'course-infrastruktur-ai.html?lang=id#perjalanan', 'susun-prompt.html?', '#eksperimen-energi',
    '#eksperimen-karbon-air', 'course-memilih-alat.html?lang=id#alat', 'from=course',
  ];
  assert.equal(courses.length, targets.length);
  for (const [index, course] of courses.entries()) {
    const html = renderCourse(course);
    assert.ok(html.includes(targets[index]), course.id);
    for (const chapter of course.chapters) {
      for (const suffix of ['', '-en', '-zh-CN']) {
        assert.match(html, new RegExp('id="' + chapter.id + suffix + '"'));
      }
      for (const title of chapter.title) assert.ok(title, course.id + '/' + chapter.id);
    }
  }
});

test('the featured courses open by course and render localized inline activities and sources', () => {
  assert.equal(featuredCourses.length, 3);
  const catalogue = renderContent('featured-courses');
  for (const course of featuredCourses) {
    assert.ok(catalogue.includes('./' + course.route + '.html'));
    const html = renderCourse(course);
    for (const locale of ['id', 'en', 'zh-CN']) {
      assert.ok(html.includes('data-course-language="' + locale + '"'));
      for (const chapter of course.chapters) {
        assert.ok(html.includes('id="' + chapter.id + (locale === 'id' ? '' : '-' + locale) + '"'));
      }
    }
    assert.match(html, /data-course-start/);
    assert.match(html, /data-lesson-check/);
    assert.match(html, /data-lesson-next/);
    assert.match(html, /<figcaption>/);
  }
});
