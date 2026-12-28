import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-700.css';
import '../styles/interface.css';
import './course-reader.css';
import { createReadingTracker } from '../services/education-progress.js';
import { lessonAuthHref } from '../features/lesson-return.js';
import { initCourseActivities } from '../features/course-activities.js';

const reader = document.querySelector('[data-course-id]');
const views = [...reader.querySelectorAll('[data-course-language]')];
const buttons = [...reader.querySelectorAll('[data-course-switch]')];
const params = new URLSearchParams(location.search);
const requestedLanguage = params.get('lang');
const language = ['en', 'zh-CN'].includes(requestedLanguage) ? requestedLanguage : 'id';
const catalogueQuery = params.get('course-query');
const courseId = reader.dataset.courseId;
const featured = Boolean(reader.querySelector('[data-course-start]'));
const trackReading = createReadingTracker(featured ? applyResume : undefined);
const smallScreen = matchMedia('(max-width: 44rem)');
const chapterLists = reader.querySelectorAll('.course-chapters');

function updateChapterLists() {
  chapterLists.forEach(list => { list.open = !smallScreen.matches; });
}
smallScreen.addEventListener('change', updateChapterLists);
updateChapterLists();

function activeView() {
  return views.find(view => !view.hidden);
}

function linkedChapter() {
  const id = location.hash.slice(1).replace(/-(en|zh-CN)$/, '');
  return [...activeView().querySelectorAll('[data-chapter]')].find(chapter => chapter.dataset.chapter === id);
}

function currentChapter() {
  const chapters = [...activeView().querySelectorAll('[data-chapter]')];
  const linked = linkedChapter();
  const atPageEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  if (atPageEnd && linked && linked.getBoundingClientRect().top < innerHeight) return linked;
  return chapters.filter(chapter => chapter.getBoundingClientRect().top <= innerHeight / 3).at(-1) ?? chapters[0];
}

function markChapter(selected = currentChapter()) {
  const chapter = selected?.dataset.chapter;
  if (!chapter) return;
  activeView().querySelectorAll('[data-chapter-link]').forEach(link => {
    if (link.dataset.chapterLink === chapter) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  if (!featured || location.hash || scrollY > 120) trackReading(courseId + '/' + chapter, chapter);
}

const rememberChapter = () => markChapter();

function showLanguage(locale) {
  for (const view of views) view.hidden = view.dataset.courseLanguage !== locale;
  for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.courseSwitch === locale));
  document.documentElement.lang = locale;
  document.title = activeView().querySelector('h1').textContent + ' — TraCkO₂';
}

function jumpTo(chapter) {
  const target = [...activeView().querySelectorAll('[data-chapter]')].find(item => item.dataset.chapter === chapter);
  if (target) target.scrollIntoView({ behavior: 'instant' });
}

function applyResume(saved) {
  if (saved?.version !== 1 || saved.lessonId !== courseId + '/' + saved.position) return;
  for (const view of views) {
    const target = [...view.querySelectorAll('[data-chapter]')].find(chapter => chapter.dataset.chapter === saved.position);
    if (!target) continue;
    const resume = view.querySelector('[data-course-start]');
    resume.href = '#' + target.id;
    resume.textContent = resume.dataset.courseResume;
  }
}

for (const view of views) {
  const back = new URL('./edukasi.html', location.href);
  back.searchParams.set('lang', view.dataset.courseLanguage);
  if (catalogueQuery) back.searchParams.set('course-query', catalogueQuery);
  back.hash = 'course';
  view.querySelector('[data-course-back]').href = back;
  for (const link of view.querySelectorAll('[data-course-account]')) {
    const accountLink = () => lessonAuthHref(
      location.pathname + location.search + location.hash,
      view.dataset.courseLanguage,
      link.dataset.courseAccount,
    );
    link.href = accountLink();
    link.addEventListener('pointerdown', () => { link.href = accountLink(); });
    link.addEventListener('focus', () => { link.href = accountLink(); });
  }
}

reader.querySelector('.course-languages').hidden = false;
showLanguage(language);
const copyActivityState = initCourseActivities(reader);
requestAnimationFrame(() => {
  const linked = linkedChapter();
  if (linked) jumpTo(linked.dataset.chapter);
  markChapter(linked);
});
window.addEventListener('hashchange', () => markChapter(linkedChapter()));
for (const button of buttons) button.addEventListener('click', () => {
  const chapter = (linkedChapter() ?? currentChapter())?.dataset.chapter;
  const locale = button.dataset.courseSwitch;
  const previous = activeView();
  showLanguage(locale);
  copyActivityState(previous, activeView());
  const url = new URL(location.href);
  url.searchParams.set('lang', locale);
  url.hash = chapter ? chapter + (locale === 'id' ? '' : '-' + locale) : '';
  history.replaceState(null, '', url);
  jumpTo(chapter);
  markChapter(linkedChapter());
});
window.addEventListener('pagehide', rememberChapter);
window.addEventListener('scrollend', rememberChapter, { passive: true });
document.documentElement.classList.add('js-ready');
requestAnimationFrame(() => document.dispatchEvent(new Event('tracko2:ready')));
