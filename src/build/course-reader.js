import { lessonReading } from './lesson-reading.js';
import {Globe, ChevronDown, UserRound} from 'lucide-react';
import { Laptop, Network, Server, FileText, Bird, Trees, CloudSun, AudioLines, Cpu, ArrowLeft, PanelLeft, X } from 'lucide-react';
import { imageScenario } from '../features/image-trial.js';
import { readFileSync } from 'node:fs';
import { evaluateSync } from '@mdx-js/mdx';
import { jsx, jsxs, Fragment } from 'react/jsx-runtime';
import { renderToStaticMarkup } from 'react-dom/server';
import { buildCalculatorUrl } from '../features/calculator-handoff.js';
import { courseActivities } from './course-activities.js';
import { featuredCourses, learningPath } from '../content/courses.js';

const labels = {
  id: { catalog: 'Kembali ke katalog', chapters: 'Daftar bab', activity: 'Buka latihan', login: 'Masuk', register: 'Daftar' },
  en: { catalog: 'Back to catalogue', chapters: 'Chapters', activity: 'Open practice', login: 'Sign in', register: 'Sign up' },
  'zh-CN': { catalog: '返回课程目录', chapters: '章节目录', activity: '开始练习', login: '登录', register: '注册' },
};
const featuredLabels = {
  id: { start: 'Mulai pelajaran pertama', resume: 'Lanjutkan belajar', next: 'Berikutnya', check: 'Periksa jawaban', preview: 'Pratinjau instruksi', compare: 'Uji skenario emisi', scenario: 'Listrik fasilitas', gridNote: 'Faktor jaringan 2024 × listrik fasilitas. Jumlah kWh adalah skenario. Hasil memperkirakan emisi listrik operasional.' },
  en: { start: 'Start the first lesson', resume: 'Continue learning', next: 'Next lesson', check: 'Check answer', preview: 'Instruction preview', compare: 'Try the emissions scenarios', scenario: 'Facility electricity', gridNote: '2024 grid factor × facility electricity. Electricity amounts are scenarios. Results estimate operational electricity emissions.' },
  'zh-CN': { start: '开始第一课', resume: '继续学习', next: '下一课', check: '检查答案', preview: '指令预览', compare: '试验不同排放情景', scenario: '设施用电量', gridNote: '2024 年电网因子 × 设施用电量。用电量为情景假设，结果估算运营用电排放。' },
};
const activities = {
  sequence: './course-infrastruktur-ai.html#perjalanan',
  prompt: './susun-prompt.html',
  energy: './edukasi.html#eksperimen-energi',
  environment: './edukasi.html#eksperimen-karbon-air',
  decision: './course-memilih-alat.html#alat',
  'habit-a': buildCalculatorUrl({ image: 5 }, 'course'),
  'habit-b': buildCalculatorUrl({ image: 1 }, 'course'),
};

function renderLanguage(course, locale) {
  const suffix = locale === 'id' ? '' : '-' + locale;
  const column = ['id', 'en', 'zh-CN'].indexOf(locale);
  const copy = { ...labels[locale], ...featuredLabels[locale] };
  const sequence = course.focused ? learningPath : featuredCourses;
  const nextCourse = course.featured && sequence[sequence.indexOf(course) + 1];
  const path = new URL(`../content/lessons/${course.id}.${locale}.mdx`, import.meta.url);
  const { default: Content } = evaluateSync(readFileSync(path, 'utf8'), { jsx, jsxs, Fragment });
  const seen = [];
  const components = {
    ...courseActivities(locale, copy, suffix),
    Journal() {
      return jsx('div',{'data-journal':'',className:'lesson-chart'});
    },
    Calculator() {
      const factor = imageScenario(1, locale).result;
      const initial = imageScenario(3, locale);
      return jsxs('div', {className:'lesson-chart', children:[
        jsx('ul', {className:'lesson-chart-rows', children:[5,1].map((count,i) => {
          const scenario = imageScenario(count, locale);
          return jsxs('li', {children:[
            jsxs('div', {children:[
              jsx('a', {href:scenario.href, children:'CarbsCulator '+(i?'B':'A')+' · '+count+' '+['gambar',count===1?'image':'images','张图片'][column]}),
              jsx('strong', {children:scenario.result}),
            ]}),
            jsx('div', {className:'lesson-chart-track', children:jsx('span', {style:{width:count*20+'%'}})}),
          ]},count);
        })}),
        jsxs('div', {className:'image-trial', 'data-image-trial':factor, children:[
          jsxs('label', {children:[
            ['Coba jumlah gambar lain','Try another image count','尝试其他图片数量'][column],
            jsx('input', {type:'range',min:1,max:10,defaultValue:3}),
          ]}),
          jsx('output', {children:'3 × '+factor+' = '+initial.result}),
          jsx('a', {href:initial.href, children:['Buka di CarbsCulator','Open in CarbsCulator','在 CarbsCulator 中打开'][column]}),
        ]}),
      ]});
    },
    Lab() {
      return jsx('a',{className:'course-activity ui-action',href:'./inside-data-center.html?from=infrastructure&lang='+locale,
        children:['Buka lab pusat data','Open data center lab','打开数据中心实验室'][column]});
    },
    Experiment({name}) {
      return jsx('div',{className:'lesson-chart','data-experiment':name});
    },
    Example({name}) {
      const diagrams={
        send:[Laptop,Network,Server,FileText],
        pipeline:[AudioLines,Network,Cpu,FileText],
        patterns:[Trees,Bird,CloudSun],
        training:[Cpu,FileText,FileText,FileText],
      };
      const icons=diagrams[name];
      return jsx('div',{className:'lesson-chart','data-example':name,
        children:icons && jsx('div',{className:'machine-flow','aria-hidden':true,
          children:icons.map((Icon,index)=>jsx('span',{children:jsx(Icon,{size:24,strokeWidth:1.7})},index))})});
    },
    Chapter({ id, children }) {
      const index = course.chapters.findIndex(item => item.id === id);
      const chapter = course.chapters[index];
      if (!chapter || seen.includes(id)) throw new Error(`Invalid chapter ${course.id}/${locale}/${id}`);
      seen.push(id);
      const next = course.featured && course.chapters[index + 1];
      return jsxs('section', {
        id: id + suffix,
        tabIndex: course.featured ? -1 : undefined,
        'data-chapter': id,
        children: [
          jsx('h2', { children: chapter.title[column] }),
          children,
          lessonReading(course.id, id, locale),
          course.featured && jsx('a', {
            className: 'lesson-next', 'data-lesson-next': '',
            href: next ? '#' + next.id + suffix : nextCourse ? './' + nextCourse.route + '.html?lang=' + locale : './edukasi.html?lang=' + locale + '#course',
            children: next ? copy.next + ' · ' + next.title[column] : nextCourse ? [nextCourse.title, nextCourse.titleEn, nextCourse.titleZh][column] : copy.catalog,
          }),
        ],
      });
    },
    Activity({ name }) {
      if (!Object.hasOwn(activities, name)) throw new Error(`Unknown course activity ${name}`);
      const [path, hash] = activities[name].split('#');
      const language = (path.includes('?') ? '&' : '?') + 'lang=' + locale;
      const href = path + language + (hash ? '#' + hash : '');
      const scenario = name === 'habit-a' ? ' A' : name === 'habit-b' ? ' B' : '';
      return jsx('a', { className: 'course-activity ui-action', href, children: copy.activity + scenario });
    },
  };
  const article = renderToStaticMarkup(jsx(Content, { components }));
  if (seen.join('|') !== course.chapters.map(chapter => chapter.id).join('|')) {
    throw new Error(`Chapter order differs from the catalogue for ${course.id}/${locale}`);
  }
  const list=jsx('ol', {
    children: course.chapters.map(chapter => jsx('li', {
      children: jsx('a', { href: '#' + chapter.id + suffix, 'data-chapter-link': chapter.id, children: chapter.title[column] }),
    }, chapter.id)),
  });
  const title = renderToStaticMarkup(jsx('h1', { children: [course.title, course.titleEn, course.titleZh][column] }));
  if(course.focused){
    const icon=Icon=>renderToStaticMarkup(jsx(Icon,{size:19,'aria-hidden':true}));
    const close=['Tutup daftar bab','Close chapters','关闭章节目录'][column];
    return `<div data-course-language="${locale}" lang="${locale}"${locale !== 'id' ? ' hidden' : ''}>
      <div class="course-access reader-tools">
        <a data-course-back href="./edukasi.html#course" aria-label="${copy.catalog}" title="${copy.catalog}">${icon(ArrowLeft)}</a>
        <button type="button" data-sidebar-toggle aria-controls="chapters-${locale}" aria-expanded="false">${icon(PanelLeft)}${copy.chapters}</button>
        <span data-storage-warning role="status"></span>
      </div>
      <div class="course-layout">
        <dialog id="chapters-${locale}" class="course-chapters reader-sidebar" aria-label="${copy.chapters}">
          <div class="sidebar-title">${title}<button type="button" data-sidebar-close aria-label="${close}">${icon(X)}</button></div>
          <nav aria-label="${copy.chapters}">${renderToStaticMarkup(list)}</nav>
        </dialog>
        <article>${article}</article>
      </div>
    </div>`;
  }
  const navigation = renderToStaticMarkup(jsxs('nav', {
    'aria-label': copy.chapters,
    children: [
      jsxs('details', {
        className: 'course-chapters',
        open: true,
        children: [
          jsx('summary', { children: copy.chapters }),
          list,
        ],
      }),
    ],
  }));
  const overview = course.featured ? renderToStaticMarkup(jsxs(Fragment, {
    children: [
      jsx('p', { className: 'course-description', children: [course.summary, course.summaryEn, course.summaryZh][column] }),
      jsx('a', { className: 'ui-action course-start', 'data-course-start': '', 'data-course-resume': copy.resume,
        href: '#' + course.chapters[0].id + suffix, children: copy.start }),
    ],
  })) : '';
  return `<div data-course-language="${locale}" lang="${locale}"${locale !== 'id' ? ' hidden' : ''}>
    <div class="course-access">
      <a data-course-back href="./edukasi.html#course">${copy.catalog}</a>
      <a data-course-account="login" href="./akses-akun.html">${copy.login}</a>
      <a data-course-account="register" href="./akses-akun.html?mode=register">${copy.register}</a>
    </div>
    <div class="course-heading">${title}${overview}</div>
    <div class="course-layout">${navigation}<article>${article}</article></div>
  </div>`;
}

export function renderCourse(course) {
  const icon=Icon=>renderToStaticMarkup(jsx(Icon,{size:Icon===ChevronDown?15:19,'aria-hidden':true}));
  return `<main class="course-shell" data-course-id="${course.id}">
    <header class="learning-topbar">
      <a class="learning-brand" href="./home.html"><img src="/assets/images/tracko2-logo.webp" alt="TraCkO₂" width="200" height="48"></a>
      ${course.focused ? `<div class="reader-actions">
        <label class="reader-locale">
          ${icon(Globe)}<span aria-hidden="true">ID</span>${icon(ChevronDown)}
          <select data-reader-language aria-label="Bahasa">
            <option value="id" lang="id">Bahasa Indonesia</option>
            <option value="en" lang="en">English</option>
            <option value="zh-CN" lang="zh-CN">简体中文</option>
          </select>
        </label>
        <a data-reader-profile href="./akses-akun.html" aria-label="Profil">${icon(UserRound)}</a>
      </div>` : `<div class="course-languages ui-languages" hidden>
        <button type="button" lang="id" aria-label="Bahasa Indonesia" data-course-switch="id" aria-pressed="true">ID</button>
        <button type="button" lang="en" aria-label="English" data-course-switch="en" aria-pressed="false">EN</button>
        <button type="button" lang="zh-CN" data-course-switch="zh-CN" aria-pressed="false">简体中文</button>
      </div>`}
    </header>
    ${renderLanguage(course, 'id')}
    ${renderLanguage(course, 'en')}
    ${renderLanguage(course, 'zh-CN')}
  </main>`;
}
